"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Heart,
  LogIn,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/contexts/cart-context";
import { getMenuGroups } from "@/lib/storefront";
import { cn } from "@/lib/utils";

const primaryLinks = [
  { label: "Gia dụng", href: "/tim-kiem?category=do-gia-dung" },
  { label: "Nhà bếp", href: "/tim-kiem?category=nha-bep" },
  { label: "Điện lạnh", href: "/tim-kiem?category=dien-lanh" },
  { label: "Đồ dùng thông minh", href: "/tim-kiem?category=thong-minh" },
  { label: "Khuyến mãi", href: "/tim-kiem?promo=khuyen-mai" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Blog", href: "/blog" },
];

export function Header({
  brandName,
  hotline,
}: {
  brandName: string;
  hotline: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { setTheme, theme } = useTheme();
  const { data: session } = useSession();
  const { cartCount, wishlist } = useCart();
  const menuGroups = getMenuGroups();

  const submitSearch = () => {
    if (!query.trim()) {
      router.push("/tim-kiem");
      return;
    }

    router.push(`/tim-kiem?q=${encodeURIComponent(query.trim())}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="border-b border-slate-100 bg-slate-950 text-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p>Miễn phí giao nhanh nội thành cho đơn từ 799.000đ</p>
          <div className="flex items-center gap-4">
            <Link href="/tin-tuc/huong-dan-lap-dat-an-toan">Lắp đặt tận nơi</Link>
            <button
              className="font-semibold"
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? "Chế độ sáng" : "Dark mode"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 lg:hidden"
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Mở menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#b91c1c,#f97316)] font-heading text-lg font-extrabold text-white">
                TĐ
              </div>
              <div className="hidden sm:block">
                <p className="font-heading text-xl font-extrabold text-slate-950">{brandName}</p>
                <p className="text-sm text-slate-500">Siêu thị điện máy & gia dụng hiện đại</p>
              </div>
            </div>
          </Link>

          <div className="hidden flex-1 items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3 lg:flex">
            <Search className="h-5 w-5 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  submitSearch();
                }
              }}
              placeholder="Tìm nồi cơm điện, máy xay, máy lọc không khí..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
            <button
              className="rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white"
              type="button"
              onClick={submitSearch}
            >
              Tìm kiếm
            </button>
          </div>

          <div className="ml-auto hidden items-center gap-4 lg:flex">
            <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3">
              <Phone className="h-4 w-4 text-rose-600" />
              <div>
                <p className="text-xs text-slate-500">Hotline</p>
                <p className="text-sm font-extrabold text-slate-950">{hotline}</p>
              </div>
            </div>
            <Link href="/wishlist" className="relative rounded-full border border-slate-200 p-3">
              <Heart className="h-5 w-5 text-slate-700" />
              {wishlist.length > 0 ? (
                <span className="absolute -right-1 -top-1 rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              ) : null}
            </Link>
            <Link href="/gio-hang" className="relative rounded-full border border-slate-200 p-3">
              <ShoppingCart className="h-5 w-5 text-slate-700" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            {session?.user ? (
              <button
                className="rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                {session.user.name}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/dang-nhap"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                >
                  <LogIn className="h-4 w-4" />
                  Đăng nhập
                </Link>
                <Link
                  href="/dang-ky"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
                >
                  <UserRound className="h-4 w-4" />
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
          <div className="group relative hidden lg:block">
            <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white">
              Danh mục sản phẩm
            </button>
            <div className="invisible absolute left-0 top-full z-30 mt-3 grid w-[780px] grid-cols-4 gap-4 rounded-[28px] border border-slate-200 bg-white p-5 opacity-0 shadow-[0_26px_80px_rgba(15,23,42,0.14)] transition group-hover:visible group-hover:opacity-100">
              {menuGroups.map((group) => (
                <div key={group.slug}>
                  <p className="font-heading text-lg font-bold text-slate-950">{group.title}</p>
                  <div className="mt-3 space-y-3">
                    {group.items.map((item) => (
                      <Link
                        key={item.id}
                        href={`/danh-muc/${item.slug}`}
                        className="block text-sm text-slate-600 hover:text-rose-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {primaryLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="whitespace-nowrap rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-rose-200 hover:text-rose-600"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-slate-950/40 transition lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-white p-5 transition",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <p className="font-heading text-xl font-extrabold text-slate-950">{brandName}</p>
            <button
              className="rounded-full border border-slate-200 p-2"
              type="button"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm kiếm sản phẩm"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button className="text-sm font-bold text-rose-600" type="button" onClick={submitSearch}>
              Tìm
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {primaryLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-2xl border border-slate-200 px-4 py-4 text-sm font-semibold text-slate-700"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
