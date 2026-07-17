import { AccountPageClient } from "@/components/account-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Tai khoan khach hang",
  description: "Quan ly tai khoan, truy cap nhanh gio hang, wishlist va dashboard.",
  path: "/tai-khoan",
});

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AccountPageClient />
    </div>
  );
}
