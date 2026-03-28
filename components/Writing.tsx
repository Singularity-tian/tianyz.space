import { getAllPosts } from "@/lib/posts";
import WritingRow from "./WritingRow";
import SectionHeader from "./SectionHeader";

export default function Writing() {
  const posts = getAllPosts();

  if (posts.length === 0) return null;

  const featured = posts.slice(0, 2);
  const rest = posts.slice(2);

  return (
    <section id="writing" className="max-w-3xl mx-auto px-6 py-10">
      <SectionHeader label="Writing" />
      <div className="divide-y divide-border">
        {featured.map((post) => (
          <WritingRow key={post.slug} post={post} featured />
        ))}
        {rest.map((post) => (
          <WritingRow key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
