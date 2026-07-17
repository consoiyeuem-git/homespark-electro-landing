"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export function AccountPageClient() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="rounded-[32px] bg-white p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)]">
        Dang tai tai khoan...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <h1 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
          Tai khoan khach hang
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Dang nhap de xem thong tin tai khoan, lich su don hang va dashboard phan quyen.
        </p>
        <Link
          href="/dang-nhap"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white"
        >
          Dang nhap ngay
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <h1 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
          Xin chao, {session.user.name}
        </h1>
        <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <p>Email: {session.user.email}</p>
          <p>Vai tro: {"role" in session.user ? String(session.user.role) : "customer"}</p>
          <p>Trang thai: Da dang nhap bang NextAuth Credentials</p>
        </div>
      </section>
      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
          Hanh dong nhanh
        </h2>
        <div className="mt-5 grid gap-3">
          <Link href="/gio-hang" className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
            Xem gio hang
          </Link>
          <Link href="/wishlist" className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
            Xem wishlist
          </Link>
          <Link href="/admin" className="rounded-2xl bg-slate-50 px-4 py-4 text-sm font-semibold dark:bg-slate-800">
            Mo dashboard admin
          </Link>
        </div>
      </section>
    </div>
  );
}
