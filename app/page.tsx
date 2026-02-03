import CtaBlock from "@/components/CtaBlock";
import FeatureGrid from "@/components/FeatureGrid";
import Hero from "@/components/Hero";
import { BrainIcon, BriefcaseIcon, GridIcon, ShieldIcon, SparkIcon, UsersIcon } from "@/components/Icons";
import Section from "@/components/Section";
import UseCaseBlock from "@/components/UseCaseBlock";
import { siteCopy } from "@/content/copy";

export default function HomePage() {
  const { home } = siteCopy.pages;

  return (
    <>
      <Hero />
      <Section title={home.value.title} icon={<SparkIcon className="h-6 w-6" />}>
        <FeatureGrid items={home.value.points} columns={3} />
      </Section>
      <Section id="services" title={home.services.title} icon={<GridIcon className="h-6 w-6" />}>
        <FeatureGrid items={home.services.items} columns={3} />
      </Section>
      <Section title={home.ai.title} icon={<BrainIcon className="h-6 w-6" />}>
        <FeatureGrid items={home.ai.items} columns={2} />
      </Section>
      <Section title={home.delivery.title} icon={<ShieldIcon className="h-6 w-6" />}>
        <FeatureGrid items={home.delivery.items} columns={3} />
      </Section>
      <Section title={home.useCases.title} icon={<BriefcaseIcon className="h-6 w-6" />}>
        <UseCaseBlock items={home.useCases.items} note={home.useCases.note} />
      </Section>
      <Section title={home.team.title} icon={<UsersIcon className="h-6 w-6" />}>
        <p>{home.team.description}</p>
        <ul className="mt-6 grid gap-3 text-sm text-dark/70 md:grid-cols-2">
          {siteCopy.locations.map((location) => (
            <li key={location} className="border-t border-dark/10 pt-3">
              {location}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBlock title={home.footerCta.title} ctaLabel={home.footerCta.primary} />
    </>
  );
}
