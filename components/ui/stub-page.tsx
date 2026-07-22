import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusPill } from "@/components/ui/status-pill";

export type StubPageLink = {
  href: string;
  label: string;
};

type StubPageProps = {
  eyebrow?: string;
  title: string;
  body: string;
  status: string;
  nextTitle: string;
  nextBody: string;
  links: StubPageLink[];
};

export function StubPage({
  eyebrow,
  title,
  body,
  status,
  nextTitle,
  nextBody,
  links,
}: StubPageProps) {
  return (
    <>
      <section className="section">
        <Container variant="editorial">
          <Reveal>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="display-l mt-4">{title}</h1>
            <p className="mt-4 text-[length:var(--text-body-lg)] text-[var(--text-secondary)]">
              {body}
            </p>
            <StatusPill className="mt-6">{status}</StatusPill>
          </Reveal>
        </Container>
      </section>

      {links.length > 0 ? (
        <section className="section-tight bg-[var(--bg-soft)]">
          <Container variant="editorial">
            <Reveal>
              <SectionHeading title={nextTitle} description={nextBody} />
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((link, index) => (
                  <ButtonLink
                    key={link.href}
                    href={link.href}
                    variant={index === 0 ? "primary" : "secondary"}
                  >
                    {link.label}
                  </ButtonLink>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}
    </>
  );
}
