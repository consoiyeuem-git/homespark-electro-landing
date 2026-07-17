import type { MetadataRoute } from "next";
import { getCategories, getPosts, getProducts } from "@/lib/storefront";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories, posts] = await Promise.all([
    getProducts(),
    getCategories(),
    getPosts(),
  ]);

  const baseUrl = "https://homespark-electro-landing.pages.dev";

  return [
    "",
    "/tim-kiem",
    "/gio-hang",
    "/wishlist",
    "/blog",
    "/tin-tuc",
    "/tai-khoan",
    "/admin",
    ...products.map((item) => `/san-pham/${item.slug}`),
    ...categories.map((item) => `/danh-muc/${item.slug}`),
    ...posts.map((item) => `/${item.type === "blog" ? "blog" : "tin-tuc"}/${item.slug}`),
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));
}
