import { siteMetadata } from "@/lib/constants";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-bg-footer border-t border-border">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between gap-8">
          <div>
            <p className="font-mono text-sm font-medium text-text">
              {siteMetadata.name}
            </p>
            <p className="mt-2 font-mono text-xs text-text-muted leading-[1.8]">
              I build, operate, and monitor AI agents.
            </p>
          </div>
          <div className="flex items-start pt-1">
            <SocialIcons size={18} />
          </div>
        </div>
      </div>
    </footer>
  );
}
