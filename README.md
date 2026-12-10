# Found Skills: the showcase site

One page per finished project, each with the live project running inside the page where a browser can run it.
Built with Next.js and published as plain files.

**Open it: https://lukascs.github.io/showcase/**

![The first page](docs/home.png)

| A project page with the project running in it | On a phone, in the dark colours |
|---|---|
| ![project](docs/project.png) | ![phone](docs/phone.png) |

## What it does

- **A card per project**, filtered by kind and by "runs in the browser". The filter is in the address
  (`?kind=game&live=1`), so a filtered list can be linked and survives a reload.
- **A page per project**: what it is, how it was checked, what it is built with, pictures, and a
  "Try it here" box that starts the real project inside the page. Nothing starts before the visitor asks: twelve
  shaders should not run because somebody scrolled past.
- **A project that needs a server says so**, with the reason, in place of a demo.
- **Adding a project is one entry** in `content/projects.ts` and its pictures in `content/shots/`.

## How it is built

```
content/projects.ts            every project as typed data: the only place that knows them
content/shots/*.png            the pictures as they came out of each project's own browser check
tools/pictures.mjs             before every build: each PNG becomes WebP in four widths
lib/shot-loader.ts             the image loader: next/image asks for a width, this answers with a file
app/page.tsx                   the first page (server component) and its static fallback
app/project-grid.tsx           the filter (client component)
app/projects/[slug]/page.tsx   one page per project: generateStaticParams, generateMetadata
app/projects/[slug]/demo.tsx   the live project, started on request (client component)
app/sitemap.ts, not-found.tsx  the sitemap and the 404 page
```

Decisions:

- **Plain files, no server.** `output: 'export'` writes 19 HTML files. GitHub Pages serves them under
  `/showcase`, so the base path comes from one environment variable and nothing else knows about it.
- **Only two components run in the browser**: the filter and the demo box. Everything else is rendered at build
  time. The HTML file of the first page holds all 18 cards before any script runs; a check reads the raw file
  to prove it.
- **Responsive pictures without an image server.** A static export has nothing that could resize pictures on
  request. So they are resized before the build, in exactly the widths the configuration allows, and a
  six-line loader maps a width to a file. A card on a phone loads a 480-pixel WebP, not the 1280-pixel
  screenshot. A test compares the three places where the widths are listed.
- **The filter answers at once.** It keeps its state itself and rewrites the address next to it with
  `history.replaceState`, in place of a router navigation that would fetch data for a page that is already
  there.
- **The whole card is the link**, through a stretched pseudo-element of the title link: one link per card for
  a screen reader, a large target for a finger.
- **Telemetry is switched off** in every build this repository runs (`NEXT_TELEMETRY_DISABLED=1`).

Found on the way: Next 16.5.1 writes the prefetch file of a dynamic route under a different name on Windows
(`__next.projects/$d$slug/__PAGE__.txt`) than on Linux (`__next.projects.$d$slug.__PAGE__.txt`). The browser
asks for the second. A site built on Windows therefore answers 404 to link prefetches (pages still open). The
published site is built on Linux by GitHub Actions; the same build was run in a Linux container to confirm the
difference, and `tools/see_it_run.py` serves a Windows build under the right name.

## Run it

```
npm install
npm run dev          http://localhost:3000
npm run build        the site as files in out/
npm test             5 tests of the content and the image loader
```

## How it was checked

- `npm test`: every project has a unique address and row; it either runs in the browser or says why not; every
  picture exists, is used once and has a text alternative; the loader never answers with a smaller picture
  than asked.
- `python tools/see_it_run.py`: 18 checks in Chrome against the built files, served under `/showcase` the way
  GitHub Pages does: cards, picture formats and widths, the filter and a reload, navigation without a new
  document, the live project starting and stopping inside the page, the 404 page, the sitemap, phone width,
  dark colours, no failed request. The same script takes an address: it was run against the published site.
- [A11y Sheriff](https://github.com/LukasCS/a11y-sheriff), one of the projects shown here, went through the
  pages: its one finding (a checkbox of 20 pixels) is repaired.
- GitHub Actions runs the tests, builds, runs the browser check and publishes on every push.

Built with Next.js 16.5, React 19 and TypeScript.

## License

MIT
