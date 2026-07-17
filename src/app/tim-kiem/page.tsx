import { ProductCard } from "@/components/product-card";
import { buildMetadata } from "@/lib/seo";
import { searchCatalog } from "@/lib/storefront";

type SearchParams = Promise<{
  q?: string;
  category?: string;
  brand?: string;
  promo?: string;
  tag?: string;
  price?: string;
}>;

export const metadata = buildMetadata({
  title: "Tim kiem san pham",
  description: "Tim kiem theo ten, danh muc, thuong hieu, gia va chuong trinh khuyen mai.",
  path: "/tim-kiem",
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const filters = await searchParams;
  const data = await searchCatalog(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
          <h1 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
            Tim kiem san pham
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Ban co the loc theo ten, danh muc, thuong hieu, tag khuyen mai va khoang gia.
          </p>

          <div className="mt-6 space-y-6">
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                Danh muc
              </h2>
              <div className="mt-3 space-y-2">
                {data.categories.map((item) => (
                  <a
                    key={item.id}
                    href={`/tim-kiem?category=${item.slug}`}
                    className="block rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
                Thuong hieu
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.brands.map((brand) => (
                  <a
                    key={brand.id}
                    href={`/tim-kiem?brand=${brand.slug}`}
                    className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700 dark:text-slate-200"
                  >
                    {brand.name}
                  </a>
                ))}
              </div>
            </section>
          </div>
        </aside>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-600">
                Ket qua tim kiem
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
                Tim thay {data.products.length} san pham
              </h2>
            </div>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
