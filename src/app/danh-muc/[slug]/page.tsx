import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { buildMetadata } from "@/lib/seo";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/storefront";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return buildMetadata({ title: "Danh muc khong ton tai" });

  return buildMetadata({
    title: category.name,
    description: category.description,
    path: `/danh-muc/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const products = await getProductsByCategory(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[36px] bg-[linear-gradient(135deg,#fff1f2,#ffffff,#fff7ed)] p-8 shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-600">
          Danh muc san pham
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
          {category.name}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
          {category.description}
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
