[![kevish.dev — Kevish Sewliya’s portfolio, with four isometric shortcut keys](.github/cover.svg)](https://kevish.dev/)

<p align="center">
  <a href="https://kevish.dev/"><strong>Visit the site</strong></a> &nbsp; · &nbsp;
  <a href="https://kevish.dev/projects">Projects</a> &nbsp; · &nbsp;
  <a href="https://kevish.dev/blog">Engineering notes</a> &nbsp; · &nbsp;
  <a href="https://kevish.dev/resume">Résumé</a> &nbsp; · &nbsp;
  <a href="https://kevish.dev/contact">Contact</a>
</p>

# Inside kevish.dev

I’m Kevish Sewliya, a software engineer in India. I built interactive examples into my portfolio to show how I solve problems. For instance, why would a music player wait half a second before playing a sound? In the UnchartedOS demo, that delay gives a second Mac time to catch up.

## Three things to try

| Project | Try this | Watch for |
| --- | --- | --- |
| [Context-Portal](https://kevish.dev/projects/context-portal) | Save a checkpoint and **Resume in a new chat**. | The desktop test stays checked. The mobile check comes next. |
| [UnchartedOS](https://kevish.dev/projects/unchartedos#sync) | In **Scheduled** mode, move the delay from 435 to 440 ms. | The guest Mac misses its playback deadline by 5 ms. |
| [PeerSupport](https://kevish.dev/projects/peersupport) | Choose **15:00**, simulate payment, then change slots. | The new appointment needs its own confirmation. |

These demos run in the browser with sample data. The audio timings are illustrative, and the booking flow never charges a card.

**A shortcut for the curious** · Press <kbd>X</kbd> on the [homepage](https://kevish.dev/) and focus a link to inspect how the page works. Press <kbd>Esc</kbd> to exit. Use <kbd>⌘</kbd> + <kbd>K</kbd> or <kbd>Ctrl</kbd> + <kbd>K</kbd> for quick links, or <kbd>/</kbd> to [search the portfolio](https://kevish.dev/explore).

## Run locally

Use **Node.js 22.9+** and npm. You can explore the public site without credentials.

```sh
git clone https://github.com/kevish-dev/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Try the four keycaps with a mouse or keyboard. The footer controls the theme, interface sounds and X-Ray mode.

## How it fits together

The site uses **Next.js 14 App Router**, **React 18**, **TypeScript** and **Tailwind CSS**. The build puts the writing and project descriptions in HTML. React adds the interactive examples, and GSAP handles the keycap landing, checkpoint pulses and paper plane. Motion respects the system’s reduced-motion setting.

| To change… | Start here |
| --- | --- |
| Which projects appear first | [Project catalog](src/library/content.mjs) · The first three entries drive the homepage, archive and inspection order. |
| Project summaries and case studies | [Project details](src/data/projects.ts) · [Case study copy](src/library/cases.mjs) |
| Illustrations and interactive examples | [Project art](src/components/ProjectArt.tsx) · [Case examples](src/components/CaseExamples.tsx) · [Audio simulator](src/components/ProjectDemos.tsx) |
| Motion and sound | [GSAP timelines](src/components/MotionMain.tsx) · [Keycaps](src/components/Keycaps.tsx) · [Interface audio](src/components/InteractionAudio.tsx) |
| Articles, routes and discovery | [Page catalog](src/library/catalog.mjs) · [Templates](src/library/pages.mjs) · [Discovery files](src/library/discovery.mjs) |
| Server integrations | [Server helpers](src/lib) · [API routes](src/app/api) · [Public tools](src/pages/api) |

### From one catalog to several formats

The [generator](scripts/discovery.mjs) runs before development, tests and production builds. It creates the local search index, page fragments, Markdown companions, feeds, vCard and read-only MCP resources. Edit the source records and run `npm run generate` to refresh them during development. Keep private notes and credentials out of public records.

- **Browse** the [page directory](https://kevish.dev/sitemap) or follow the [RSS](https://kevish.dev/feed.xml) and [JSON](https://kevish.dev/feed.json) feeds.
- **Read** the [compact index](https://kevish.dev/llms.txt) or [full Markdown collection](https://kevish.dev/llms-full.txt). The HTML pages are canonical.
- **Query** the portfolio through [the MCP guide](https://kevish.dev/mcp). A browser opens the guide with `GET /mcp`. MCP clients send JSON-RPC requests to `POST /mcp`.

## Test a production build

Stop the development server first. Run these commands from the repository root.

```sh
npm test
npm run build
npm start
```

In a second terminal, check the running site.

```sh
node scripts/check-pages.mjs http://127.0.0.1:3000
```

The tests cover search, discovery, MCP, guestbook moderation, résumé selection and project ordering. The crawler checks links, titles, descriptions, headings, canonical URLs, indexing rules, structured data, images and sitemap membership. Each indexable page beyond the homepage and directory needs a link from the main content of another indexable page outside the directory.

## Optional services and deployment

Without Supabase, the contact form offers email as a fallback, the admin dashboard stays unavailable and the résumé uses the bundled PDF. For integrations, copy [`.env.example`](.env.example) to `.env.local` if you don’t already have one. Add only the variables you need. Keep server credentials out of Git and never give them a `NEXT_PUBLIC_` prefix.

<details>
<summary><strong>Contact form, admin dashboard and résumé uploads</strong></summary>

1. Create a Supabase project and run [the schema](supabase/schema.sql) in its SQL editor. It creates tables with row-level security, analytics functions and the public `resume` storage bucket.
2. Set `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`. Generate a separate session secret with `openssl rand -base64 48`.
3. Restart the server. Sign in at `/admin` to see analytics, open `/admin/messages` for the inbox or visit `/admin/resume` to upload a PDF.

The [contact action](src/app/contact/actions.ts) checks a honeypot, submission timing and a limit of five messages per visitor per hour. Supabase credentials stay on the server.

For a bundled résumé update, replace both `public/Kevish_Resume.pdf` and `public/Resume-Kevish Sewliya.pdf`, then update the timestamp in [the résumé selector](src/lib/resume.mjs). A newer admin upload takes precedence. Update the printable HTML and structured profile records separately.

</details>

<details>
<summary><strong>Guestbook and moderation</strong></summary>

Local notes live in the ignored `.portfolio-data` directory. For persistent storage, set `GUESTBOOK_DATABASE_URL` to a dedicated PostgreSQL connection in `.env.local` and run `npm run db:setup` to create or verify the separate guestbook schema. On Vercel, the guestbook directs visitors to contact if storage is unavailable.

Run `npm run guestbook -- list` to review pending notes. Replace `ID` with the note ID in either `npm run guestbook -- approve ID` or `npm run guestbook -- reject ID`. Only approved notes appear publicly.

</details>

<details>
<summary><strong>GitHub, Spotify and analytics</strong></summary>

- **GitHub** · An optional read-only `GITHUB_TOKEN` supports the contribution widget.
- **Spotify** · Register `http://127.0.0.1:8888/callback` as the callback. Set `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` in `.env.local`, then run `node scripts/spotify-auth.mjs` to save `SPOTIFY_REFRESH_TOKEN`. Configure all three credentials on the server and set `SPOTIFY_PUBLIC=true` only when ready to share listening activity.
- **Page views** · `POST /api/track` skips recognized bots and signed-in admins. It stores a visitor hash instead of a raw IP address. `GET /api/views` returns the Supabase visit total. The optional `HEROCOUNT_ID` tracks homepage loads independently through `POST /api/views`. Local development can use the ignored `.views` file.
- **Vercel Analytics** · Events cover case study opens, release and repository clicks, résumé downloads and confirmed message deliveries. The contact event excludes form contents. Check event availability on the hosting plan before comparing 28-day periods.

</details>

<details>
<summary><strong>Vercel, search verification and indexing</strong></summary>

Add the required variables under **Vercel → Project → Settings → Environment Variables** and redeploy. If using verification tags, set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` before the build. These two values appear in public HTML.

Keep `https://kevish.dev/` as the preferred origin. If the host handles the `www` domain, configure its permanent redirect there. Verify the properties in Google Search Console and Bing Webmaster Tools, submit the [XML sitemap](https://kevish.dev/sitemap.xml) and inspect a project and an article.

Run `npm run indexing:projects` to print project URLs in priority order. It makes no submissions. Check current coverage before requesting a crawl. Keep utility pages without substantial standalone content marked `noindex`.

</details>

## License

MIT
