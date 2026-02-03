import Image from "next/image";
import Link from "next/link";
import { siteCopy } from "@/content/copy";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-dark/10 bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-4 text-xl font-semibold tracking-wide text-dark">
          <Image src="/Logo.png" alt="Cyannova Cloud logo" width={64} height={64} priority />
          <span>{siteCopy.name}</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-dark/70">
          {siteCopy.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-dark">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
