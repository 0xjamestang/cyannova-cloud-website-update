import Link from "next/link";
import { siteCopy } from "@/content/copy";

export default function Footer() {
  return (
    <footer className="border-t border-dark/10 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row">
        <div>
          <p className="text-lg font-semibold text-dark">{siteCopy.name}</p>
          <p className="mt-2 text-sm text-dark/60">{siteCopy.footerLocations}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-dark/70">
          <Link href={siteCopy.telegram} target="_blank" rel="noreferrer" className="hover:text-dark">
            Contact on Telegram
          </Link>
          <p className="text-xs text-dark/50">© {new Date().getFullYear()} Cyannova Cloud. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
