# Obsidian Frontier

Mohammad Javad Asgari’s six-chapter research portfolio. Production source lives in [frontier](frontier). The build uses Node 22 and standard library modules only. There is no dependency installation or server at runtime.

## Run locally

From the repository root, run `npm run dev` with Node 22 and Python 3 installed. Visit http://127.0.0.1:4173. After edits run `npm run build` and refresh. Run `node frontier/test.mjs` to build and check chapters, navigation, project pages and the PDF. Publish only a fresh **out** directory. Use a clean checkout when removing pages or changing domains to avoid obsolete output.

## Edit content

- [profile.json](frontier/profile.json) holds trusted editorial input interpolated into HTML. Review special characters and URLs. Project IDs correspond to GitHub repository names and form lowercase routes. Each project uses a group and a source (repo, URL, or null) for the topic index and optional links. Each record supplies a question, contribution, architecture and evaluation.
- [build.mjs](frontier/build.mjs) renders indexable HTML, JSON-LD, sharing metadata, navigation and project pages. Set SITE_URL to the HTTPS origin for absolute sharing links, canonical tags and sitemap generation.
- [style.css](frontier/assets/style.css) defines the palette, editorial type, responsive art direction and motion states. The original WebP scenes are local. Reference screenshots are excluded.
- [world.js](frontier/assets/world.js) tracks chapter position with native scroll. Chapter three uses a full-width illustration. Each project group and its case studies use the matching panel in experiments.webp. The panel order is defined in build.mjs. CSS sticky positioning keeps the artwork in view without a render loop. All text is HTML.
- [cv.tex](frontier/cv.tex) is the source for the public CV. Compile it with Tectonic, then copy the generated PDF to `frontier/assets/asgari.pdf`. Verify the PDF before committing. The original application CV and referee contacts are excluded.

## Editorial decisions

The supplied December CV supersedes the earlier shortened name, GitHub profile, employment timeline and project scores. It distinguishes corrected validation results, synthetic experiments and submitted manuscripts. Check publication status and external links before launch. The handwritten role is a professional summary, not an institutional appointment.

The previous Next app remains available with its original dependencies via npm run prototype after npm ci. Its blog, embedded demos and server email endpoint are outside the static build. Direct project links and mailto replace those entry points. Recheck old material against the current CV before republishing it. No API key, analytics, tracking or remote fonts are used.

## Validation

Chrome checks covered 320, 390, 768, 1024 and 1440 px, reduced motion, navigation, the project routes and PDF response. Axe checks in the projects section passed at 390 and 1440 px. Mobile Lighthouse on localhost scored 100 each for accessibility, best practices and SEO. An unthrottled local Chrome trace measured LCP 462 ms and CLS 0.00. Repeat on the production origin and collect field INP after launch. These local readings are device-specific.

See [deployment instructions](DEPLOY.md).
