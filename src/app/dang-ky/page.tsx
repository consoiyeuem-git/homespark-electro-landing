import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dang ky tai khoan",
  description: "Trang demo dang ky tai khoan cho khach hang va doi ngu tu van.",
  path: "/dang-ky",
});

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[36px] border border-slate-200 bg-white p-8 text-center shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <h1 className="font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
          Dang ky tai khoan
        </h1>
        <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
          Ban dang o phien ban scaffold cho kinh doanh thuc te. Luong dang ky khach hang se duoc
          noi tiep voi NextAuth + provider mong muon sau khi chot yeu cau van hanh.
        </p>
        <Link
          href="/dang-nhap"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white"
        >
          Chuyen sang dang nhap demo
        </Link>
      </div>
    </div>
  );
}
