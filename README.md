# Marriet Benoit | Front-end portfolio

A bilingual portfolio created for the OpenClassrooms Web Integration qualification. The site presents nine case studies, including the personal project L’Unique Beauty, a skills overview, a career timeline, French and English CV downloads, and a contact page.

Marriet’s training is due to finish in February 2027. She is available from March 2027 for a junior front-end or web integration role, a permanent or fixed-term contract, or a Bac+4 apprenticeship if the training schedule permits. She is targeting Loire-Atlantique, Nantes and Angers and is open to remote or hybrid work. French and English are her native languages. She is developing her React skills and wants to learn WordPress and other CMS platforms.

[GitHub repository](https://github.com/marrietbenoit/Portfolio) · [Approved portfolio URL](https://marrietbenoit.github.io/Portfolio/)

## Stack and design

- React, React Router, Vite and Sass.
- Noir & Champagne uses dark surfaces, a champagne accent, local Playfair Display and Montserrat variable fonts, and reusable button, card and layout styles.
- The project and gallery grids use three, two or one column on desktop, tablet or mobile.
- The language switch updates page copy, the document language, browser metadata and the CV download. The site starts in French on reload.
- WebP screenshots, native lazy loading and local WOFF2 fonts limit network requests. Modal images load when opened.
- Keyboard features include a skip link, visible focus, route focus management, an Escape-aware mobile menu and a native gallery dialog with keyboard navigation and focus return. Animations respect reduced-motion preferences.

## Run locally

Use Node.js 22 and npm.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the exact dependencies from `package-lock.json`. |
| `npm run dev` | Start the development server. |
| `npm run build` | Generate the production files in `dist/`. |
| `npm run preview` | Serve the built production files locally. Run the build first. |

## Project structure

- `src/pages/` contains route views and `src/components/` holds reusable UI and route metadata.
- `src/data/` contains the project summaries, bilingual case studies, gallery files and screenshot descriptions.
- `src/styles/main.scss` contains the design system and responsive rules.
- `public/` holds the CV PDFs, screenshots, SVG icons and favicon.
- `docs/strategie-seo.md` records the job-advertisement research, SEO choices and audit method.
- `.github/workflows/deploy.yml` contains the manually triggered Pages workflow.

## SEO and routing

The entry HTML contains French metadata, Open Graph and X card tags, and Person structured data. React updates the browser title, description and language for the current route. HashRouter sends all routes through the same static HTML, which allows direct project links and refreshes on Pages with no server rewrite. Hash views share one indexable entry and one social preview.

The canonical URL and Open Graph URL point to the approved entry page. The social card is served from `public/portfolio-social.png`. The sitemap lists the entry page only and excludes fragment routes. Search engines look for `robots.txt` at the origin root, so submit the [sitemap](https://marrietbenoit.github.io/Portfolio/sitemap.xml) directly if root-level discovery is unavailable.

## Contact form

The submit button stays disabled when there is no endpoint. The page provides an email link in both languages.

1. After approval, create and verify a form in Formspree or a compatible service. Confirm the recipient and copy the public HTTPS submission endpoint for that form.
2. Create `.env.local` and set `VITE_CONTACT_ENDPOINT` to that public endpoint. Restart the dev server or rebuild the preview. Vite embeds this value in client-side JavaScript, so keep API secrets and credentials out of all `VITE_*` variables.
3. For Pages, set `VITE_CONTACT_ENDPOINT` as a GitHub Actions repository variable and rebuild through the workflow. With no variable set, the deployed form keeps the email fallback.
4. After approval to send an actual test message, verify receipt and check the loading, success and error states in both languages.

[Formspree JavaScript submission documentation](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax)

## GitHub Pages release

1. After approval, push `backup/pre-v3-2026-12-06` to preserve the obsolete version. Then fast-forward the existing `main` branch with the portfolio release. Keep generated output and local environment files out of the commit.
2. In repository **Settings → Pages**, select **GitHub Actions** as the source.
3. In **Actions**, select **Deploy portfolio to GitHub Pages**, choose the approved branch and use **Run workflow**. The workflow installs with `npm ci`, builds with Node 22, uploads `dist/` and deploys that artifact. It is manual, so ordinary pushes do not publish.
4. Use the URL reported by the deployment. Open the home page and a project fragment directly, refresh, then check fonts, screenshots, icons and both CVs. Vite’s relative base allows the same build to work at the site root or under a repository path.

[Static deployment guide for Vite](https://vite.dev/guide/static-deploy)

## Known limitations and release checks

The public URL is approved and the new site awaits publication. Both CV PDFs reflect March 2027 availability and February 2027 training completion. The contact form uses the email fallback while Formspree verification is pending. Sophie Bluel’s full demo requires its backend. Nina Carducci’s optimised public release and 724events’ test run and links still need confirmation. Validate hosted metadata, keyboard and screen-reader behaviour, accessibility with WAVE, and performance on the deployed version before submission.

## Credits and AI assistance

The training projects were built in the OpenClassrooms programme. L’Unique Beauty is a personal initiative. Technology and social SVGs come from Devicon, the mail icon from Lucide, and fonts from Fontsource. The [icon sources](public/icons/SOURCES.txt) and upstream licenses are included with the assets. Font licenses accompany the installed packages.

ChatGPT and Codex assisted with the portfolio scaffold, React and Sass refinements, bilingual copy editing, screenshot descriptions, SEO research, deployment preparation and local browser verification. Marriet set the project scope and supplied the professional and project facts. The approved visual direction and the case study evidence guided the edits. The SEO notes identify the sources and where they still need manual verification.
