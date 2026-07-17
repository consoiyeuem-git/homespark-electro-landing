import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/product-details";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { RichText } from "@/components/rich-text";
import { buildMetadata } from "@/lib/seo";
import { getProductBySlug, getRelatedProducts } from "@/lib/storefront";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) return buildMetadata({ title: "San pham khong ton tai" });

  return buildMetadata({
    title: product.name,
    description: product.summary,
    path: `/san-pham/${product.slug}`,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const related = await getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <ProductGallery
          images={product.images}
          videoPoster={product.videoPoster}
          videoTitle={product.videoTitle}
        />
        <ProductDetails product={product} />
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
          <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
            Mo ta san pham
          </h2>
          <div className="mt-5">
            <RichText paragraphs={product.description} />
          </div>
          <h3 className="mt-8 font-heading text-xl font-bold text-slate-950 dark:text-white">
            Huong dan su dung
          </h3>
          <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {product.usageGuide.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
            <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
              Thong so ky thuat
            </h2>
            <div className="mt-5 space-y-3">
              {product.specs.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm dark:bg-slate-800"
                >
                  <span className="text-slate-500 dark:text-slate-300">{item.label}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
            <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
              Danh gia khach hang
            </h2>
            <div className="mt-5 space-y-4">
              {product.reviews.map((review) => (
                <article key={`${review.author}-${review.createdAt}`} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{review.author}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-300">{review.location}</p>
                    </div>
                    <p className="text-sm font-bold text-amber-600">{review.rating}/5</p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {review.content}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
          San pham lien quan
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
