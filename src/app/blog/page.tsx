import { PostListing } from "@/components/post-listing";
import { buildMetadata } from "@/lib/seo";
import { getPostsByType } from "@/lib/storefront";

export const metadata = buildMetadata({
  title: "Blog va review",
  description: "Noi dung review, huong dan su dung va meo chon mua do dien gia dung.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPostsByType("blog");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PostListing
        title="Blog va review san pham"
        description="Chu de duoc viet cho nguoi mua Non-Tech: de doc, de so sanh, de chon mua dung nhu cau."
        posts={posts}
        hrefBase="/blog"
      />
    </div>
  );
}
