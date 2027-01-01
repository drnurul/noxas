const POST_CARD_FIELDS = `
  "slug": slug.current,
  title,
  excerpt,
  coverImage,
  "coverAlt": coalesce(coverImage.alt, title),
  "category": coalesce(category->title, "Web Development"),
  "author": {
    "name": coalesce(author->name, "NOXAS Editorial Team"),
    "role": coalesce(author->role, "Web Engineering & Strategy"),
    "initials": author->initials,
    "bio": author->bio
  },
  publishedAt,
  "updatedAt": coalesce(updatedAt, _updatedAt, publishedAt),
  tags,
  "featured": coalesce(featured, false),
  "popular": coalesce(popular, false),
  "seoTitle": coalesce(seoTitle, title),
  "seoDescription": coalesce(seoDescription, excerpt),
  body
`;

export const ALL_POSTS_QUERY = `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    ${POST_CARD_FIELDS}
  }
`;

export const POST_BY_SLUG_QUERY = `
  *[_type == "post" && slug.current == $slug][0] {
    ${POST_CARD_FIELDS}
  }
`;

export const ALL_SLUGS_QUERY = `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    "slug": slug.current,
    publishedAt,
    "updatedAt": coalesce(updatedAt, _updatedAt, publishedAt)
  }
`;
