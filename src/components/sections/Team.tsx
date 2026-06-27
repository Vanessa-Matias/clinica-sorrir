/**
 * SECTION: Team / Conheça as Profissionais
 * ---------------------------------------------------------------------------
 * Exibe as dentistas da Sorrir com foto, nome, cargo e CRO.
 * Dados em src/data/team.ts. Sem foto: exibe iniciais.
 */
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { teamMembers } from "@/data/team";
import type { TeamMember } from "@/types";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

function TeamCard({ member }: { member: TeamMember }) {
  const { name, role, cro, photo } = member;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-blush bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {photo ? (
        <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-blush shadow-md">
          <img
            src={photo}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-blush bg-blush-light shadow-md">
          <span className="font-display text-3xl font-medium text-brand">
            {getInitials(name)}
          </span>
        </div>
      )}

      <h3 className="mt-5 font-display text-xl font-medium text-graphite">
        {name}
      </h3>
      {role && (
        <p className="mt-1 font-sans text-xs font-normal uppercase tracking-eyebrow text-support">
          {role}
        </p>
      )}
      {cro && (
        <p className="mt-1.5 font-sans text-xs text-support/70">
          {cro}
        </p>
      )}
    </div>
  );
}

export function Team() {
  return (
    <section
      id="equipe"
      className="flex min-h-screen snap-start flex-col justify-center bg-blush py-20 lg:py-28"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Conheça as Profissionais"
            title={
              <>
                A equipe que vai cuidar{" "}
                <span className="italic text-brand">do seu sorriso</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, i) => (
            <Reveal key={member.name} delay={i * 150} className="h-full">
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
