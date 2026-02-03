import type { Metadata } from "next";
import { ScaleIcon } from "@/components/Icons";
import Section from "@/components/Section";
import { siteCopy } from "@/content/copy";

export const metadata: Metadata = {
  title: "Legal",
  description: siteCopy.pages.legal.body
};

export default function LegalPage() {
  return (
    <Section title={siteCopy.pages.legal.title} icon={<ScaleIcon className="h-6 w-6" />}>
      <p>{siteCopy.pages.legal.body}</p>
    </Section>
  );
}
