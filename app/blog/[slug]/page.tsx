import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/posts";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Tianyi Zhang`,
    description: post.preview,
    openGraph: {
      title: post.title,
      description: post.preview,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 py-12">
      <div className="max-w-[640px]">
        <Link
          href="/"
          className="font-mono text-xs text-text-faint hover:text-text transition-colors"
        >
          &larr; back to home
        </Link>

        <h1 className="mt-8 font-serif text-[28px] leading-[1.35] font-normal text-text">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-text-faint">
          <span>{formatDate(post.date)}</span>
          <span className="text-text-ghost">&middot;</span>
          {post.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
          <span className="text-text-ghost">&middot;</span>
          <span>{post.readingTime}</span>
        </div>

        <hr className="mt-8 mb-10 border-t-[0.5px] border-border" />

        <div className="prose">
          <MDXRemote source={post.content} />
        </div>
      </div>
    </article>
  );
}
