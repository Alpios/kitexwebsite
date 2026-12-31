# Deploy KITEX Industrial Pro to Netlify

Use the `ui-overhaul` branch of `Alpios/kitexwebsite` for the first release. Keep the custom domain on its current host until staging passes and KITEX approves the cutover. The separate [KITEX staging project](https://app.netlify.com/projects/kitex-trading-staging) is on the Free team. See the [compatibility report](NETLIFY_COMPATIBILITY.md) for verification status.

## 1. GitHub and staging

- [ ] In the KITEX Netlify team, confirm the project can use Free with auto-recharge disabled. GitHub identifies this repository as public and user-owned. Stop if Netlify prompts for a paid plan.
- [ ] Connect GitHub in Netlify and grant the Netlify GitHub App access to `Alpios/kitexwebsite` only. Compare the GitHub branch SHA with the reviewed local SHA. Push the reviewed commits to `ui-overhaul` once the staging target and existing deploy hooks are confirmed. Keep `main` untouched.
- [ ] Use a separate staging project on a Netlify-provided hostname, or a branch deploy of `ui-overhaul` on an approved project. Keep `kitextrading.com` unattached. Share staging with the reviewers only. Review staging access controls before enabling SMTP or entering test data. Leave team-login protection in place if the project has it. A Netlify hostname and `noindex` alone do not provide private access.
- [ ] For a separate staging project, use `ui-overhaul` as its production branch. Netlify still calls that project's primary deployment “production” and may charge production-deploy credits, even without a custom domain. A branch deploy or draft deploy uses different deploy and environment settings.
- [ ] Confirm the repository root is the base directory, the build is `npm run build`, the publish directory is `.next`, and the build runs on Node 24. Leave Netlify's automatic Next.js adapter enabled. Use the normal Next.js build with server Functions and Image CDN. The RFQ endpoint requires a Node.js runtime. Review the deploy log for the resolved Node, Next.js and adapter versions.
- [ ] Check staging indexing controls before sharing the URL. Confirm provider-generated `X-Robots-Tag: noindex` on draft or preview deploys, or configure a staging-only response header through the staging project if needed. At launch, verify the production domain can be indexed.

[Netlify Git repository setup](https://docs.netlify.com/build/git-workflows/overview/) · [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/) · [Deploy contexts](https://docs.netlify.com/deploy/deploy-overview/)

## 2. Zoho environment variables

Add the six keys below in Netlify's **Environment variables** settings for the staging deployment context. Select the **Functions** scope if the team's plan offers scopes. Otherwise restrict values to the intended project and deploy context. For a separate staging project's primary deploy, select its production context. For a branch deploy, use the branch context when available. Trigger a new staging deploy after changing variables.

| Key | Value |
| --- | --- |
| `SMTP_HOST` | Zoho's outgoing SMTP hostname for the KITEX account and data centre, as shown in Zoho Mail |
| `SMTP_PORT` | `465` for implicit TLS |
| `SMTP_SECURE` | `true` for port 465 |
| `SMTP_USER` | Full email address of the authorised Zoho sender |
| `SMTP_PASS` | Zoho app password for that account. Enter it directly in Netlify and mark it as secret where offered |
| `SMTP_FROM` | The authenticated sender or a Zoho-authorised alias |

Keep SMTP credentials in Netlify. Put variable names and examples only in Git. The existing handler sends enquiries to `info@kitextrading.com` and sets Reply-To to the submitted address. If the staging Function cannot reach port 465, check the Function logs and confirm the account's allowed server and Netlify egress. Check with Zoho and Netlify before using an alternate port or changing transport. Preserve TLS and the existing WhatsApp link.

[Netlify function environment variables](https://docs.netlify.com/build/functions/environment-variables/) · [Zoho SMTP settings](https://www.zoho.com/mail/help/zoho-smtp.html)

## 3. Staging acceptance

- [ ] Open the deploy URL on desktop and mobile. Check the home hero, product category links, menu, accessible controls, fonts, and legal pages. Verify the raw WebP hero and optimized `next/image` responses both load on the deployed site.
- [ ] Confirm `/api/rfq` rejects invalid input with a validation response. Submit one clearly marked staging enquiry with a controlled reply address. Require both a successful HTTP response and visible receipt in the KITEX Zoho inbox. Check the category, requirements, From and Reply-To. Record deploy ID, time, and pass or fail without saving credentials or customer details.
- [ ] On a phone, open a prefilled WhatsApp draft from a category. Check the destination and full message. Leave the draft unsent during testing.
- [ ] Confirm Function errors remain server-side, HTTPS works, and the Free credit balance accommodates builds, requests, data delivery and Function compute. Keep public launch pending until live SMTP delivery is confirmed.

## 4. Connect the domain after approval

- [ ] Export the current authoritative DNS zone and note the existing web records and TTLs. Keep the current registrar and nameservers. Preserve Zoho MX, the existing SPF TXT, all DKIM selector records, DMARC, Zoho verification records and existing mail-related subdomains. Review CAA and DNSSEC as part of the baseline. Never create a second SPF record.
- [ ] Add `www.kitextrading.com` as the primary custom domain on the approved Netlify project, matching the website's canonical URL. Add `kitextrading.com` as the apex alias. Follow the exact external DNS targets Netlify shows for this project. Typically `www` uses a CNAME and the apex uses the provider's ALIAS, ANAME, flattening or Netlify's documented A-record fallback. Avoid a standard CNAME at the apex because that must coexist with mail and TXT records.
- [ ] Change only the web records for the apex and `www`. Remove stale web A or AAAA records only if they conflict with the approved Netlify targets. Keep the existing DNS host. Do not accept a nameserver change or automated zone migration.
- [ ] Check TLS certificate issuance, HTTPS on both names, apex redirect to `www`, sitemap and canonical tags. Compare MX and mail-related TXT/CNAME answers with the saved baseline. Confirm inbound and outbound Zoho mail and submit a controlled production RFQ.
- [ ] If rollback is needed, restore only the previous web records using the saved values. Leave all mail records in place.

[Netlify external DNS configuration](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)
