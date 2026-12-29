"""Loopback-only SMTP fixture for captured TLS messages and delivery refusals."""

import base64
import json
import socketserver
import ssl
import sys
from email import policy
from email.parser import BytesParser
from pathlib import Path

root = Path(sys.argv[1]).resolve()


class Handler(socketserver.StreamRequestHandler):
    def reply(self, line):
        self.wfile.write(line + b"\r\n")

    def handle(self):
        self.reply(b"220 localhost test SMTP")
        authenticated = False
        while line := self.rfile.readline(65536):
            command = line.rstrip(b"\r\n")
            if command.startswith((b"EHLO ", b"HELO ")):
                self.reply(b"250-localhost")
                self.reply(b"250 AUTH PLAIN")
            elif command.startswith(b"AUTH PLAIN "):
                authenticated = base64.b64decode(command.split()[2]) == b"\x00local-smtp-test\x00local-test-secret"
                self.reply(b"235 Authenticated" if authenticated else b"535 Authentication rejected")
            elif command.startswith((b"MAIL FROM:", b"RCPT TO:")):
                if not authenticated:
                    self.reply(b"530 Authentication required")
                elif command.startswith(b"RCPT TO:") and (root / "reject-recipient").exists():
                    self.reply(b"550 Test delivery rejection")
                else:
                    self.reply(b"250 OK")
            elif command == b"DATA" and authenticated:
                self.reply(b"354 End with period")
                lines = []
                while data := self.rfile.readline(65536):
                    if data == b".\r\n":
                        break
                    lines.append(data[1:] if data.startswith(b"..") else data)
                message = BytesParser(policy=policy.default).parsebytes(b"".join(lines))
                with (root / "smtp-captures.jsonl").open("a") as stream:
                    stream.write(json.dumps({
                        "tls": self.request.version(),
                        "authenticated": authenticated,
                        "subject": str(message["Subject"]),
                        "replyTo": str(message["Reply-To"]),
                        "text": message.get_body(preferencelist=("plain",)).get_content(),
                        "html": message.get_body(preferencelist=("html",)).get_content(),
                    }) + "\n")
                self.reply(b"250 Captured locally")
            elif command == b"QUIT":
                self.reply(b"221 Closing")
                return
            else:
                self.reply(b"500 Unsupported test command")


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

    def get_request(self):
        connection, address = super().get_request()
        return tls.wrap_socket(connection, server_side=True), address


tls = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
tls.load_cert_chain(root / "local-smtp.crt", root / "local-smtp.key")
with Server(("127.0.0.1", int(sys.argv[2])), Handler) as server:
    print(f"Local TLS SMTP capture ready on {server.server_address[1]}", flush=True)
    server.serve_forever()
