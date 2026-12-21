# Progress Log

> This file supersedes the "Current learning checkpoint" in
> `docs/web-app-engineering-learning-roadmap.md`. That section still points at
> the admin dashboard (parked mid-task). The active project is Day 9 below.

## Current project — Day 9: Personal CV Website (mini-project)

Course spec: 3-page CV site combining Days 1-8. Scored out of 100:
semantics 20, text/lists 15, links/paths 15, form 15, images/media 10,
table 10, metadata+valid HTML 5, repo+live link 10.

Required: semantic structure on every page (header/nav/main/section/footer);
complete head (charset, viewport, title, description, favicon); headings and
text formatting; one unordered AND one ordered list, one nested; nav across all
3 pages; one anchor link; one external link opening in a new tab; correct
relative paths including `../` from inside `pages/`; profile photo in a figure
with figcaption and alt; audio OR video OR YouTube embed; education table with
caption/thead/tbody; contact form with labels, required fields, dropdown or
radio, textarea, submit; zero W3C errors; published on GitHub Pages.

## Where the code is

Repo: `challenge/day-09/cv-website/`

```
cv-website/
  index.html          stub: only an <h1>Hello, World!</h1> — needs full rebuild
  pages/contact.html  0 bytes (empty)
  pages/education.html 0 bytes (empty)
  images/             created, contains profile.png (copied from day-04)
  media/              created, empty
```

## Decisions already made

- Build here, then mirror the folder into a new `cv-website` repo at submission
  (the course asks for a new repo; this keeps the learning log intact).
- Media: YouTube embed (the existing mp4 is 15 MB — too heavy for a phone).
- Photo: `images/profile.png` (reused from `day-04/images/image_1.png`).
- **All paths must be RELATIVE.** A leading `/` resolves to the domain root, not
  to `/CodeCamp/`, so `/favicon.ico` is a 404 on Pages. Use `images/profile.png`,
  `pages/contact.html`, `../index.html`.

## Content (approved copy — learner pastes this into the markup)

Name: Mfon-Obong Umoh
Tagline: Software developer in training — building for the web, one page at a time.

Bio: I'm a software developer in training, working through a structured
front-end challenge covering HTML, CSS and JavaScript. I care about writing
semantic, accessible markup that works on any device, and I check every page in
the W3C validator before calling it finished. My current focus is layout with
Flexbox and CSS Grid; my longer-term interest is educational technology and
security tooling.

Skills (UL, first item gets the NESTED list):
- HTML
    - Semantic structure and landmarks
    - Forms and form validation
    - Tables and tabular data
- CSS (in progress)
- Git and GitHub
- VS Code
- Responsive design (learning)

Goals (OL): 1) Finish the front-end challenge and publish every project.
2) Build a portfolio I'm proud to send to employers. 3) Land my first junior
front-end role.

Education table (Year | Institution | Qualification):
2026 | CodeCamp / TS Academy | Front-End Development (in progress)
[YEAR] | [YOUR SCHOOL] | [YOUR QUALIFICATION]
[YEAR] | [YOUR SCHOOL] | [YOUR QUALIFICATION]

Achievements (UL): nine days into the CodeCamp challenge; published a
multi-page site on GitHub Pages; built a responsive admin dashboard with CSS Grid.

Contact: [YOUR EMAIL] (must be real), https://github.com/reputesys,
[YOUR LINKEDIN] (or drop).
Anchor link: "Back to top" -> #top.  Media: YouTube embed (video TBD).

Facts still needed from the learner: real email, school/qualifications,
LinkedIn. Mark unfinished spots with `<!-- TODO: ... -->`.

## Next action

Step 1 (in progress): `index.html` with head (charset, viewport, title,
description, favicon), `<header>` (h1 name + tagline p), `<nav>` (3 links),
empty `<main>` with a TODO comment, `<footer>`. Nothing else yet.

Then: home content (figure/photo, lists, media) -> `pages/education.html`
(table + achievements, `../` paths) -> `pages/contact.html` (form, mailto,
external links) -> validate -> push -> submit.

## Known bugs in earlier work (fix if touched, do not copy the pattern)

- `challenge/day-06/index.html:18` — `requied` typo: Full Name is NOT required.
- `challenge/day-06/index.html:40` — `<textarea value="...">` is invalid; text
  goes between the tags.
- `challenge/day-07/index.html:18` — `<h1>My Page</h2>` mismatched end tag
  (W3C: "End tag h2 seen, but there were open elements").

## Environment / how to verify

- Static preview: `python3 -m http.server 12000` from the repo root, then
  `http://localhost:12000/challenge/day-09/cv-website/`
- Live: https://reputesys.github.io/CodeCamp/challenge/day-09/cv-website/
  (Pages: main branch, `/` root, legacy build, ~65 s per deploy)
- Validator on any live page:
  `https://validator.w3.org/nu/?doc=<url-encoded-url>`
- Git: `gh` needs `GH_TOKEN="$GITHUB_TOKEN" gh ...`

## Workflow change (2026-12-19): learner codes OFFLINE

The learner finds the in-sandbox editor (code-server) awkward and will edit on
their own machine, then push. Consequences:

- The tutor reviews the PUSHED repo, not local files. Always `git pull` first and
  check `git log -1` matches what the learner says they pushed.
- The learner must push before asking for a review, or the tutor reads stale code.
- Validation runs against the live Pages URL after a push:
  `https://validator.w3.org/nu/?doc=<encoded-url>`
- Local setup for the learner: Git + VS Code + Live Server extension, clone the
  repo, edit, then Source Control -> stage -> commit -> push.

### Local gotchas that break the Pages deploy (worth 15 points on this task)

- **Case sensitivity.** Windows/macOS are case-insensitive; GitHub Pages runs on
  Linux and is case-sensitive. `images/Profile.png` works locally and 404s live.
  Keep every filename lowercase.
- **HTML paths always use forward slashes**, even on Windows:
  `images/profile.png`, never `images\profile.png`.
- **A leading `/` means domain root**, not the repo folder. On this project use
  relative paths only (`images/x.png`, `pages/contact.html`, `../index.html`).
- Do not commit `.DS_Store` or `Thumbs.db`.

## Placeholder assets added (2026-12-20)

`challenge/day-09/cv-website/images/profile.png` (512x512, 3.7 KB) — neutral
avatar silhouette, generated locally (no external asset).
`images/favicon.png` (64x64, 504 B) — "M" monogram.

Both are PLACEHOLDERS. Replace `profile.png` with a real photo before
submitting (same filename keeps the markup unchanged). `favicon.png` can stay.

Approved copy for the placeholders in index.html:
- Tagline (line 16): "Software developer in training — building for the web,
  one page at a time."
- Meta description (line 8): "Portfolio of Mfon-Obong Umoh, a front-end
  developer in training. Projects in semantic HTML, CSS layout and JavaScript,
  built through the CodeCamp challenge."

## Video placeholder (2026-12-20)

`images/video-poster.png` (1280x720, 6.5 KB) — play-button poster frame for a
`<video>` element with NO source yet (placeholder player, learner's choice).
BEFORE SUBMITTING: the media requirement needs a real source — either record a
~20 s clip into `media/` and add a `<source>`, or swap to a YouTube embed.
A `<video>` with no source is structurally valid but has no media to grade.

## Graded checkpoint (2026-12-20, commit 86f172c) — 79/100

Semantics 17/20 | Text 13/15 | Paths 11/15 | Form 10/15 | Media 6/10 |
Table 10/10 | Metadata 3/5 | Repo 9/10

Blocking defects found:
- pages/contact.html:31 `<label for"companyname">` — missing `=`, label not
  associated (likely a W3C error).
- pages/contact.html:58 phone input uses `type="number"` — should be `type="tel"`.
- pages/contact.html — only ONE `required` field (fullname).
- pages/contact.html — no mailto:, no external link with target="_blank".
- pages/education.html:8 description typo "developer i training".
- index.html — `<video>` has no `<source>`, so no actual media.
- Checkbox group uses `<p>` instead of `<fieldset><legend>`.
- "Education & Experience" should be `Education &amp; Experience`.

Recoverable to ~93 without new content (see fix order in the session message).
W3C validator was rate-limited (429/502); last confirmed run was 0 messages on
index.html at commit 9e87ee5. Re-run before submission.

## HTML wrap-up published (2026-12-20)

`docs/html/guide.md` — professional semantic HTML reference: document skeleton,
landmarks + the section/article/div decision tree, headings, text semantics,
lists, links, alt decision table, media, tables, forms, ARIA, paths, validation,
do/don't checklist, 12 edge-decision answers.

`docs/html/patterns/` — 7 complete specimens (personal site, blog article,
business, school, agency, product page, admin dashboard), each commented with
the decisions that matter. `docs/html/README.md` indexes them.

All 7 pass strict html-validate (recommended + heading-level, no-dup-id,
input-missing-label, wcag h30/h37/h63, no-deprecated-attr).
Day 9 CV project remains at 79/100 with the fixes listed above outstanding.
