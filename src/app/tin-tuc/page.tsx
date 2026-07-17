import { PostListing } from "@/components/post-listing";
import { buildMetadata } from "@/lib/seo";
import { getPostsByType } from "@/lib/storefront";

export const metadata = buildMetadata({
  title: "Tin tuc khuyen mai",
  description: "Cap nhat flash sale, combo, tin dich vu va chuong trinh khuyen mai moi.",
  path: "/tin-tuc",
});

export default async function NewsPage() {
  const posts = await getPostsByType("news");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PostListing
        title="Tin tuc va khuyen mai"
        description="Tat ca chuong trinh flash sale, combo tiet kiem, banner va thong tin dich vu duoc cap nhat tu Sanity CMS."
        posts={posts}
        hrefBase="/tin-tuc"
      />
    </div>
  );
}
