# hugo-theme

A Hugo theme for a personal site: homepage, blog, optional photo gallery, optional Now page, search, dark mode, and multilingual UI.

This is the working name. Personal photos and copy from [example.com](https://example.com) are not included.

## Use it

Hugo 0.146 or later, extended edition.

```bash
git submodule add https://github.com/suntan6z/hugo-theme.git themes/hugo-theme
```

In the site's `hugo.toml`:

```toml
theme = "hugo-theme"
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

## Credit

If you use this theme, please link back to [example.com](https://example.com).
