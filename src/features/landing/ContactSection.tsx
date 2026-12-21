import { Button } from "@/shared/Button";
import { Reveal } from "@/shared/use-reveal";
import { Section } from "@/shared/Section";
import { businessInfoSection, finalCta } from "@/features/landing/data/copy";
import type { SocialLink } from "@/lib/business-info";
import { getConfirmedBusinessHours } from "@/lib/public-business-details";
import type { PublicFinalCta } from "@/features/landing/public-home-content";

interface ContactSectionProps {
  businessHours: string | null;
  waHref: string | null;
  socialLinks: SocialLink[];
  content: PublicFinalCta;
}

type ContactIconName = "clock" | "pin" | "message";

function ContactIcon({ name }: { name: ContactIconName }) {
  const iconPaths: Record<ContactIconName, string> = {
    clock: "M12 8v4l2.5 2.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 10h.01",
    message: "M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6 text-[#765C3C]"
      aria-hidden="true"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function removeRepeatedAvailabilityCopy(value: string): string {
  const repeatedIntro =
    "Trabajo con cupos limitados para acompañar cada vestido de principio a fin.";
  const trimmed = value.trim();
  return trimmed.startsWith(repeatedIntro) ? trimmed.slice(repeatedIntro.length).trim() : trimmed;
}

function ContactCard({
  icon,
  title,
  children,
}: {
  icon: ContactIconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="li" className="h-full">
      <article className="h-full border border-[#E7DED4] bg-[#FBF9F5] p-6 sm:p-7">
        <div className="inline-flex size-12 items-center justify-center border border-[#B8863B]/60 bg-[#F6F1EA]">
          <ContactIcon name={icon} />
        </div>
        <div aria-hidden="true" className="mt-5 h-0.5 w-12 bg-[#B8863B]" />
        <h3 className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#4A3728]">
          {title}
        </h3>
        <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[#3C2D26]">
          {children}
        </p>
      </article>
    </Reveal>
  );
}

const INSTAGRAM_ICON = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5 shrink-0">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

const WHATSAPP_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5 shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

export function ContactSection({
  businessHours,
  waHref,
  socialLinks,
  content,
}: ContactSectionProps) {
  const instagram = socialLinks.find((link) => link.label === "Instagram");
  const confirmedHours = getConfirmedBusinessHours(businessHours);
  const contactCopy = removeRepeatedAvailabilityCopy(content.contenido) || finalCta.subcopy;
  const cardGridClassName = confirmedHours
    ? "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
    : "mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2 md:gap-7";

  return (
    <Section
      id="contacto"
      headingId="contact-heading"
      eyebrow={businessInfoSection.eyebrow}
      title={businessInfoSection.title}
      lead={businessInfoSection.lead}
      align="center"
      className="bg-[#F6F1EA] !py-16 sm:!py-24 lg:!py-28 [&>div>div:last-child]:!mt-8 sm:[&>div>div:last-child]:!mt-10"
    >
      <ul className={cardGridClassName}>
        {confirmedHours ? (
          <ContactCard icon="clock" title="Horarios">
            Atención con turno previo.
            {"\n"}
            {confirmedHours}
          </ContactCard>
        ) : null}
        <ContactCard icon="pin" title="Dirección">
          Te paso la dirección exacta al confirmar tu turno.
        </ContactCard>
        <ContactCard icon="message" title="Respuesta">
          Escribime por WhatsApp para coordinar tu entrevista.
        </ContactCard>
      </ul>

      <div className="mt-8 bg-[#E8DAD3] px-6 py-8 sm:mt-10 sm:px-9 sm:py-10 lg:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#4A3728]">Contacto</p>
        <h3 className="mt-3 max-w-3xl font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          {content.titulo || finalCta.heading}
        </h3>
        {contactCopy ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3C2D26] sm:text-lg">
            {contactCopy}
          </p>
        ) : null}
        <Reveal className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          {waHref ? (
            <Button
              href={waHref}
              className="w-full !border-[#4A3728] !bg-[#4A3728] !text-white hover:!border-[#B8863B] hover:!bg-[#B8863B] hover:!text-[#2C211A] sm:w-auto"
            >
              {WHATSAPP_ICON}
              Pedí tu entrevista
            </Button>
          ) : null}
          {instagram ? (
            <Button
              variant="secondary"
              href={instagram.href}
              className="w-full !border-[#B8863B] !text-[#4A3728] hover:!bg-[#B8863B] hover:!text-[#2C211A] sm:w-auto"
            >
              {INSTAGRAM_ICON}
              Instagram
            </Button>
          ) : null}
        </Reveal>
      </div>
    </Section>
  );
}
