import {
  authors,
  banners,
  brands,
  categories,
  dashboardMetrics,
  posts,
  products,
  promoCards,
  siteStats,
  storeSettings,
  testimonials,
} from "@/data/mock-store";
import { categoryQuery, postQuery, productQuery } from "@/lib/sanity/queries";
import { hasSanityConfig, sanityClient } from "@/lib/sanity/client";
import type {
  DashboardMetric,
  Post,
  Product,
  ProductCategory,
  StoreSettings,
} from "@/types/store";

type SearchFilters = {
  q?: string;
  category?: string;
  brand?: string;
  promo?: string;
  tag?: string;
  price?: string;
};

async function fetchWithFallback<T>(query: string, fallback: T): Promise<T> {
  if (!hasSanityConfig || !sanityClient) {
    return fallback;
  }

  try {
    return await sanityClient.fetch(query, {}, { next: { revalidate: 1800 } });
  } catch {
    return fallback;
  }
}

export async function getStoreSettings(): Promise<StoreSettings> {
  return storeSettings;
}

export async function getCategories(): Promise<ProductCategory[]> {
  return fetchWithFallback(categoryQuery, categories);
}

export async function getProducts(): Promise<Product[]> {
  return fetchWithFallback(productQuery, products);
}

export async function getPosts(): Promise<Post[]> {
  return fetchWithFallback(postQuery, posts);
}

export async function getHomepageData() {
  const [allCategories, allProducts, allPosts] = await Promise.all([
    getCategories(),
    getProducts(),
    getPosts(),
  ]);

  return {
    settings: storeSettings,
    banners,
    promoCards,
    siteStats,
    testimonials,
    categories: allCategories,
    featuredProducts: allProducts.filter((product) => product.featured).slice(0, 8),
    bestsellers: allProducts.filter((product) => product.bestseller).slice(0, 8),
    newArrivals: allProducts.filter((product) => product.isNew).slice(0, 8),
    flashSaleProducts: allProducts.filter((product) => product.flashSale).slice(0, 6),
    comboProducts: allProducts.filter((product) => product.comboReady).slice(0, 4),
    newsPosts: allPosts.filter((post) => post.type === "news").slice(0, 3),
    blogPosts: allPosts.filter((post) => post.type === "blog").slice(0, 3),
  };
}

export async function getProductBySlug(slug: string) {
  const allProducts = await getProducts();
  return allProducts.find((product) => product.slug === slug);
}

export async function getRelatedProducts(product: Product) {
  const allProducts = await getProducts();
  return allProducts
    .filter(
      (item) => item.slug !== product.slug && item.categorySlug === product.categorySlug,
    )
    .slice(0, 4);
}

export async function getCategoryBySlug(slug: string) {
  const allCategories = await getCategories();
  return allCategories.find((category) => category.slug === slug);
}

export async function getProductsByCategory(slug: string) {
  const allProducts = await getProducts();
  return allProducts.filter((product) => product.categorySlug === slug);
}

export async function getPostBySlug(slug: string) {
  const allPosts = await getPosts();
  return allPosts.find((post) => post.slug === slug);
}

export async function getPostsByType(type: Post["type"]) {
  const allPosts = await getPosts();
  return allPosts.filter((post) => post.type === type);
}

export async function searchCatalog(filters: SearchFilters) {
  const allProducts = await getProducts();
  const allCategories = await getCategories();

  const normalizedQuery = filters.q?.trim().toLowerCase();

  const filtered = allProducts.filter((product) => {
    const matchesQuery = normalizedQuery
      ? [product.name, product.summary, product.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)
      : true;

    const matchesCategory = filters.category
      ? product.categorySlug === filters.category
      : true;

    const matchesBrand = filters.brand ? product.brandSlug === filters.brand : true;

    const matchesPromo = filters.promo
      ? product.badge.toLowerCase().includes(filters.promo.toLowerCase()) ||
        product.tags.some((tag) => tag.toLowerCase().includes(filters.promo!.toLowerCase()))
      : true;

    const matchesTag = filters.tag
      ? product.tags.some((tag) => tag.toLowerCase() === filters.tag?.toLowerCase())
      : true;

    const matchesPrice = (() => {
      if (!filters.price) return true;
      if (filters.price === "duoi-1-trieu") return product.salePrice < 1_000_000;
      if (filters.price === "1-3-trieu") {
        return product.salePrice >= 1_000_000 && product.salePrice < 3_000_000;
      }
      if (filters.price === "3-7-trieu") {
        return product.salePrice >= 3_000_000 && product.salePrice < 7_000_000;
      }
      return product.salePrice >= 7_000_000;
    })();

    return (
      matchesQuery &&
      matchesCategory &&
      matchesBrand &&
      matchesPromo &&
      matchesTag &&
      matchesPrice
    );
  });

  return { products: filtered, categories: allCategories, brands };
}

export async function getDashboardData(): Promise<{
  metrics: DashboardMetric[];
  drafts: number;
  categories: number;
  products: number;
  posts: number;
}> {
  const [allProducts, allPosts, allCategories] = await Promise.all([
    getProducts(),
    getPosts(),
    getCategories(),
  ]);

  return {
    metrics: dashboardMetrics,
    drafts: 6,
    categories: allCategories.length,
    products: allProducts.length,
    posts: allPosts.length,
  };
}

export function getBrandBySlug(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}

export function getAuthorById(id: string) {
  return authors.find((author) => author.id === id);
}

export function getMenuGroups() {
  return [
    {
      title: "Gia dụng",
      slug: "gia-dung",
      items: categories.filter((category) => category.group === "gia-dung"),
    },
    {
      title: "Nhà bếp",
      slug: "nha-bep",
      items: categories.filter((category) => category.group === "nha-bep"),
    },
    {
      title: "Điện lạnh",
      slug: "dien-lanh",
      items: categories.filter((category) => category.group === "dien-lanh"),
    },
    {
      title: "Đồ dùng thông minh",
      slug: "thong-minh",
      items: categories.filter((category) => category.group === "thong-minh"),
    },
  ];
}
