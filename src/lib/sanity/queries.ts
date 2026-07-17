export const productQuery = `*[_type == "product"] | order(_createdAt desc){
  _id,
  name,
  "slug": slug.current,
  sku,
  summary,
  description,
  originalPrice,
  salePrice,
  stock,
  sold,
  rating,
  reviewCount,
  tags,
  colors,
  capacities,
  warrantyMonths,
  shippingNote,
  featured,
  bestseller,
  isNew,
  flashSale,
  comboReady,
  badge,
  specs,
  usageGuide,
  highlights,
  images[]{
    "src": asset->url,
    alt
  },
  category->{ "slug": slug.current },
  brand->{ "slug": slug.current }
}`;

export const categoryQuery = `*[_type == "category"] | order(name asc){
  _id,
  name,
  "slug": slug.current,
  description,
  group,
  icon,
  highlight
}`;

export const postQuery = `*[_type in ["post", "news"]] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  excerpt,
  body,
  "coverImage": coverImage.asset->url,
  type,
  category,
  publishedAt,
  readMinutes,
  seoTitle,
  seoDescription,
  tags,
  author->{ name, role, "avatar": avatar.asset->url }
}`;
