"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/constants";

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("/#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px" }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-sm border-b-[0.5px] border-border">
      <div className="max-w-3xl mx-auto px-6 h-12 flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-sm font-medium text-text tracking-tight"
        >
          tz
        </Link>
        <div className="flex items-center gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-mono text-xs transition-colors ${
                active === link.href.replace("/#", "")
                  ? "text-text"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://zcal.co/tian463/60min"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs bg-tag-bg text-tag-text px-2.5 py-1 hover:opacity-80 transition-opacity"
          >
            chat with me
          </a>
        </div>
      </div>
    </nav>
  );
}
