import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700">
        Khong tim thay noi dung
      </span>
      <h1 className="mt-5 font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
        Trang ban tim khong ton tai hoac da duoc cap nhat.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300">
        Ban co the quay lai trang chu, mo danh muc san pham, hoac tim kiem mon do dien gia
        dung phu hop ngay bay gio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
          Ve trang chu
        </Link>
        <Link
          href="/tim-kiem"
          className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 dark:text-slate-100"
        >
          Tim san pham
        </Link>
      </div>
    </div>
  );
}
