"use client";

import Link from "next/link";
import { blogPosts } from "@/lib/blogPosts";

export default function RelatedPosts({ currentSlug, tag }: { currentSlug: string; tag: string }) {
  const sameTag = blogPosts.filter((p) => p.slug !== currentSlug && p.tag === tag);
  const others = blogPosts.filter((p) => p.slug !== currentSlug && p.tag !== tag);
  const posts = [...sameTag, ...others].slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <div className="pt-10 border-t border-black/8">
      <div className="mb-6">
        <span className="mb-2 inline-block rounded-full border border-black/10 bg-black/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black/50">
          Keep Reading
        </span>
        <h2 className="text-2xl font-black tracking-tight text-black sm:text-3xl">
          Related Articles
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/${post.slug}`}
            className="group rounded-2xl border border-black/8 bg-black/[0.02] p-5 transition-colors hover:border-black/20 hover:bg-black/[0.04]"
          >
            <span className="inline-block rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
              {post.tag}
            </span>
            <h3 className="mt-3 text-sm font-bold leading-snug text-black transition-colors group-hover:text-[var(--accent)] sm:text-base line-clamp-3">
              {post.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-black/50 line-clamp-2">{post.excerpt}</p>
            <p className="mt-3 text-xs font-bold text-black/35">{post.readTime}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
