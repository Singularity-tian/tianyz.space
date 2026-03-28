import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Tianyi Zhang",
  description:
    "I build, operate, and monitor AI agents.",
  openGraph: {
    title: "Tianyi Zhang",
    description: "I build, operate, and monitor AI agents.",
    url: "https://tianyz.space",
    type: "website",
  },
  twitter: {
    card: "summary",
    creator: "@tianyi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
