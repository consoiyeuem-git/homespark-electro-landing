"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgePercent,
  Clock3,
  Flame,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Star,
  TicketPercent,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import type {
  Banner,
  Post,
  Product,
  ProductCategory,
  PromoCard,
  SiteStat,
  Testimonial,
} from "@/types/store";

function Shelf({
  title,
  description,
  href,
  products,
}: {
  title: string;
  description: string;
  href: string;
  products: Product[];
}) {
  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-extrabold text-slate-950">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600"
        >
          Xem tất cả
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export function HomeSections({
  banners,
  promoCards,
  siteStats,
  categories,
  featuredProducts,
  bestsellers,
  newArrivals,
  flashSaleProducts,
  comboProducts,
  newsPosts,
  blogPosts,
  testimonials,
}: {
  banners: Banner[];
  promoCards: PromoCard[];
  siteStats: SiteStat[];
  categories: ProductCategory[];
  featuredProducts: Product[];
  bestsellers: Product[];
  newArrivals: Product[];
  flashSaleProducts: Product[];
  comboProducts: Product[];
  newsPosts: Post[];
  blogPosts: Post[];
  testimonials: Testimonial[];
}) {
  const [activeBanner, setActiveBanner] = useState(0);
  const currentBanner = banners[activeBanner] ?? banners[0];

  return (
    <div className="space-y-10 pb-16">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#9f1239,#ef4444,#fb923c)] text-white shadow-[0_30px_100px_rgba(239,68,68,0.24)]">
          <div className="grid gap-6 p-6 lg:grid-cols-[1fr_0.82fr] lg:p-8">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold">
                {currentBanner.eyebrow}
              </span>
              <div>
                <h1 className="font-heading text-balance text-4xl font-extrabold leading-tight sm:text-5xl">
                  {currentBanner.title}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-rose-50/90">
                  {currentBanner.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={currentBanner.ctaHref}
                  className="inline-flex min-h-12 items-center rounded-full bg-white px-5 py-3 text-sm font-extrabold text-rose-700"
                >
                  {currentBanner.ctaLabel}
                </Link>
                <Link
                  href="/tim-kiem?tag=flash-sale"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold"
                >
                  Xem Flash Sale
                </Link>
              </div>
              <div className="flex gap-2 pt-2">
                {banners.map((banner, index) => (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => setActiveBanner(index)}
                    className={`h-3 rounded-full transition-all ${
                      index === activeBanner ? "w-10 bg-white" : "w-3 bg-white/40"
                    }`}
                    aria-label={`Xem banner ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-[28px] bg-white/14 p-3">
              <Image
                src={currentBanner.image}
                alt={currentBanner.title}
                width={720}
                height={560}
                className="h-full w-full rounded-[22px] object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {promoCards.map((card, index) => (
            <Link
              key={card.id}
              href={card.href}
              className={`rounded-[28px] p-5 shadow-[0_22px_70px_rgba(15,23,42,0.08)] ${
                index === 0
                  ? "bg-slate-950 text-white"
                  : index === 1
                    ? "bg-amber-50 text-slate-950"
                    : "bg-white text-slate-950"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white">
                  {card.badge}
                </span>
                {index === 0 ? (
                  <Flame className="h-5 w-5 text-amber-300" />
                ) : index === 1 ? (
                  <TicketPercent className="h-5 w-5 text-amber-500" />
                ) : (
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                )}
              </div>
              <h3 className="mt-4 font-heading text-2xl font-extrabold">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 opacity-80">{card.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_22px_70px_rgba(15,23,42,0.08)] md:grid-cols-4">
        {siteStats.map((stat) => (
          <div key={stat.label} className="rounded-[22px] bg-slate-50 p-4">
            <p className="font-heading text-3xl font-extrabold text-slate-950">{stat.value}</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">{stat.label}</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">{stat.detail}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="rounded-[32px] bg-slate-950 p-6 text-white shadow-[0_30px_100px_rgba(15,23,42,0.16)]">
          <div className="flex items-center gap-3 text-amber-300">
            <Clock3 className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">
              Flash Sale hôm nay
            </span>
          </div>
          <h2 className="mt-4 font-heading text-3xl font-extrabold">
            Deal nóng cập nhật mỗi 2 giờ với giá tốt cho gian bếp hiện đại.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Ưu đãi mạnh cho nồi cơm điện, bình siêu tốc, máy lọc không khí và thiết bị điện
            gia đình đang bán chạy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["02", "14", "28"].map((item, index) => (
              <div key={item} className="rounded-[20px] bg-white/10 px-4 py-3">
                <p className="font-heading text-3xl font-extrabold text-white">{item}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                  {index === 0 ? "Giờ" : index === 1 ? "Phút" : "Giây"}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/tim-kiem?promo=flash-sale"
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-rose-600 px-5 py-3 text-sm font-extrabold text-white"
          >
            Săn deal ngay
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-slate-950">
              Mega menu danh mục
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Danh mục được nhóm như một siêu thị điện máy hiện đại để khách tìm nhanh theo
              nhu cầu.
            </p>
          </div>
          <Link
            href="/tim-kiem"
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-600"
          >
            Mở toàn bộ danh mục
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.slice(0, 8).map((category) => (
            <Link
              key={category.id}
              href={`/danh-muc/${category.slug}`}
              className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(15,23,42,0.06)]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-600">
                {category.highlight}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-extrabold text-slate-950">
                {category.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <Shelf
        title="Sản phẩm nổi bật"
        description="Những mẫu điện máy và gia dụng được đội ngũ Thủy Đạm ưu tiên trưng bày vì có trải nghiệm dùng tốt và hậu mãi rõ."
        href="/tim-kiem?tag=noi-bat"
        products={featuredProducts}
      />

      <Shelf
        title="Sản phẩm bán chạy"
        description="Các sản phẩm có lượng mua lặp lại cao, phù hợp cho gia đình trẻ, căn hộ mới và nhu cầu nâng cấp từng khu vực."
        href="/tim-kiem?tag=ban-chay"
        products={bestsellers}
      />

      <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Shelf
          title="Hàng mới về"
          description="Hàng mới được cập nhật liên tục từ Sanity CMS, sẵn để đội ngũ kinh doanh bật/tắt publish hoặc draft."
          href="/tim-kiem?tag=hang-moi"
          products={newArrivals}
        />

        <section className="space-y-5">
          <div className="flex items-center gap-2 text-amber-600">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em]">
              Combo tiết kiệm
            </span>
          </div>
          <div className="grid gap-5">
            {comboProducts.map((product) => (
              <div
                key={product.id}
                className="grid gap-4 rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)] sm:grid-cols-[220px_1fr]"
              >
                <Image
                  src={product.images[0]?.src ?? "/assets/products/fallback-card.svg"}
                  alt={product.images[0]?.alt ?? product.name}
                  width={480}
                  height={360}
                  className="aspect-[4/3] w-full rounded-[24px] object-cover"
                />
                <div className="space-y-3">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                    {product.badge}
                  </span>
                  <h3 className="font-heading text-2xl font-extrabold text-slate-950">
                    {product.name}
                  </h3>
                  <p className="text-sm leading-7 text-slate-600">{product.summary}</p>
                  <Link
                    href={`/san-pham/${product.slug}`}
                    className="inline-flex min-h-12 items-center rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white"
                  >
                    Xem combo
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      <section className="grid gap-5 rounded-[32px] bg-[linear-gradient(135deg,#fff1f2,#fff7ed)] p-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-rose-600 shadow-sm">
            <BadgePercent className="h-4 w-4" />
            Khuyến mãi HOT
          </div>
          <h2 className="font-heading text-3xl font-extrabold text-slate-950">
            Voucher, trả góp, quà tặng lắp đặt và combo gia dụng đều được điều khiển từ CMS.
          </h2>
          <p className="text-sm leading-7 text-slate-600">
            Admin có thể tạo hoặc tắt flash sale, combo, banner, voucher và block khuyến mãi
            ngay trong Sanity mà không cần sửa code.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {promoCards.map((card) => (
            <div key={card.id} className="rounded-[24px] bg-white p-5 shadow-sm">
              <h3 className="font-heading text-xl font-bold text-slate-950">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
              <p className="mt-4 text-sm font-semibold text-rose-600">{card.badge}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-slate-950">
            <Newspaper className="h-5 w-5 text-rose-600" />
            <h2 className="font-heading text-3xl font-extrabold">Tin tức mới</h2>
          </div>
          <div className="grid gap-5">
            {newsPosts.map((post) => (
              <Link
                key={post.id}
                href={`/tin-tuc/${post.slug}`}
                className="grid gap-4 rounded-[28px] border border-slate-200 bg-white p-4 shadow-[0_16px_50px_rgba(15,23,42,0.06)] sm:grid-cols-[180px_1fr]"
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  width={360}
                  height={260}
                  className="aspect-[4/3] w-full rounded-[20px] object-cover"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {post.category}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-slate-950">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center gap-2 text-slate-950">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <h2 className="font-heading text-3xl font-extrabold">Blog & review</h2>
          </div>
          <div className="grid gap-5">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_rgba(15,23,42,0.06)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-600">
                  {post.category}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-slate-950">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-2 text-slate-950">
          <Star className="h-5 w-5 text-amber-500" />
          <h2 className="font-heading text-3xl font-extrabold">Đánh giá khách hàng</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_16px_50px_rgba(15,23,42,0.06)]"
            >
              <div className="flex gap-1 text-amber-500">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={`${item.id}-${index}`} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-5">
                <p className="font-heading text-lg font-bold text-slate-950">{item.customer}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
