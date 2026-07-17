"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/contexts/cart-context";
import { formatCurrency } from "@/lib/utils";

const paymentMethods = ["COD", "VNPay", "Momo", "Chuyen khoan"];

export function CartPageClient() {
  const { cartItems, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [voucher, setVoucher] = useState("");
  const discount = voucher.trim().toUpperCase() === "THUYDAM500" ? 500000 : 0;
  const total = Math.max(subtotal - discount, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-white">
              Gio hang
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Quan ly san pham, ap voucher va chon cach thanh toan.
            </p>
          </div>
          {cartItems.length > 0 ? (
            <button
              type="button"
              onClick={clearCart}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-100"
            >
              Xoa tat ca
            </button>
          ) : null}
        </div>

        <div className="mt-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="rounded-[24px] bg-slate-50 p-8 text-center dark:bg-slate-800">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                Gio hang dang trong.
              </p>
              <Link
                href="/tim-kiem"
                className="mt-4 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white"
              >
                Tiep tuc mua sam
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <article
                key={item.productId}
                className="grid gap-4 rounded-[24px] border border-slate-200 p-4 sm:grid-cols-[120px_1fr_auto] dark:border-slate-700"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={240}
                  height={180}
                  className="aspect-[4/3] w-full rounded-[18px] object-cover"
                />
                <div>
                  <h2 className="font-heading text-xl font-bold text-slate-950 dark:text-white">
                    {item.name}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-rose-600">
                    {formatCurrency(item.price)}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="h-10 w-10 rounded-full border border-slate-200 text-lg"
                    >
                      -
                    </button>
                    <span className="min-w-8 text-center text-sm font-bold text-slate-900 dark:text-white">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="h-10 w-10 rounded-full border border-slate-200 text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <p className="font-heading text-xl font-extrabold text-slate-950 dark:text-white">
                    {formatCurrency(item.price * item.quantity)}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="text-sm font-semibold text-rose-600"
                  >
                    Xoa
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <aside className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <h2 className="font-heading text-2xl font-extrabold text-slate-950 dark:text-white">
          Thanh toan
        </h2>
        <div className="mt-5 space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Voucher
            </label>
            <div className="mt-2 flex gap-2">
              <input
                value={voucher}
                onChange={(event) => setVoucher(event.target.value)}
                placeholder="Nhap ma giam gia"
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none dark:bg-slate-800"
              />
              <button
                type="button"
                className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white"
              >
                Ap dung
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-[24px] bg-slate-50 p-4 text-sm dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <span>Tam tinh</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Giam gia</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 font-bold dark:border-slate-700">
              <span>Tong thanh toan</span>
              <span className="text-rose-600">{formatCurrency(total)}</span>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Phuong thuc thanh toan
            </p>
            <div className="mt-3 grid gap-2">
              {paymentMethods.map((method) => (
                <label
                  key={method}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-700"
                >
                  <input type="radio" name="payment" defaultChecked={method === "COD"} />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-full bg-rose-600 px-5 py-4 text-sm font-extrabold text-white"
          >
            Dat hang ngay
          </button>
        </div>
      </aside>
    </div>
  );
}
