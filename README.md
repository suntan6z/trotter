# Trotter

**A Hugo theme for a personal site with a front door.** A portrait homepage, a blog made for reading, dark mode, search, and room for photos, a Now page, and a multilingual UI.

[![Minimum Hugo Version](https://img.shields.io/static/v1?label=Hugo&message=0.146.0%2B&color=blue&logo=hugo)](https://github.com/gohugoio/hugo/releases)
[![License](https://img.shields.io/github/license/suntan6z/trotter)](https://github.com/suntan6z/trotter/blob/main/LICENSE)

![Trotter homepage](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-screenshot.png)

[Why Trotter](#why-trotter) · [Screenshots](#screenshots) · [Get started](#get-started) · [Make it yours](#make-it-yours) · [Example site](#example-site)

Trotter builds the site you send when someone asks who you are: a greeting, a face, recent writing, and a way to get in touch. The screenshots come from the example site in this repository. Drop in your portrait, your name, and your articles, and the same layout becomes yours.

## Why Trotter

The look is warm paper, a wine accent, and two self-hosted typefaces: **Fraunces** for headings, **DM Sans** for everything else. Light and dark mode both ship, with a toggle for readers who want to choose.

The homepage is a front door. The blog is a place to sit with a piece of writing: category filters, a table of contents, related posts, share buttons, and a reading progress bar. Search covers articles and pages.

The extras stay quiet until you want them. A photo gallery with city filters and a lightbox. A Now page. A quote. A résumé button. English, French, and Italian interface strings, ready to extend.

## Screenshots

### Homepage

| Light | Dark |
| --- | --- |
| ![Homepage in light mode](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-home-light.png) | ![Homepage in dark mode](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-home-dark.png) |

### Blog

![Blog list](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-blog.png)

### Article

![Article page](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-article.png)

### Gallery

![Photo gallery](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-gallery.png)

### Now

![Now page](https://raw.githubusercontent.com/suntan6z/trotter/main/images/example-now.png)

## Features

- Homepage with a hero portrait, optional quote, and optional résumé button
- Blog list with category filters, article pages, related posts, and a table of contents
- Optional photo gallery with city filters, a swipeable strip, and a lightbox
- Optional Now page, after the idea from [Derek Sivers](https://sive.rs/now)
- Client-side search with filters
- Light and dark mode, including a manual toggle
- English, French, and Italian interface strings
- Responsive layout
- RSS, sitemap, Open Graph tags, and a small RSS helper for readers

## Get started

Hugo 0.146 or later, extended edition.

```bash
git submodule add https://github.com/suntan6z/trotter.git themes/trotter
```

In the site's `hugo.toml`:

```toml
theme = "trotter"
```

Hugo does not copy `[outputs]`, `[frontmatter]`, `[related]`, or `enableRobotsTXT` from a theme. A consuming site needs at least:

```toml
enableRobotsTXT = true

[frontmatter]
  lastmod = ["lastmod", "date", "publishDate"]

[related]
  includeNewer = true
  threshold = 0
  toLower = false
  [[related.indices]]
    name = "category"
    weight = 100
  [[related.indices]]
    name = "date"
    weight = 10

[outputs]
  home = ["HTML", "Sitemap", "ROBOTS", "BUILDINFO", "SEARCHINDEX"]
  section = ["HTML", "RSS"]

[mediaTypes]
  [mediaTypes."text/plain"]
    suffixes = ["txt"]
```

The custom output formats themselves (`BUILDINFO`, `SEARCHINDEX`, `ROBOTS`, RSS `feed.xml`) are defined in the theme and do merge.

## Make it yours

Site files override theme files of the same path.

| What | Where |
| --- | --- |
| Site title, author, description | `hugo.toml` |
| Greeting and homepage copy | `i18n/en.toml` (`hero_heading`, `hero_intro`) and the matching French and Italian files |
| Portrait | `assets/img/hero.webp` and `assets/img/hero.jpeg` |
| Logo | `static/img/logo.svg` and `static/img/footer.svg` |
| Social links | `params.linkedin`, `params.mastodon`, `params.github` |
| Blog filters | `params.categories`, using the same English keys as article front matter |

### Optional features

| Feature | How to turn it on |
| --- | --- |
| Quote | `params.quote` (and optionally `quoteAuthor`, `quoteArticle`) |
| Résumé button | `params.resumeUrl` |
| Gallery | `data/gallery_cities.json` plus headless `content/gallery/<slug>/` bundles |
| Now page | `content/now/` with `now.json` and `type: "now"` |
| Search-console tags | `params.googleSiteVerification`, `params.bingSiteVerification` |

## Example site

Clone this repository and run the bundled example:

```bash
git clone https://github.com/suntan6z/trotter.git trotter
cd trotter/exampleSite
hugo server --themesDir ../.. --theme trotter
```

Hugo looks up a theme by folder name, so `--theme` must match the directory this repository is checked out as.

## License

Trotter is released under the MIT license. See [LICENSE](LICENSE).
