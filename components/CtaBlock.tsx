import Link from "next/link";
import { siteCopy } from "@/content/copy";

type CtaBlockProps = {
  title: string;
  ctaLabel: string;
};

export default function CtaBlock({ title, ctaLabel }: CtaBlockProps) {
  return (
    <section className="py-16">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 border border-dark/10 bg-white/70 p-8 md:flex-row md:items-center">
          <h2 className="text-2xl font-semibold text-dark md:text-3xl">{title}</h2>
          <Link
            href={siteCopy.telegram}
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-dark transition hover:bg-accent/90"
            target="_blank"
            rel="noreferrer"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
