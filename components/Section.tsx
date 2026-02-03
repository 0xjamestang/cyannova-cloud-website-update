import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

export default function Section({ id, eyebrow, title, icon, children, className }: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-20 ${className ?? ""}`.trim()}>
      <div className="mx-auto w-full max-w-6xl px-6">
        {eyebrow ? (
          <p className="text-sm uppercase tracking-[0.24em] text-dark/60">{eyebrow}</p>
        ) : null}
        <div className="mt-4 flex items-center gap-4">
          {icon ? (
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-accent">
              {icon}
            </span>
          ) : null}
          <h2 className="text-3xl font-semibold text-dark md:text-4xl">{title}</h2>
        </div>
        <div className="mt-6 text-base leading-relaxed text-dark/80">{children}</div>
      </div>
    </section>
  );
}
