# Static deployment

## Cloudflare Pages

Connect the GitHub repository in Workers & Pages and select the intended branch. Choose no framework preset, repository root, command `node frontier/build.mjs`, output `out`. Set NODE_VERSION to 22 and SKIP_DEPENDENCY_INSTALL to true to skip the prototype dependencies. Set SITE_URL on production to the public origin including https. Without it the build uses CF_PAGES_URL or Netlify URL when supplied. Local builds omit absolute canonical metadata and sitemap when no origin is available.

The [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) checked December 2026 include 500 monthly builds, 20,000 files and 25 MiB per asset on Free. This static output is below 1 MiB. Domain registration is separate.

## Netlify

Import the repository using the root netlify.toml. The base is frontier and the build writes to ../out. Disable automatic Next.js detection if a previous site configuration overrides the static build. Alternatively upload a fresh out folder to a static host after building with SITE_URL set.

## Connect a .cv name

1. Confirm the registered name and preserve existing DNS records, especially mail routing and verification records.
2. In Pages select Custom domains and associate the hostname before changing DNS. For an apex domain add the zone to Cloudflare and set its assigned nameservers at the registrar after checking imported records. For an externally managed subdomain add a CNAME to the assigned project.pages.dev name. Follow the [custom domain guide](https://developers.cloudflare.com/pages/configuration/custom-domains/).
3. Wait for verification and TLS activation. Set SITE_URL to the preferred HTTPS origin, rebuild, and redirect alternate hostnames to it.
4. Check HTTPS, the six deep links, /asgari.pdf, /sitemap.xml and /robots.txt on the live origin. Verify social previews, mobile performance and contact destinations. Revert to the preceding successful deployment if checks fail.
