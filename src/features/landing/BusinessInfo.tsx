import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { businessInfoSection } from "@/features/landing/data/copy";

interface BusinessInfoProps {
  businessHours: string | null;
  address: string | null;
}

// Renders business_settings.business_hours and .address. Both are optional, so each card is
// conditional and the whole section disappears when the owner has configured neither — an
// empty "Información del negocio" heading would promise content the section does not have.
export function BusinessInfo({ businessHours, address }: BusinessInfoProps) {
  if (!businessHours && !address) return null;

  return (
    <Section
      headingId="business-info-heading"
      eyebrow={businessInfoSection.eyebrow}
      title={businessInfoSection.title}
      align="center"
      tone="cream"
    >
      <dl className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
        {businessHours ? (
          <Reveal>
            <InfoCard term="Horarios de atención">{businessHours}</InfoCard>
          </Reveal>
        ) : null}
        {address ? (
          <Reveal>
            <InfoCard term="Dirección">{address}</InfoCard>
          </Reveal>
        ) : null}
      </dl>
    </Section>
  );
}

function InfoCard({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="h-full border border-ink/10 bg-surface/75 p-6 text-left">
      <div aria-hidden="true" className="mb-4 h-px w-10 bg-accent" />
      <dt className="text-sm font-medium uppercase tracking-[0.2em] text-ink/80">{term}</dt>
      {/* business_hours is free text and owners write one day per line */}
      <dd className="mt-3 whitespace-pre-line leading-relaxed text-ink">{children}</dd>
    </div>
  );
}