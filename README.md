# www.cadcamtamil.in, version 2

The new Cad Cam Tamil website. Courses are free to watch here; assessments and certificates
run on TutorDA's Moodle (moodle.tutorda.org). The site says "Learning platform powered by TutorDA".

Built with **Astro** (static site, very fast, good for Google), published by **GitHub Actions** to
**GitHub Pages**. Every day the build pulls new videos from both YouTube channels automatically.

## What's on the site

| Page | What it shows |
|---|---|
| `/` | Hero with the owl, tag lines (English + Tamil), slogan, stats, "Learn free → Get certified" steps, Tamil and English courses, latest videos, about, Cad Cam Tamil × TutorDA |
| `/courses/` | All courses, Tamil and English (same grouping as the mobile app) |
| `/courses/<id>/` | One course: every playlist and video, the **Enrol & get certified** button (Moodle link), YouTube link |
| `/watch/<videoId>/` | One page per video (1,339): player, description, previous/next lesson, playlist, certificate button |
| `/videos/` | Search all videos by title, language and course |
| `/certification/` | How certification works, every certificate course with its **Enrol** button, FAQ |
| `/about/`, `/contact/` | From the current site's About page; founders, Udyam number, social links |
| Old URLs | 1,120 small redirect pages: all 1,033 old blog posts go to the matching video page, `/p/…` pages and `/search/label/…` to the matching page or course. Old links and Google results keep working |

## Languages (Tamil default, English switch)

Every page carries both languages; CSS shows one. Tamil is the default (`<html lang="ta">`); technical terms (software names, CAD, Login, Enrol, quiz, exam…) stay in English.

- The **English / தமிழ்** button in the header switches; the choice is remembered (localStorage `cct-lang`). `?lang=en` or `?lang=ta` in a link forces it.
- Inline text: `<T ta="…" en="…" />` (`src/components/T.astro`). Text with markup: `<T><Fragment slot="ta">…</Fragment><Fragment slot="en">…</Fragment></T>`. Whole blocks: `class="l-ta"` / `class="l-en"`.
- Attributes that CSS cannot switch (placeholder, aria-label, `<option>`, `<title>`): `data-t={tx({ placeholder: [ta, en] })}`, from `src/lib/i18n.mjs`.
- Course names and subtitles: `nameTa` / `subtitleTa` in `src/data/categories.mjs`. Founders: `roleTa`, `headlineTa`, `bioTa` in `src/config.mjs`.
- Pages pass `titleTa` / `descriptionTa` to `Base`; meta tags use the Tamil text.
- Video titles and descriptions come from YouTube and are shown as they are.

## Weekly CAD Challenge (popup every week)

- Each Monday (IST) a new drawing becomes "this week's challenge". Week 1 = 30 Nov 2026 (`CHALLENGE_START` in `src/lib/challenge.mjs`).
- Visitors see it in a popup a few seconds after opening any page, once per week (remembered in their browser). Page: `/challenge/` (this week, download, previous 12 weeks).
- **Add the drawings:** put the image files in `public/challenge/drawings/`, named in order: `001-flange.png`, `002-bracket.png` … `200-….png`. The name after the number is the title. After the last drawing it starts again from the first.
- Until that folder has images, the challenge uses the Weekly CAD Challenge YouTube videos.
- Test the popup any time with `?wcc=1` on a URL.

## Moodle course links (placeholders for now)

Every **Enrol** / **Student login** button goes to the common link
`https://moodle.tutorda.org/login/index.php`. The learner signs in or creates an account, then self-enrols.

When a course is created on Moodle, put its link in **`src/data/moodle-links.mjs`**:

```js
autocad: 'https://moodle.tutorda.org/course/view.php?id=123',
```

Commit and push: the site rebuilds and that course's buttons go straight to the course.

## Brand (client, 6 Dec 2026)

- Orange **rgb(240, 90, 40) = `#F05A28`**, light orange background `#FFF5EE`, white cards.
- Headings and logo text in the **Lemon** font, body in Inter, Tamil in Noto Sans Tamil (all self-hosted).
- Tag line: *A revolution in engineering* / *பொறியியலில் ஒரு புரட்சி*; slogan *தமிழ் மொழியில் கற்போம், பொறியியலில் ஒரு புரட்சி செய்வோம்*.
- Same palette as the app (`../constants/theme.ts`). Colours live in `src/styles/global.css` (`:root`).
- Contacts, social links, Udyam number, AdSense and Play Store link: `src/config.mjs`.

## Work on it

```bash
npm install
npm run dev        # http://localhost:4321, live reload
npm run build      # dist/ (site + old-URL redirects)
npm run preview    # serve dist/
```

Refresh the YouTube data by hand (the daily GitHub Action does this automatically):

```bash
YT_API_KEY=... npm run fetch    # writes src/data/youtube.json (~150 of the 10,000 free daily units)
```

`scripts/fetch-blogger-map.mjs` built `src/data/legacy-posts.json` from the old Blogger feed (one-time;
run it again just before the domain switch to catch posts added since).

## Publish (GitHub Pages)

1. Create a GitHub repository (e.g. `cadcamtamil-website` under TutorDA) and push **this folder** as its root.
2. Repository → Settings → Pages → Source: **GitHub Actions**.
3. Settings → Secrets → Actions → `YT_API_KEY`: a Google API key restricted to **YouTube Data API v3**
   only (create it in Google Cloud project `tutorda-cadcamtamil`; do not reuse the app's Android-only key).
4. Push to `main` → the site is live at `https://<user>.github.io/<repo>/` for review.
   (For a project URL with a sub-path, set `base` in `astro.config.mjs` while reviewing, or use a custom domain.)

### Domain switch (last step, after the client approves)

1. Add a file `public/CNAME` containing `www.cadcamtamil.in`, push.
2. In Hostinger DNS for cadcamtamil.in:
   - `www` CNAME → `<user>.github.io` (replaces `ghs.google.com`)
   - bare domain `@` A records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **Keep MX, SPF and the google-site-verification TXT records unchanged** (e-mail and Search Console).
3. GitHub → Settings → Pages: custom domain `www.cadcamtamil.in`, tick **Enforce HTTPS**.
4. Search Console: submit `https://www.cadcamtamil.in/sitemap-index.xml`.
5. Keep the Blogger blog (unpublished from the domain) as a backup.

## Before launch (client to confirm)

- Phone / WhatsApp number to publish (now: the founder's number from the old About page).
- Founder photos and short bios; the co-founder's contact (not published now).
- AdSense on or off (`adsenseClient` in `src/config.mjs`; `public/ads.txt` is kept either way).
- Play Store link for the new app when it is live (`playStore` in `src/config.mjs`).
- Moodle course links as each course is created.

See `CLIENT-REQUIREMENTS.md` for the full list to request from the client.
