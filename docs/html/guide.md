# Semantic HTML — Professional Reference

The one principle everything else follows from: **HTML describes what content
*is*, not what it looks like.** CSS decides appearance. If you find yourself
choosing a tag because it "looks right", you have the wrong tool.

A page is not a picture. It is a document with structure, read by browsers,
search engines, screen readers, and future maintainers.

---

## 1. Document skeleton

Every page starts identically. This is not boilerplate to memorise — each line
has a job.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title | Site Name</title>
  <meta name="description" content="One sentence, 150-160 chars, specific.">
  <link rel="icon" href="images/favicon.png">
</head>
<body>
  ...
</body>
</html>
```

| Line | Why it exists |
|---|---|
| `<!DOCTYPE html>` | Without it the browser uses **quirks mode** — a legacy layout mode that silently breaks sizing |
| `lang="en"` | Screen readers pick a pronunciation voice from it; translation tools rely on it |
| `charset` **first** | It must be inside the first 1024 bytes, or the browser may guess the encoding and mangle characters |
| `viewport` | Without it, phones render the page at 980px wide and zoom out |
| `title` | The clickable line in search results and the browser tab. Unique per page |
| `description` | Not a ranking factor, but it is the summary shown under the link. Unique per page |

### Head elements professionals add

```html
<meta name="theme-color" content="#1e293b">
<link rel="canonical" href="https://example.com/page">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="https://example.com/social.png">
```

- `canonical` — the one true URL when the same content is reachable several ways
  (`/page`, `/page/`, `?utm=...`).
- `og:*` — what Slack, WhatsApp, LinkedIn and X show when someone shares a link.
  Without them the preview is blank or a random image.

**Don't** put `<style>` or `<script>` inline in the head of a page you will
maintain. External files are cacheable and reviewable.

---

## 2. Landmarks — the skeleton of the body

```html
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header>
    <nav aria-label="Primary">...</nav>
  </header>
  <main id="main">
    ...
  </main>
  <footer>...</footer>
</body>
```

| Element | Meaning | Rules |
|---|---|---|
| `<header>` | Introductory content for its nearest sectioning ancestor | Once at page level. A `<section>` or `<article>` may have its own |
| `<nav>` | A **major** block of navigation links | Not every link group. Several are fine — label each with `aria-label` |
| `<main>` | The primary content of the document | **Exactly one**, and it must not contain site-wide chrome |
| `<footer>` | Closing content: copyright, contact, secondary links | Once at page level; also valid inside section/article |
| `<aside>` | Tangentially related content: pull quotes, related links, ads | If it is essential to the main content, it is not an aside |
| `<section>` | A **thematic grouping with a heading** | No heading → it is not a section. Use `<div>` |
| `<article>` | A **self-contained** composition that would make sense syndicated | A blog post, news item, forum post, product card, comment |

### The decision tree that settles 90% of arguments

```
Does it have a heading AND represent a distinct topic?
├── Yes → is it self-contained (would it make sense alone, e.g. in an RSS feed)?
│         ├── Yes → <article>
│         └── No  → <section>
└── No  → is it purely a styling/scripting hook?
          ├── Yes → <div>
          └── No  → can an existing element do the job? (ul, figure, p, blockquote...)
```

`<div>` and `<span>` are not failures. They are the correct answer when there is
no meaning to express. The failure is using `<div>` where meaning exists.

**The classic mistake:** wrapping a page shell in `<main>`.

```html
<!-- WRONG: main must not contain the sidebar -->
<main>
  <aside class="sidebar">...</aside>
  <div class="content">...</div>
</main>

<!-- RIGHT -->
<div class="page-shell">
  <aside class="sidebar">...</aside>
  <main>...</main>
</div>
```

---

## 3. Headings

- **One `<h1>` per page**, and it should say what the page is.
- **Never skip levels.** h1 → h2 → h3. A jump from h1 to h4 is a navigation bug
  for screen-reader users, who often jump by heading level.
- **Never choose a heading level for its size.** That is CSS.
- A heading introduces the content that follows it. A heading with nothing under
  it is a lie.
- A `<section>` or `<article>` needs a heading. If you cannot name the region, it
  is a `<div>`.

**Where the h1 goes:** at the top of `<main>`, or inside the page `<header>`.
Both are defensible. What matters is that there is one, it comes first, and it
names the page. Do not use the site/logo name as the h1 on every page — that
makes every page's h1 identical and useless.

---

## 4. Text semantics

| Element | Use for | Not for |
|---|---|---|
| `<p>` | A paragraph of prose | Layout spacing (use CSS) |
| `<strong>` | **Importance** — "do not delete this" | Bold appearance |
| `<b>` | Bold with no extra importance (a keyword, a product name) | Emphasis |
| `<em>` | **Stress emphasis** that changes meaning | Italics appearance |
| `<i>` | A term in another language, a technical term, a thought | Emphasis |
| `<mark>` | Text highlighted **because it is relevant now** (search hit) | Decoration |
| `<small>` | Fine print, legal text, side comments | Small-looking text |
| `<time datetime="2026-12-20">20 Dec 2026</time>` | Any date or time | — |
| `<abbr title="Cascading Style Sheets">CSS</abbr>` | Abbreviations, on first use | Every occurrence |
| `<blockquote cite="url">` + `<cite>` | A quotation from another source | Indenting text |
| `<code>`, `<kbd>`, `<samp>`, `<var>` | Code, keys, program output, variables | Styled text |
| `<del>` / `<ins>` | Removed / inserted content (edits, prices) | Strikethrough styling |
| `<dl>` `<dt>` `<dd>` | Name/value pairs: FAQs, glossaries, spec sheets | Generic lists |
| `<hr>` | A thematic break between sections | A decorative line |
| `<br>` | A line break **inside** a poem, address or lyric | Spacing between paragraphs |

`<strong>` vs `<b>` and `<em>` vs `<i>` are not about appearance — both look
identical by default. The difference is what a screen reader or an indexing
engine understands.

**Never** use `<br>` to create vertical space. That is `margin`/`padding`.

---

## 5. Lists

- `<ul>` — unordered: order does not matter.
- `<ol>` — ordered: sequence matters (steps, rankings, recipes).
- `<dl>` — description list: term/definition pairs.
- Nest a list **inside an `<li>`**, never as a direct child of another list.

```html
<ul>
  <li>HTML
    <ul>
      <li>Semantic structure</li>
      <li>Forms</li>
    </ul>
  </li>
  <li>CSS</li>
</ul>
```

- Navigation is a list of links. Screen readers announce "list, 5 items" — that
  is useful information about the page.
- Breadcrumbs are an `<ol>` (they have an order).
- **Don't** use a list for a single item, or to fake layout columns.
- `<ol start="5">`, `<ol reversed>`, `<li value="3">` exist — use them instead of
  hand-numbering text.

---

## 6. Links

**Link text must make sense out of context**, because screen-reader users often
pull up a list of every link on the page.

| Bad | Good |
|---|---|
| Click here | Download the 2026 course catalogue (PDF, 2 MB) |
| Read more | Read more about our admissions process |
| Link | View Mfon-Obong's projects on GitHub |

Rules:

- **A link navigates. A button acts.** Submitting a form, opening a menu,
  toggling a theme → `<button>`. Going to another URL → `<a href>`.
- External links opening a new tab need `target="_blank"` **and**
  `rel="noopener noreferrer"` (without `noopener`, the new page can manipulate
  your page through `window.opener`).
- `href="mailto:you@example.com"`, `href="tel:+2348012345678"` — phone numbers get
  digits only, no spaces.
- `href="report.pdf" download` forces a download.
- Anchor links need a target with a matching `id`: `<a href="#top">` + `id="top"`.
- Mark the current page: `<a href="about.html" aria-current="page">About</a>`.
- **Skip link** first in the body, so keyboard users can bypass the nav.
- Never ship `href="#"` as a placeholder — it scrolls to top and lies about being
  a link. Use a real URL, or a `<button>`.

---

## 7. Images and `alt`

`alt` is not optional, and it is not a caption.

| Image is... | `alt` |
|---|---|
| **Informative** (chart, portrait, product) | Describe the information: `alt="Bar chart: sales rose 40% in Q3"` |
| **Decorative** (background swirl, spacer) | `alt=""` — empty, so screen readers skip it |
| **Functional** (a link or button image) | Describe the destination/action: `alt="Search"` |
| **Complex** (detailed diagram) | Short `alt` plus a longer description nearby or via `aria-describedby` |

Rules:

- Do not start with "image of" / "photo of" — the screen reader already says it.
- Do not put the filename in `alt`.
- Do not repeat the caption. If the `<figcaption>` already says it, use `alt=""`.
- Keep it under ~125 characters.
- **Always** set `width` and `height` so the browser reserves space and the page
  does not jump while loading (that jump is layout shift, and it is measured).
- `loading="lazy"` on images below the fold; never on the logo or hero image.
- Responsive images:

```html
<img src="photo-800.jpg"
     srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
     sizes="(max-width: 600px) 100vw, 50vw"
     width="800" height="600" alt="...">
```

- `<picture>` when the *format* or *art direction* changes by screen size:

```html
<picture>
  <source media="(min-width: 800px)" srcset="hero-wide.avif" type="image/avif">
  <img src="hero.jpg" width="800" height="400" alt="...">
</picture>
```

- A captioned image, diagram or code sample belongs in `<figure>` + `<figcaption>`.

---

## 8. Media

```html
<video controls poster="images/poster.png" width="640" height="360">
  <source src="media/intro.mp4" type="video/mp4">
  <track kind="captions" src="media/intro.vtt" srclang="en" label="English">
  Your browser does not support video. <a href="media/intro.mp4">Download it</a>.
</video>
```

- `controls` gives the player UI. Without it there is no way to play.
- `poster` is the still frame before playback.
- `<track kind="captions">` is not optional for anything with speech — captions
  are an accessibility requirement, not a nicety.
- The fallback text between the tags only shows in browsers that cannot play it.
- Never autoplay with sound. Muted autoplay is tolerable; surprising audio is not.
- Third-party embeds: `<iframe>` needs a `title` (its accessible name) and
  `loading="lazy"`. Prefer the privacy-friendly domain (`youtube-nocookie.com`).

---

## 9. Tables

**A table is for tabular data.** If you are using it to lay out a page, stop —
that is what CSS grid is for.

```html
<table>
  <caption>Quarterly revenue, 2026</caption>
  <thead>
    <tr>
      <th scope="col">Quarter</th>
      <th scope="col">Revenue</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Q1</th>
      <td>1.2M</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>1.2M</td>
    </tr>
  </tfoot>
</table>
```

- `<caption>` is the table's title. It is announced before the data and it is the
  single biggest accessibility win in a table.
- `<th scope="col">` / `scope="row"` tells a screen reader which cells label
  which. Without `scope`, a complex table becomes unlabelled numbers.
- `<thead>`/`<tbody>`/`<tfoot>` group rows. `<tfoot>` is optional.
- **Never** use `border`, `cellpadding`, `cellspacing`, `width`, `align` — all
  obsolete presentational attributes. CSS does that.
- A table that scrolls horizontally on mobile needs a wrapper:
  `<div class="table-scroll">`. This is a legitimate `<div>` — it is purely a
  layout hook with no meaning of its own.

---

## 10. Forms

Forms are where accessibility failures cost the most, because a broken form is a
broken business.

```html
<form action="/subscribe" method="post">
  <fieldset>
    <legend>Contact details</legend>

    <label for="email">Email address</label>
    <input type="email" id="email" name="email"
           autocomplete="email" required
           aria-describedby="email-hint">
    <p id="email-hint">We only use this to send the newsletter.</p>

    <button type="submit">Subscribe</button>
  </fieldset>
</form>
```

Rules:

- **Every input needs a label.** Associate with `for`/`id` (preferred) or by
  wrapping. A `placeholder` is **not** a label — it disappears as soon as the user
  types, and screen readers treat it inconsistently.
- `for` must match the input's `id` **exactly**, including case.
- Group related controls in `<fieldset>` with a `<legend>`. Radios and checkbox
  groups especially: the legend is the group's question.
- **`type` is validation.** Use `email`, `tel`, `url`, `date`, `number`,
  `password`, `search`, `color`, `range`. The browser gives you a keyboard, a
  picker and free validation. `type="number"` is for quantities, **never** for
  phone numbers or card numbers (leading zeros are stripped).
- `required` for genuinely required fields — and say so in the label or hint.
- `autocomplete` on name/email/address/password — it saves real user effort.
- `name` on every control that submits. No `name` → no data sent.
- `<button type="submit">` submits; `<button type="button">` does not. **Always
  write the type** — the default inside a form is `submit`, which is how "cancel"
  buttons accidentally submit forms.
- Errors: `aria-invalid="true"` on the field, and a message linked with
  `aria-describedby`. Never colour alone.
- Never validate only with `pattern` and no explanation — tell the user the rule.

---

## 11. Interactive elements and ARIA

- `<button>` for actions, `<a>` for navigation. Not interchangeable.
- `<details>`/`<summary>` gives you a disclosure widget with **zero JavaScript**
  and correct keyboard behaviour. Reach for it before building a custom accordion.
- `<dialog>` gives you a modal with focus trapping and Escape handling built in.
- **`tabindex` is almost always wrong.** `tabindex="0"` on a non-interactive
  element makes it focusable but not usable; any positive value scrambles the tab
  order. Never use a positive `tabindex`.
- **The first rule of ARIA: don't use ARIA.** Native elements already carry the
  semantics and the keyboard behaviour. `<button>` beats
  `<div role="button" tabindex="0">` every time.
- The second rule: `aria-label` names a control; `aria-describedby` links help
  text; `aria-expanded`/`aria-controls` describe a toggle; `aria-current="page"`
  marks the active nav item; `aria-live="polite"` announces updates.
- Icon-only buttons need an accessible name:
  `<button aria-label="Close">&times;</button>`.
- Decorative icons need `aria-hidden="true"` so they are not announced.

---

## 12. Files, paths and naming

| Rule | Why |
|---|---|
| `index.html` is a folder's default file | Servers serve it for a directory request |
| Lowercase, hyphens: `case-study.html` | Linux servers (and GitHub Pages) are **case-sensitive**; spaces break URLs |
| Relative paths: `images/a.png`, `../index.html` | A leading `/` means **domain root**, which breaks on project subpaths like `/my-repo/` |
| Forward slashes always | `images\a.png` is a Windows filesystem path, not a URL |
| `../` climbs exactly one level | From `pages/contact.html`, `../index.html` is the site root |

The rule beginners get wrong most often: **a relative URL resolves against the
current document's URL**, not the site root. On `pages/contact.html`,
`href="index.html"` requests `pages/index.html` — a 404.

---

## 13. Validation and review

- **W3C validator**: `https://validator.w3.org/nu/?doc=<your-url>` — the ground
  truth for conformance. Zero errors before shipping.
- **Local**: `npx html-validate file.html`.
- **Accessibility**: Lighthouse (DevTools → Lighthouse) and the axe extension.
- **Keyboard test**: put the mouse away. Tab through the page. Can you reach every
  control? Can you see where you are? Can you escape a modal?
- **Zoom to 200%** and check nothing overlaps or disappears.

Valid HTML is the floor, not the goal. A page can be perfectly valid and still be
useless to a screen reader.

---

## 14. Do / Don't — the compact checklist

**Do**

- One `<h1>` per page; headings in order.
- `<main>` exactly once, containing only the page's primary content.
- Label every form control; `type` every input correctly.
- Give every image an `alt` decision: describe it, or empty it deliberately.
- Use `<caption>` and `scope` on tables.
- Use relative paths; lowercase, hyphenated filenames.
- Put `width`/`height` on images and media.
- Validate, then test with the keyboard.

**Don't**

- Use `<div>` where a semantic element exists.
- Use `<br>` for spacing, or a `<table>` for layout.
- Choose a heading level for its size.
- Use a `<div>` as a button, or an `<a>` without `href` as a button.
- Use `placeholder` as a label.
- Use positive `tabindex`, or ARIA where a native element exists.
- Use presentational attributes (`border`, `align`, `bgcolor`, `cellpadding`).
- Leave `href="#"` in shipped code.
- Start `alt` with "image of".
- Ship without validating.

---

## 15. Edge decisions (the "it depends" cases)

**One h1 or several?** One. HTML5 allows several in nested sections, but no
assistive technology or search engine rewards it, and it makes the outline
ambiguous.

**`<section>` or `<div>`?** Heading → section. No heading → div.

**`<article>` for a product card?** Yes, if it is self-contained and could stand
alone. Many teams use `<li>` inside a `<ul>` for a grid of cards; both are
defensible. Pick one and be consistent.

**Is a sidebar an `<aside>`?** Only if its content is tangential. A dashboard's
primary navigation is `<nav>`, not `<aside>`.

**Can `<header>` be inside `<main>`?** Yes — a page can have a site header and an
article header. `header` is scoped to its nearest sectioning ancestor.

**Multiple `<nav>` elements?** Fine. Label them:
`<nav aria-label="Primary">`, `<nav aria-label="Footer">`,
`<nav aria-label="Breadcrumb">`.

**Is `<br>` ever right?** Inside a postal address, a poem, or song lyrics. Never
for spacing.

**`<b>` and `<i>` at all?** Yes — for a product name or a foreign phrase where
there is no importance or emphasis. They are correct tools with narrow jobs.

**Where does contact information go?** `<address>` — but only for the contact
details of the *nearest article or the document*, not any address on the page.

**Do I need `<tbody>`?** The browser inserts it if you omit it. Write it anyway;
explicit beats implicit when someone else reads the source.

**Should I use `<div>` for a wrapper?** Yes, when it exists purely to hold a
layout or a scroll container. That is exactly what div is for.

**Should the logo be an `<h1>`?** No. It is a link home. The page's subject is
the h1.

