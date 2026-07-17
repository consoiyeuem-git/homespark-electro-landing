export type NavGroup =
  | "gia-dung"
  | "nha-bep"
  | "dien-lanh"
  | "thong-minh"
  | "khuyen-mai"
  | "tin-tuc"
  | "blog";

export type PriceRange = "duoi-1-trieu" | "1-3-trieu" | "3-7-trieu" | "tren-7-trieu";

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  group: NavGroup;
  icon: string;
  highlight: string;
};

export type Brand = {
  id: string;
  name: string;
  slug: string;
  origin: string;
};

export type ProductImage = {
  alt: string;
  src: string;
};

export type ProductReview = {
  author: string;
  location: string;
  rating: number;
  content: string;
  createdAt: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  categorySlug: string;
  brandSlug: string;
  summary: string;
  description: string[];
  originalPrice: number;
  salePrice: number;
  badge: string;
  stock: number;
  sold: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  colors: string[];
  capacities: string[];
  warrantyMonths: number;
  shippingNote: string;
  featured: boolean;
  bestseller: boolean;
  isNew: boolean;
  flashSale: boolean;
  comboReady: boolean;
  images: ProductImage[];
  videoTitle: string;
  videoPoster: string;
  specs: Array<{ label: string; value: string }>;
  usageGuide: string[];
  highlights: string[];
  reviews: ProductReview[];
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  eyebrow: string;
};

export type PromoCard = {
  id: string;
  title: string;
  description: string;
  badge: string;
  href: string;
};

export type PostType = "news" | "blog";

export type Author = {
  id: string;
  name: string;
  role: string;
  avatar: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  coverImage: string;
  type: PostType;
  authorId: string;
  category: string;
  publishedAt: string;
  readMinutes: number;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
};

export type Testimonial = {
  id: string;
  customer: string;
  role: string;
  quote: string;
  rating: number;
};

export type SiteStat = {
  label: string;
  value: string;
  detail: string;
};

export type StoreSettings = {
  brandName: string;
  hotline: string;
  zaloNumber: string;
  address: string;
  email: string;
  heroVideoLabel: string;
};

export type DashboardMetric = {
  label: string;
  value: string;
  trend: string;
};
