# KITEX Industrial Pro deployment

Deploy the approved release from a Next.js Node.js runtime with support for POST requests to `/api/rfq` and outbound SMTP. The RFQ email route requires a server runtime.

## Build and check

```sh
npm ci
npm run lint
npm run build
npm exec -- tsc --noEmit --incremental false
npm start
```

The [browser and local SMTP tests](tests/README.md) verify public routes, category links, navigation, accessibility and both quotation channels. The local SMTP fixture checks authentication, TLS, successful delivery and recipient rejection. The WhatsApp test intercepts the handoff and checks the draft contents.

## Production configuration

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM` as server-side environment variables using the host's secret manager. See [.env.example](.env.example) for the variable names. Confirm the hostname for the KITEX Zoho account and that the host permits outbound connections. The example uses implicit TLS on port 465. Use the account's authorised sender and app password.

Before public cutover, use the intended host's private staging environment to submit an enquiry with conspicuous test details and a controlled reply address. Check that the KITEX inbox receives the full enquiry and that its Reply-To points to the controlled test address. Open a WhatsApp draft on a real mobile device and check the recipient and message before sending any separately authorised test. Confirm the live company contact details, privacy and terms text, canonical domain, and `/sitemap.xml` on the intended host.
