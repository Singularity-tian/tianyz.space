import Link from "next/link";
import { formatDateShort } from "@/lib/posts";
import type { Post } from "@/lib/posts";

export default function WritingRow({
  post,
  featured,
}: {
  post: Post;
  featured?: boolean;
}) {
  return (
    <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[60px_1fr] sm:grid-cols-[80px_1fr] gap-3 sm:gap-5 py-4">
      <span className="font-mono text-xs text-text-ghost pt-0.5">
        {formatDateShort(post.date)}
      </span>
      <div>
        <span
          className={`font-serif text-text leading-[1.4] group-hover:underline decoration-text-ghost underline-offset-3 ${
            featured ? "text-base" : "text-sm"
          }`}
        >
          {post.title}
        </span>
        {featured && post.preview && (
          <p className="mt-1.5 font-mono text-[11px] text-text-faint leading-[1.7]">
            {post.preview}
          </p>
        )}
      </div>
    </Link>
  );
}
