import { notFound } from "next/navigation";
import { PostArticle } from "@/components/post-article";
import { buildMetadata } from "@/lib/seo";
import { getPostBySlug } from "@/lib/storefront";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return buildMetadata({ title: "Bai viet khong ton tai" });

  return buildMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || post.type !== "blog") notFound();

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <PostArticle post={post} />
    </div>
  );
}
