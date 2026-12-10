# rexedge.ng

The website of Rexedge Christus Technologies: Next.js 16 (App Router), TypeScript and Tailwind CSS 4. Every page is generated as static HTML at build time. The contact form sends email through Resend.

## Run it locally

You need Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build. Fails if a page stops being static. |
| `npm start` | Serves the production build. |
| `npm run lint` | ESLint. |
| `npx tsc --noEmit` | Type check. |

## Editing the content

All text lives in `/content`. Change these files, not the components:

| File | What it holds |
| --- | --- |
| `content/site.ts` | Company details, navigation, every page's headings and copy, contact form options, search titles and descriptions |
| `content/services.ts` | The six services: deliverables, typical stack and related case studies |
| `content/case-studies.ts` | The 14 case studies |
| `content/team.ts` | The founder, the team and the QA team |
| `content/types.ts` | The shape of each item. Read the comments here for what each field does. |

Rules for content:

- **Placeholders** in square brackets, such as `[result to confirm]`, stay visible on the site, styled as placeholders, until you replace them. `docs/TODO.md` lists them (the `docs/` folder stays on your machine and is not committed).
- **Government projects** are never named, and no state is named anywhere: describe each by what it does.
- **NDA case studies** (`nda: true`) show the "Delivered under NDA" badge and an abstract illustration. Never add screenshots of them.
- **Never add** metrics, testimonials, awards, certifications or client logos that have not been confirmed.
- **Featured**: `featured: true` puts a case study on the home page. Keep exactly three.
- **Photos**: put team photos in `public/team/` and set `photo` in `team.ts`, for example `"/team/emeka-ignatius.jpg"`. Put the official stamp in `public/brand/` and set `registration.stamp` in `site.ts`.
- **Sitemap date**: update `site.lastUpdated` when you change content.

## Environment variables

| Name | Required | What it is |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for the contact form | API key from [resend.com/api-keys](https://resend.com/api-keys) |
| `CONTACT_TO` | Yes, for the contact form | Inbox that receives enquiries. Separate several addresses with commas. |
| `CONTACT_FROM` | No | Sender shown on enquiry emails, for example `Rexedge website <website@rexedge.ng>`. Its domain must be verified in Resend. Default: Resend's test sender. |

If `RESEND_API_KEY` or `CONTACT_TO` is missing, the form shows its "could not send" message with the email address and WhatsApp link, and the server logs the reason.

## How it is built

- **Design tokens** from the Stage 1 style sheet are in `app/globals.css` (`@theme`): colours, fonts, type scale, radii and shadows. Tailwind's default colour palette is switched off, so only brand colours can be used.
- **Static by rule**: `app/layout.tsx` sets `ensureStatic = "navigation"`, so the build fails if any change would make a page render per request. Case study pages are generated from `generateStaticParams`.
- **Contact form**: `components/contact-form.tsx` posts to the server action in `app/contact/actions.ts`. The action validates with zod, rejects bots through a hidden honeypot field, and sends through Resend with the visitor's address as reply-to. The form works without JavaScript too.
- **Work filters** run in the browser (`components/work-browser.tsx`).
- **Systems map** (`components/systems-map.tsx`) is an inline SVG. Its pulse animation is off when the visitor's device asks for reduced motion.
- **SEO**: per-page titles, descriptions and canonical URLs. Open Graph images are generated for every page and case study with `next/og`. JSON-LD covers Organization and LocalBusiness on the home page, Service on /services, CreativeWork on each case study, and BreadcrumbList on every page. The site also serves `/sitemap.xml`, `/robots.txt` and `/llms.txt`, all generated from `/content`.
- **shadcn/ui**: `components.json` and `lib/utils.ts` (`cn`) are set up, so `npx shadcn@latest add <component>` works. The current pages use their own components, styled to match the design exactly.

## Deploy on Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New › Project** and import the repository. Vercel detects Next.js; keep the default build settings.
3. Under **Settings › Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` for Production (and Preview if you want the form to work on preview deployments).
4. Deploy. Every push to the main branch deploys to production. Other branches get preview URLs.

## Connect rexedge.ng

1. In the Vercel project, open **Settings › Domains** and add `rexedge.ng` and `www.rexedge.ng`. Set one to redirect to the other. The site's canonical URLs use `https://www.rexedge.ng`, so redirect the bare domain to `www`.
2. Vercel shows the DNS records to create. At your .ng domain registrar, add them as shown: usually an **A** record for `rexedge.ng` and a **CNAME** record for `www`.
3. Wait for DNS to update. Vercel issues the HTTPS certificate on its own once the records are found.

## Send email from rexedge.ng

1. In Resend, open **Domains › Add domain** and add `rexedge.ng`.
2. Add the DNS records Resend shows (SPF and DKIM, plus the optional DMARC record) at your registrar.
3. Once Resend shows the domain as verified, set `CONTACT_FROM` to an address on it, for example `Rexedge website <website@rexedge.ng>`, and redeploy.

Until the domain is verified, Resend's test sender only delivers to the email address of your Resend account.

## After launch

- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://www.rexedge.ng/sitemap.xml`.
- Check the structured data with the [Rich Results Test](https://search.google.com/test/rich-results).
- Run Lighthouse on the home page and a case study. The target is 95+ for Performance, Accessibility, Best Practices and SEO.

Open items are listed in `docs/TODO.md`, which is kept locally and not committed.
