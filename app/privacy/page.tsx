import type { Metadata } from "next";
import { PrivacyIcon } from "@/components/Icons";
import Section from "@/components/Section";
import { siteCopy } from "@/content/copy";

export const metadata: Metadata = {
  title: "Privacy",
  description: siteCopy.pages.privacy.body
};

export default function PrivacyPage() {
  return (
    <Section title={siteCopy.pages.privacy.title} icon={<PrivacyIcon className="h-6 w-6" />}>
      <p>{siteCopy.pages.privacy.body}</p>
    </Section>
  );
}
