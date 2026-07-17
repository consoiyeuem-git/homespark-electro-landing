import Link from "next/link";
import type { DashboardMetric } from "@/types/store";

export function AdminPage({
  metrics,
  drafts,
  categories,
  products,
  posts,
}: {
  metrics: DashboardMetric[];
  drafts: number;
  categories: number;
  products: number;
  posts: number;
}) {
  return (
    <div className="space-y-8">
      <div className="rounded-[36px] bg-[linear-gradient(135deg,#101828,#c61f25,#f97316)] p-8 text-white shadow-[0_26px_90px_rgba(15,23,42,0.16)]">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
          Admin dashboard
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold">
          Tong quan van hanh website va Sanity CMS
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/85">
          Khu vuc nay mo phong dashboard cho doi van hanh: theo doi san pham, don hang, luot xem,
          tin tuc, flash sale, banner, draft va backup.
        </p>
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
              {metric.label}
            </p>
            <p className="mt-3 font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
              {metric.value}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {metric.trend}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
          <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
            Tinh trang noi dung
          </h2>
          <div className="mt-5 grid gap-3 text-sm text-slate-700 dark:text-slate-200">
            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
              <span>Danh muc</span>
              <span>{categories}</span>
            </div>
            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
              <span>San pham</span>
              <span>{products}</span>
            </div>
            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
              <span>Bai viet</span>
              <span>{posts}</span>
            </div>
            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-800">
              <span>Draft cho duyet</span>
              <span>{drafts}</span>
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
          <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
            Hanh dong nhanh
          </h2>
          <div className="mt-5 grid gap-3">
            <Link href="/studio" className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
              Mo Sanity Studio
            </Link>
            <Link href="/tim-kiem?promo=flash-sale" className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
              Kiem tra Flash Sale
            </Link>
            <Link href="/blog" className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
              Quan ly Blog va SEO
            </Link>
            <div className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
              Backup du lieu: dung sanity dataset export khi da cau hinh project that
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
