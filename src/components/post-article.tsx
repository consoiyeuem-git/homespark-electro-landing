import Image from "next/image";
import { RichText } from "@/components/rich-text";
import { getAuthorById } from "@/lib/storefront";
import type { Post } from "@/types/store";

export function PostArticle({ post }: { post: Post }) {
  const author = getAuthorById(post.authorId);

  return (
    <article className="mx-auto max-w-4xl">
      <Image
        src={post.coverImage}
        alt={post.title}
        width={1200}
        height={720}
        className="aspect-[16/8] w-full rounded-[32px] object-cover shadow-[0_24px_80px_rgba(15,23,42,0.08)]"
      />
      <div className="mt-8 rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_20px_70px_rgba(15,23,42,0.08)] dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-600">
          {post.category}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
          {post.title}
        </h1>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-300">
          <span>{post.publishedAt}</span>
          <span>{post.readMinutes} phut doc</span>
          {author ? <span>{author.name}</span> : null}
        </div>
        <div className="mt-6">
          <RichText paragraphs={post.body} />
        </div>
      </div>
    </article>
  );
}
