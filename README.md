# hugo-theme

**A personal site theme for [Hugo](https://gohugo.io/).** Homepage, blog, optional photo gallery, optional Now page, search, dark mode, and a multilingual UI.

[![Minimum Hugo Version](https://img.shields.io/static/v1?label=Hugo&message=0.146.0%2B&color=blue&logo=hugo)](https://github.com/gohugoio/hugo/releases)
[![License](https://img.shields.io/github/license/suntan6z/hugo-theme)](https://github.com/suntan6z/hugo-theme/blob/main/LICENSE)

![hugo-theme homepage](https://raw.githubusercontent.com/suntan6z/hugo-theme/main/images/example-screenshot.png)

[Features](#features) · [Screenshots](#screenshots) · [Installation](#installation) · [Configuration](#configuration) · [Example site](#example-site)

The screenshots are from the example site in this repository. Personal photos and copy are not included.

## Features

- Homepage with hero photo, optional quote, and optional résumé button
- Blog list with category filters, article pages, related posts, and a table of contents
- Optional photo gallery with city filters and a lightbox
- Optional Now page
- Client-side search
- Light and dark mode, including a manual toggle
- English, French, and Italian interface strings
- Responsive layout
- RSS, sitemap, and Open Graph tags

## Screenshots

### Homepage

| Light | Dark |
| --- | --- |
| ![Homepage in light mode](https://raw.githubusercontent.com/suntan6z/hugo-theme/main/images/example-home-light.png) | ![Homepage in dark mode](https://raw.githubusercontent.com/suntan6z/hugo-theme/main/images/example-home-dark.png) |

### Blog

![Blog list](https://raw.githubusercontent.com/suntan6z/hugo-theme/main/images/example-blog.png)

### Article

![Article page](https://raw.githubusercontent.com/suntan6z/hugo-theme/main/images/example-article.png)

### Now

![Now page](https://raw.githubusercontent.com/suntan6z/hugo-theme/main/images/example-now.png)

## Installation

Hugo 0.146 or later, extended edition.

```bash
git submodule add https://github.com/suntan6z/hugo-theme.git themes/hugo-theme
```

In the site's `hugo.toml`:

```toml
theme = "hugo-theme"
```

## Configuration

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

Put the hero photo in `assets/img/hero.webp` and `assets/img/hero.jpeg`, and the logo in `static/img/logo.svg`. Site files override theme files of the same path.

## Optional features

| Feature | How to turn it on |
|---|---|
| Quote | `params.quote` (and optionally `quoteAuthor`, `quoteArticle`) |
| Résumé button | `params.resumeUrl` |
| Gallery | `data/gallery_cities.json` plus headless `content/gallery/<slug>/` bundles |
| Now page | `content/now/` with `now.json` and `type: "now"` |
| Newsletter box | `params.newsletter = true` and `params.newsletterEndpoint` |
| Partner strip | `params.partnerCategory` matching an article's `category` |
| Contact form | `params.contactEndpoint` |
| Analytics | `params.litlyxProjectId` and `params.litlyxBrokerHost` |
| Search-console tags | `params.googleSiteVerification`, `params.bingSiteVerification` |

`params.categories` is the list of blog filter keys. Keep the same English values in article front matter.

## Example site

```bash
hugo server --source exampleSite --themesDir ../.. --theme hugo-theme
```

From this repository that is:

```bash
cd exampleSite
hugo server --themesDir ../.. --theme hugo-theme
```

## License

hugo-theme is licensed under the MIT license. See [LICENSE](LICENSE).

## Credit

If you use this theme, please link back to [example.com](https://example.com).
