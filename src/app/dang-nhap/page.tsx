import { LoginForm } from "@/components/login-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Dang nhap",
  description: "Dang nhap vao tai khoan de quan ly gio hang, wishlist va dashboard.",
  path: "/dang-nhap",
});

export default function SignInPage() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-5xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-600">
          NextAuth Credentials
        </p>
        <h1 className="mt-3 font-heading text-5xl font-extrabold text-slate-950 dark:text-white">
          Dang nhap de quan ly website va khach hang.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
          Demo san co 2 tai khoan: admin va sales. Sau khi ket noi Sanity that, co the mo rong
          them phan quyen bieu mau, dashboard va quy trinh business thuc te.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
