import type { Metadata } from "next";
import Link from "next/link";
import { MailIcon } from "@/components/Icons";
import Section from "@/components/Section";
import { siteCopy } from "@/content/copy";

export const metadata: Metadata = {
  title: "Contact",
  description: siteCopy.pages.contact.body
};

export default function ContactPage() {
  return (
    <Section title={siteCopy.pages.contact.title} icon={<MailIcon className="h-6 w-6" />}>
      <p>{siteCopy.pages.contact.body}</p>
      <Link
        href={siteCopy.telegram}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-dark transition hover:bg-accent/90"
        target="_blank"
        rel="noreferrer"
      >
        {siteCopy.pages.contact.cta}
      </Link>
    </Section>
  );
}
