# UI regression tests

Run these tests against a local production build. The browser dependencies can live outside the app so the production dependency tree stays unchanged.

```sh
npm run build
npm install --prefix /tmp/kitex-browser-tools --no-save playwright-core axe-core
KITEX_TEST_TOOLS=/tmp/kitex-browser-tools CHROMIUM_EXECUTABLE=/usr/bin/chromium \
  NODE_ENV=production node --test tests/ui-regressions.test.mjs
```

Start the application on `127.0.0.1:3110` before running the tests, or set `KITEX_UI_URL` to its loopback URL. The UI-only RFQ test intercepts requests in the browser. The SMTP integration test runs only when `KITEX_SMTP_TEST_DIR` points to the configured local sink.

## Local TLS email test

Create a disposable certificate and run the fixture in one shell. The fixture accepts mail over loopback and writes the message to disk for assertions.

```sh
export KITEX_SMTP_TEST_DIR="$(mktemp -d)"
openssl req -x509 -newkey rsa:2048 -noenc -days 1 \
  -keyout "$KITEX_SMTP_TEST_DIR/local-smtp.key" \
  -out "$KITEX_SMTP_TEST_DIR/local-smtp.crt" \
  -subj /CN=localhost -addext subjectAltName=DNS:localhost,IP:127.0.0.1
python tests/smtp-sink.py "$KITEX_SMTP_TEST_DIR" 3469
```

In another shell, set the same directory path and start the site with the fixture configuration.

```sh
NODE_EXTRA_CA_CERTS="$KITEX_SMTP_TEST_DIR/local-smtp.crt" \
  SMTP_HOST=127.0.0.1 SMTP_PORT=3469 SMTP_SECURE=true \
  SMTP_USER=local-smtp-test SMTP_PASS=local-test-secret \
  SMTP_FROM='Local KITEX test <local-test@example.test>' \
  npm start -- --hostname 127.0.0.1 --port 3110
```

Run the Node test command with `KITEX_SMTP_TEST_DIR` exported. After testing, stop the sink and remove the fixture directory.
