import type { Metadata } from "next";
import FeatureGrid from "@/components/FeatureGrid";
import { GridIcon } from "@/components/Icons";
import Section from "@/components/Section";
import { siteCopy } from "@/content/copy";

export const metadata: Metadata = {
  title: "Solutions",
  description: siteCopy.pages.solutions.title
};

export default function SolutionsPage() {
  return (
    <>
      <Section title={siteCopy.pages.solutions.title} icon={<GridIcon className="h-6 w-6" />}>
        <FeatureGrid items={siteCopy.pages.solutions.sections} columns={2} />
      </Section>
    </>
  );
}
