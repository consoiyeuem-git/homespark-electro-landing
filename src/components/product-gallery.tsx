"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/types/store";

export function ProductGallery({
  images,
  videoPoster,
  videoTitle,
}: {
  images: ProductImage[];
  videoPoster: string;
  videoTitle: string;
}) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-5">
        <div className="group overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#fff7f2,#f8fafc)] p-4">
          <Image
            src={images[activeImage]?.src ?? "/assets/products/fallback-card.svg"}
            alt={images[activeImage]?.alt ?? "Ảnh sản phẩm"}
            width={960}
            height={720}
            className="aspect-[4/3] w-full rounded-[20px] object-cover transition duration-300 group-hover:scale-[1.08]"
          />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActiveImage(index)}
            className={`overflow-hidden rounded-[20px] border bg-white p-2 ${
              index === activeImage ? "border-rose-500" : "border-slate-200"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={240}
              height={180}
              className="aspect-[4/3] w-full rounded-[14px] object-cover"
            />
          </button>
        ))}
        <div className="rounded-[20px] border border-slate-200 bg-white p-2">
          <Image
            src={videoPoster}
            alt={videoTitle}
            width={240}
            height={180}
            className="aspect-[4/3] w-full rounded-[14px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}
