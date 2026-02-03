import Link from "next/link";
import { siteCopy } from "@/content/copy";

export default function Hero() {
  const { hero } = siteCopy.pages.home;
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-dark/5 blur-3xl" />
      </div>
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.32em] text-dark/60">Global AWS Partner</p>
          <h1 className="mt-5 text-4xl font-semibold text-dark md:text-6xl">{hero.headline}</h1>
          <p className="mt-6 text-lg leading-relaxed text-dark/80">{hero.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={siteCopy.telegram}
              className="inline-flex items-center justify-center rounded-full bg-dark px-6 py-3 text-sm font-semibold text-white transition hover:bg-dark/90"
              target="_blank"
              rel="noreferrer"
            >
              {hero.primaryCta}
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-dark/20 px-6 py-3 text-sm font-semibold text-dark transition hover:border-dark/40"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
