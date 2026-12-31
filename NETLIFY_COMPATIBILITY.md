# KITEX Trading compatibility report for Netlify Free

## Recommendation

The approved Industrial Pro release can use Netlify's modern Next.js runtime with one deployment configuration file. Keep the site on the existing GitHub branch and gate public launch on a successful Netlify staging deployment and confirmed delivery into the KITEX Zoho inbox.

## Compatibility

| Area | Assessment |
| --- | --- |
| Commercial website | Netlify Free has historically supported commercial projects. Confirm current pricing, terms, and GitHub repository eligibility in the target Netlify team before creating the site. This workspace could not open Netlify's pricing or account pages. Check the monthly allowance for deploys, bandwidth, web requests and compute. Repeated traffic or production deploys can exhaust credits and interrupt service. |
| Next.js and Node.js | The lockfile resolves Next.js 15.5.31. Netlify's official runtime documents native support beginning with Next.js 13.5. The deployment file selects Node 24, the major used for local verification, and publishes `.next` through Netlify's automatic adapter. |
| Sharp and images | The project already resolves Sharp 0.35.6 for the local Next.js optimizer. No Sharp or image-loader dependency was added. The adapter maps Next's `/_next/image` URL to Netlify Image CDN. The art-directed desktop and mobile hero files are served as ordinary WebP assets. Check both paths on the hosted deployment. |
| RFQ | The existing `/api/rfq` App Router POST requires a Node Function. The client still uses the existing backend and Zoho SMTP configuration. The Netlify adapter must package the route and Nodemailer. WhatsApp continues to open an editable draft without using the email backend. |
| Staging and DNS | A dedicated KITEX staging project was created on the connected Free team. The dashboard and CLI API are blocked from this workspace. The project has no live deploy, and Zoho SMTP credentials and inbox verification are pending. DNS, production deployment, paid service and the `main` branch require no action during this review. |

[Netlify Next.js Runtime](https://github.com/netlify/next-runtime) · [Netlify pricing](https://www.netlify.com/pricing/) · [Netlify terms](https://www.netlify.com/legal/terms-of-use/) · [Netlify Image CDN](https://docs.netlify.com/build/image-cdn/overview/)

## Verification

- Clean install, ESLint, TypeScript and Next.js production build passed on Linux with Node 24.22.3.
- All 10 Playwright regressions passed. These covered the homepage at 320, 390, 768, 1024, 1440 and 1920 px, mobile navigation, accessibility checks across nine public routes, the RFQ and WhatsApp draft.
- Both homepage `next/image` requests returned HTTP 200 and valid 640 px WebP output from the local Sharp optimizer.
- An isolated build ran Netlify adapter 5.16.14 locally. It packaged the RFQ route with bundled Nodemailer, mapped `/_next/image` to Netlify Image CDN, and included both original WebP hero assets in the publish directory.
- The RFQ delivered to the authenticated local TLS SMTP sink and handled a rejected recipient. The WhatsApp draft was verified in Chromium. Live Netlify-hosted SMTP and Image CDN remain staging checks.
- Both full and production-only npm audits returned zero vulnerabilities.

## GitHub handoff

The remote `ui-overhaul` branch was at `e2fc5a7`, an ancestor of the approved local Industrial Pro commit `cda6192`. Before linking Netlify, confirm the staging project and any automatic deploy hooks, then push the reviewed `ui-overhaul` changes. GitHub must show the release SHA before a Git-connected staging build is accepted. The Netlify configuration and guides are the only changes in this deployment preparation.

## Deployment checklist

Follow the [deployment guide](DEPLOYMENT.md) for GitHub integration, SMTP secrets, staging acceptance, external DNS and rollback.
