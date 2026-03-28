import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { siteMetadata } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const blogEntries = posts.map((post) => ({
    url: `${siteMetadata.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [
    {
      url: siteMetadata.url,
      lastModified: new Date(),
    },
    ...blogEntries,
  ];
}
