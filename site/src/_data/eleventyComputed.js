function structuredData(data) {
  const { page, site, title, description, cover } = data;
  if (!page.url) return;
  const url = new URL(page.url, site.url).href;
  const profile = new URL("/about/", site.url).href;
  const author = {
    "@type": "Person",
    "@id": profile + "#about-sean-title",
    name: site.author,
    url: profile,
  };

  let entity;
  if (data.layout === "layouts/post.njk") {
    entity = {
      "@type": "BlogPosting",
      headline: title,
      description,
      mainEntityOfPage: url,
      author,
      datePublished: data.publicationDateUnknown ? undefined : page.date.toISOString().slice(0, 10),
      dateModified: data.lastModified && new Date(data.lastModified).toISOString().slice(0, 10),
      image: cover ? new URL(cover, site.url).href : undefined,
    };
  } else if (page.url === "/about/") {
    entity = { "@type": "ProfilePage", mainEntity: author };
  } else if (page.url === "/") {
    entity = { "@type": "WebSite", name: site.name, description, author };
  } else {
    return;
  }
  return JSON.stringify({ "@context": "https://schema.org", url, ...entity }).replaceAll("<", "\\u003c");
}

export default {
  canonicalUrl: (data) =>
    data.canonicalUrl || new URL(data.page.url, data.site.url).href,
  socialImage: (data) =>
    new URL(data.cover || "/assets/share-card.png", data.site.url).href,
  structuredData,
};
