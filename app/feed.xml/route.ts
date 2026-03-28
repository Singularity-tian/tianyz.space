import { getAllPosts, formatDate } from "@/lib/posts";
import { siteMetadata } from "@/lib/constants";

export async function GET() {
  const posts = getAllPosts();

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${siteMetadata.url}/blog/${post.slug}</link>
      <guid>${siteMetadata.url}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description><![CDATA[${post.preview}]]></description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteMetadata.name}</title>
    <link>${siteMetadata.url}</link>
    <description>${siteMetadata.description}</description>
    <language>en</language>
    <atom:link href="${siteMetadata.url}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
