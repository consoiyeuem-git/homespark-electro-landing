"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { useCart } from "@/contexts/cart-context";
import { products } from "@/data/mock-store";

export function WishlistPageClient() {
  const { wishlist } = useCart();
  const items = useMemo(
    () => products.filter((product) => wishlist.includes(product.id)),
    [wishlist],
  );

  if (items.length === 0) {
    return (
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 text-center shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <h1 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
          Danh sach yeu thich dang trong
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          Luu nhung san pham ban quan tam de so sanh nhanh va quay lai mua sau.
        </p>
        <Link
          href="/tim-kiem"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white"
        >
          Kham pha san pham
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
          San pham yeu thich
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Ban da luu {items.length} san pham de xem lai sau.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
