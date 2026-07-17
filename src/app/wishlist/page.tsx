import { WishlistPageClient } from "@/components/wishlist-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Danh sach yeu thich",
  description: "Luu va xem lai cac san pham dien may, gia dung ban quan tam.",
  path: "/wishlist",
});

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <WishlistPageClient />
    </div>
  );
}
