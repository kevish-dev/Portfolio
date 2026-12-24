# Kevish Sewliya Portfolio - Next.js

A modern portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Local development

Use Node.js 22.9 or later and npm. Run `npm ci` and `npm run dev`, then open [the site](http://localhost:3000). For the production preview run `npm run build` followed by `npm start`.

## Public content and search

The public directory lives at `/sitemap`. Edit the public records in `src/library` and the featured project details in `src/data/projects.ts`. The catalog controls paths, article relationships and indexing. Mark utilities without substantial static content as `noindex`. Only publish text intended for public distribution.

- `npm run indexing:projects` prints the project URLs in Search Console inspection order. Change the order in `src/library/content.mjs` to update this list, the featured trio and the archive together. Check current coverage in Search Console before requesting a crawl. The command makes no submissions.
- `npm run generate` builds the search index, generated page fragments, Markdown, RSS, JSON Feed, vCard and public MCP resources. It runs automatically before development and production builds. Rerun it after editing the catalog during development.
- `npm test` verifies discovery, local search, the five read-only MCP resources and isolated guestbook moderation.
- `node scripts/check-pages.mjs http://127.0.0.1:3000` checks a running production build for reachable pages, unique titles and descriptions, headings, canonical URLs, indexing headers, structured data, images and sitemap membership. Each indexable page beyond the homepage and directory must have a link from another indexable page’s main content outside the directory.
- GET `/mcp` opens the interactive guide. POST `/mcp` accepts JSON-RPC requests. The public `/llms.txt` and `/llms-full.txt` downloads are optional reading formats. The HTML pages are canonical.

For ownership verification, set the content values of the verification tags in `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` before building. After deployment verify the properties, submit `https://kevish.dev/sitemap.xml` to Google Search Console and Bing Webmaster Tools, and check a project and an article with URL inspection. If the hosting layer handles the www domain first, configure a permanent redirect there.

## Optional services

- The local guestbook stores pending entries in the ignored `.portfolio-data` directory. For Vercel, configure a dedicated PostgreSQL connection in `GUESTBOOK_DATABASE_URL`. Run `npm run db:setup` with that connection in `.env.local` to create or verify the separate guestbook schema. Run `npm run guestbook -- list`, then `npm run guestbook -- approve ID` or `npm run guestbook -- reject ID` to moderate. Only approved notes appear publicly. Without storage on Vercel, visitors are directed to contact instead.
- To enable public listening activity, configure the Spotify app with callback `http://127.0.0.1:8888/callback`. Put the client ID and secret in `.env.local`, run `node scripts/spotify-auth.mjs` to authorize and save a refresh token, then set the three credentials and `SPOTIFY_PUBLIC=true` on the server.
- `HEROCOUNT_ID` enables persistent homepage load counts without adding a public counter to the portfolio. This is independent of Supabase totals in the admin dashboard. Local development can use the ignored `.views` file.

## License

MIT

## Admin, contact form and analytics (Supabase)

The site stores contact messages, resume uploads and anonymous page views in Supabase.
Everything runs server-side with the secret key; nothing Supabase-related is shipped to the browser.

1. Create a Supabase project, open **SQL → New query**, paste [`supabase/schema.sql`](supabase/schema.sql) and run it.
   It creates the tables (with row level security on), the public `resume` storage bucket and the analytics functions.
2. Copy `.env.example` to `.env.local` and fill in `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `ADMIN_PASSWORD`
   and `ADMIN_SESSION_SECRET` (`openssl rand -base64 48`). Optionally add `GITHUB_TOKEN` (a read-only token) for the GitHub widget.
3. Add the same variables in **Vercel → Project → Settings → Environment Variables** and redeploy.

Routes:

- `/contact`: public contact form (honeypot, timing check and 5 messages per hour per visitor).
- `/admin`: password-protected dashboard (analytics), `/admin/messages` (inbox), `/admin/resume` (upload a new PDF; `/resume` updates immediately).
- `/api/track`: records an anonymous page view (no cookies, no stored IPs; bots and the signed-in admin are skipped).
- `/api/views`: legacy visit total endpoint. Public pages omit the counter.

The bundled résumé has a revision timestamp in `src/lib/resume.mjs`. Replace both bundled PDFs together and update this timestamp when publishing a new version. Newer uploads take priority. A PDF upload does not update the public HTML or structured records.

Vercel Analytics records case-study opens, release and repository clicks, résumé download clicks and confirmed message deliveries. The contact event carries no personal fields. Check event availability on the hosting plan and compare 28-day periods after release.

Without the environment variables the site still builds and runs: the contact form shows an email fallback,
the private dashboard is unavailable and `/resume` serves `public/Kevish_Resume.pdf`.
