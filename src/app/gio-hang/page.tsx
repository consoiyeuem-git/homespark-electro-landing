import { CartPageClient } from "@/components/cart-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gio hang va thanh toan",
  description: "Ap voucher, chon COD, VNPay, Momo hoac chuyen khoan cho don hang.",
  path: "/gio-hang",
});

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <CartPageClient />
    </div>
  );
}
