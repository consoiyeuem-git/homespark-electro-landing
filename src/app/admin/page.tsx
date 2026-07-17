import { AdminPage } from "@/components/admin-page";
import { buildMetadata } from "@/lib/seo";
import { getDashboardData } from "@/lib/storefront";

export const metadata = buildMetadata({
  title: "Admin dashboard",
  description: "Tong quan san pham, bai viet, luot xem, flash sale va noi dung tu Sanity CMS.",
  path: "/admin",
});

export default async function DashboardPage() {
  const dashboard = await getDashboardData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <AdminPage {...dashboard} />
    </div>
  );
}
