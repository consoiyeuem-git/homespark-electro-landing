"use client";

import Link from "next/link";
import { Heart, MessageCircleMore, PhoneCall, ShieldCheck, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import { formatCurrency, percentOff } from "@/lib/utils";
import type { Product } from "@/types/store";

export function ProductDetails({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished } = useCart();

  return (
    <div className="space-y-5 rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)]">
      <div className="flex flex-wrap gap-2">
        {product.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {tag}
          </span>
        ))}
      </div>

      <div>
        <h1 className="font-heading text-3xl font-extrabold text-slate-950">{product.name}</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">{product.summary}</p>
      </div>

      <div className="rounded-[24px] bg-rose-50 p-5">
        <div className="flex items-center gap-3">
          <p className="font-heading text-4xl font-extrabold text-rose-600">
            {formatCurrency(product.salePrice)}
          </p>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
            -{percentOff(product.originalPrice, product.salePrice)}%
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Giá gốc <span className="line-through">{formatCurrency(product.originalPrice)}</span>
        </p>
      </div>

      <div className="grid gap-3 rounded-[24px] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-2">
        <p>SKU: {product.sku}</p>
        <p>Kho còn: {product.stock} sản phẩm</p>
        <p>Bảo hành: {product.warrantyMonths} tháng</p>
        <p>Đã bán: {product.sold}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-extrabold text-white hover:bg-rose-600"
        >
          <ShoppingCart className="h-4 w-4" />
          Thêm giỏ hàng
        </button>
        <button
          type="button"
          onClick={() => addToCart(product, 1)}
          className="flex min-h-12 items-center justify-center rounded-full bg-rose-600 px-5 py-3 text-sm font-extrabold text-white"
        >
          Mua ngay
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
        >
          <Heart className={`h-4 w-4 ${isWished(product.id) ? "fill-current text-rose-600" : ""}`} />
          Yêu thích
        </button>
        <a
          href="https://zalo.me/0908686868"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
        >
          <MessageCircleMore className="h-4 w-4" />
          Chat Zalo
        </a>
        <a
          href="tel:19006868"
          className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
        >
          <PhoneCall className="h-4 w-4" />
          Gọi hotline
        </a>
      </div>

      <div className="rounded-[24px] border border-emerald-100 bg-emerald-50 p-4">
        <div className="flex items-center gap-2 text-emerald-700">
          <ShieldCheck className="h-5 w-5" />
          <p className="font-semibold">Chính sách bảo hành & vận chuyển</p>
        </div>
        <p className="mt-3 text-sm leading-7 text-emerald-900/80">{product.shippingNote}</p>
      </div>

      <div className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-950">Ưu điểm nổi bật</h2>
        <ul className="space-y-2 text-sm leading-7 text-slate-600">
          {product.highlights.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>

      <Link
        href="/gio-hang"
        className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600"
      >
        Xem giỏ hàng và áp dụng voucher
      </Link>
    </div>
  );
}
