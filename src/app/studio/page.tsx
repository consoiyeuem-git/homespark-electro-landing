import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sanity Studio",
  description: "Huong dan khoi dong Sanity Studio rieng de quan tri san pham, banner, blog va flash sale.",
  path: "/studio",
});

export default function StudioPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-600">
          Sanity CMS da scaffold xong
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
          Studio quan tri da san sang cho buoc ket noi that.
        </h1>
        <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          <p>1. Dien bien moi truong trong file .env.local theo mau .env.example.</p>
          <p>2. Chay lenh <code>npm run studio</code> de mo Sanity Studio rieng.</p>
          <p>3. Cau hinh projectId, dataset va token de CRUD san pham, banner, blog, flash sale.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/admin" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
            Ve dashboard
          </Link>
          <Link href="/tai-khoan" className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 dark:text-slate-100">
            Mo tai khoan
          </Link>
        </div>
      </div>
    </div>
  );
}
