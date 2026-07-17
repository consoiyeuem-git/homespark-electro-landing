"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { cn, formatCurrency, percentOff } from "@/lib/utils";
import type { Product } from "@/types/store";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished } = useCart();
  const wished = isWished(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_22px_70px_rgba(15,23,42,0.08)]">
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#fff7f2,#f8fafc)] p-5">
        <div className="absolute left-4 top-4 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
          {product.badge}
        </div>
        <button
          className={cn(
            "absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/90 text-slate-500 shadow-sm",
            wished && "border-rose-100 text-rose-600",
          )}
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Lưu sản phẩm yêu thích"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-current")} />
        </button>
        <Link href={`/san-pham/${product.slug}`} className="block">
          <Image
            src={product.images[0]?.src ?? "/assets/products/fallback-card.svg"}
            alt={product.images[0]?.alt ?? product.name}
            width={560}
            height={420}
            className="mx-auto aspect-[4/3] w-full rounded-[22px] object-cover transition duration-300 group-hover:scale-[1.04]"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 py-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-700">
            {product.tags[0]}
          </span>
          <span>Còn {product.stock} sản phẩm</span>
        </div>
        <Link href={`/san-pham/${product.slug}`} className="min-h-14 font-heading text-lg font-bold text-slate-950">
          {product.name}
        </Link>
        <p className="line-clamp-2 text-sm leading-6 text-slate-600">{product.summary}</p>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span>{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount} đánh giá)</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3">
          <div>
            <p className="font-heading text-2xl font-extrabold text-rose-600">
              {formatCurrency(product.salePrice)}
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="line-through">{formatCurrency(product.originalPrice)}</span>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-700">
                -{percentOff(product.originalPrice, product.salePrice)}%
              </span>
            </div>
          </div>

          <button
            className="flex min-h-12 items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-rose-600"
            type="button"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart className="h-4 w-4" />
            Thêm
          </button>
        </div>
      </div>
    </article>
  );
}
