# HTML Patterns — reference specimens

These are **study material**, not solutions to any assignment. Read them, argue
with them, copy the *decisions* into your own work. Your graded projects stay
yours to write.

The written rules live in [`guide.md`](guide.md). These files are the same rules
applied to real page shapes, with a comment at the top of each explaining the
choices that matter.

| File | Shape | Notice |
|---|---|---|
| `patterns/personal-website.html` | One-page CV / portfolio | h1 is the person; `<figure>` for the portrait; `<address>` for contact |
| `patterns/blog-article.html` | Long-form post | One `<article>`; post `<header>`; TOC as `<nav>`; comments as `<article>`s; related posts as `<aside>` |
| `patterns/business-website.html` | Company marketing site | Services as nested list + `<article>`s; stats as `<dl>`; pricing as a real `<table>`; labelled footer navs |
| `patterns/school-website.html` | Institution site | Admissions steps as `<ol>`; term dates as `<table>` with `<time>`; FAQs as `<details>`; map `<iframe>` with `title` |
| `patterns/agency-website.html` | Studio / portfolio site | Case studies as `<article>` with their own `<header>`/`<footer>`; process as `<ol>`; results as `<dl>` |
| `patterns/product-page.html` | E-commerce product | Breadcrumbs as `<nav><ol>`; discount as `<del>`+`<ins>`; one `<fieldset>` per decision; specs `<table>` |
| `patterns/dashboard.html` | Admin app shell | Shell is a `<div>`; sidebar `<nav>` OUTSIDE `<main>`; filters as `<form method="get">`; data grid as `<table>` |

## What every file deliberately does

- No CSS. These are structure specimens; styling is a separate skill.
- No JavaScript. Everything here works with the platform alone
  (`<details>`, `<dialog>`, form validation).
- Relative paths throughout. A leading `/` breaks on project subpaths.
- `alt` on every image, and it is a *decision* (described, or deliberately empty).
- `<caption>` and `scope` on every table.
- A heading on every `<section>`, and `<div>` only where there is no meaning.
- `aria-label` on every `<nav>` when a page has more than one.

## Reading them

Open any file directly in a browser (`file://` works) or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/docs/html/patterns/personal-website.html`.

**Image and page paths are illustrative.** These files reference images and
sibling pages that do not exist in this repo, so you will see broken images and
404s when you click through. That is expected — the markup is the lesson.

## Checking your own work against these

```bash
npx html-validate your-page.html
```

Then run the real conformance check:

`https://validator.w3.org/nu/?doc=<your-url>`

And the test that no validator can do for you: put the mouse away, and tab
through the page.
