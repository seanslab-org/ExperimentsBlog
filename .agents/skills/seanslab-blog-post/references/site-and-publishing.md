# Site and publishing

## Repository and drafts

- Repository: `https://github.com/seanslab-org/ExperimentsBlog`. Use an existing checkout if available, or clone it. Fetch current `origin/main` and use an isolated working tree if the checkout contains unrelated changes.
- Site root: `site/`. Posts live in `site/src/posts/`. The article layout is `site/src/_includes/layouts/post.njk`. Read the closest existing post before choosing a permalink or editing shared layout.
- Keep unpublished text and images outside both `site/src/` and `site/public/`. A post with `draft: true` is hidden from Writing and the homepage. Eleventy can still render its direct URL and list it in the sitemap, and it copies assets from `site/public/` into the deploy. Keep drafts out of public branches and previews unless the user authorizes public review.

## Article data and images

A new article normally looks like this. Use the actual publication date and select a series that fits the archive, such as Build notes or Engineering practice. Preserve the published permalink and date on ordinary revisions.

```yaml
---
layout: layouts/post.njk
title: "Article title"
description: "What happened and why it matters."
date: YYYY-MM-DD
permalink: /posts/article-slug/index.html
series: "Build notes"
cover: "/assets/article-slug/cover.jpg"
featured: false
languageLabel: English
---
```

- Put post images in `site/public/assets/<article-slug>/` and use `/assets/<article-slug>/...` in the post. Eleventy copies `site/public/` to the deployed root. Use descriptive filenames and compressed images at sizes appropriate for their rendered width.
- The cover is also the social preview image. The article template declares a 1600 × 900 cover, so use a 16:9 image with a good small-screen crop. The shared layout uses an empty alt attribute for the cover. Convey any information essential to understanding it in the accompanying prose. For the body, use a figure and caption when needed, with the native dimensions on the image and lazy loading for images farther down the page.
- Use the article layout and the site's typography and spacing. Prefer Markdown and existing figure patterns over adding global CSS or a custom template to fit one story. The published [ArrowMic build note](https://seanslab.org/posts/arrowmic-the-microphone-you-can-aim/) is an example of a photo from the real setup followed by an app screenshot at the point the interface is discussed.

## Homepage placement

- `site/src/index.njk` renders **Start here** from the `featuredPosts` collection. Set `featured: true` on the requested post. The collection sorts by publication date, newest first, and gives its first item the lead card. An older featured post may appear lower. Preserve accurate dates. If the user requests a specific order the current behavior cannot produce, make the ordering explicit with a scoped template or collection change.
- The **Latest essays** list uses the five newest published posts, regardless of featuring. The **Writing** archive is at `/posts/`. Preserve existing featured choices on a single-post placement request.

## Preview and validate

From `site/`, use the repository's Node version range and run:

```sh
npm ci
npm run build
npm run check
npm run dev
```

Run the dev server only when needed for preview. Verify the generated article, title, description, canonical URL, social image, image loads, and internal and external destinations. Use a browser to check the cover, reading column, and inline figures at desktop and narrow mobile widths. Check for clipping and horizontal overflow. Inspect the relevant homepage section, Writing archive, `/feed.xml`, and `/sitemap.xml` for a new post. For a featured placement request, verify the link inside **Start here**. A homepage-wide title search can match the card in Latest essays.

## Publish and verify

- Use the repository's established GitHub workflow. The current production source is `main`, and Cloudflare Pages builds `site/` with `npm run build` and publishes `dist/`. The verified production project is `seanslab-experiments-blog`, which serves both `seanslab.org` and `blog.seanslab.org`. Older repository notes may name a different Pages project. The site currently sets `https://blog.seanslab.org` as its canonical origin in `site/src/_data/site.js`. Preserve it on routine publication.
- Review exactly what will be sent. Include the post, its assets, and any scoped placement change. A request to publish the article permits the established production workflow. For a draft, review, or PR request, stop at the requested deliverable.
- Identify the commit on `main` that contains the change, then confirm its Cloudflare Pages production deployment or a later production revision that includes it. Branch and PR checks may report a successful preview. Open the article on `seanslab.org` and verify the requested changes in the live text, media, links, or placement. For new articles, also check Writing, the feed, and the sitemap. For a placement request, check the card in the live Start here section.
- If a deploy fails, use the GitHub check’s log link to identify the exact project and revision. Retry a transient failure or correct an in-scope build problem where possible. Use the production account and project shown by the deployment check. Report the specific blocker and what is already available if deployment or verification remains incomplete.
