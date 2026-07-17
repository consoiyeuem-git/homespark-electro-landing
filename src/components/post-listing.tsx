import Image from "next/image";
import Link from "next/link";
import { getAuthorById } from "@/lib/storefront";
import type { Post } from "@/types/store";

export function PostListing({
  title,
  description,
  posts,
  hrefBase,
}: {
  title: string;
  description: string;
  posts: Post[];
  hrefBase: string;
}) {
  return (
    <div>
      <div className="max-w-3xl">
        <h1 className="font-heading text-4xl font-extrabold text-slate-950 dark:text-white">
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>

      <div className="mt-8 grid gap-6">
        {posts.map((post) => {
          const author = getAuthorById(post.authorId);

          return (
            <Link
              key={post.id}
              href={`${hrefBase}/${post.slug}`}
              className="grid gap-5 rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_20px_70px_rgba(15,23,42,0.08)] sm:grid-cols-[260px_1fr] dark:bg-slate-900"
            >
              <Image
                src={post.coverImage}
                alt={post.title}
                width={520}
                height={360}
                className="aspect-[4/3] w-full rounded-[24px] object-cover"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-600">
                  {post.category}
                </p>
                <h2 className="mt-3 font-heading text-2xl font-bold text-slate-950 dark:text-white">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-300">
                  <span>{post.publishedAt}</span>
                  <span>{post.readMinutes} phut doc</span>
                  {author ? <span>{author.name}</span> : null}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
