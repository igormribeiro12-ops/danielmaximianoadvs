import { team } from "../data/team";
import type { Founder, TeamMember } from "../types";
import { escapeHtml, sectionHeading } from "../utils/html";

const ROLE = "text-[0.66rem] uppercase tracking-[0.3em] text-gold-deep";

function renderPhoto(photo: string, alt: string, extraClass = ""): string {
  const imageClass = `absolute inset-0 h-full w-full object-cover${extraClass ? ` ${extraClass}` : ""}`;
  return (
    `<div class="relative aspect-[4/5] overflow-hidden bg-graphite">` +
    `<img src="${escapeHtml(photo)}" alt="${escapeHtml(alt)}" loading="lazy" class="${imageClass}">` +
    `<span aria-hidden="true" class="absolute bottom-0 left-0 h-px w-16 bg-gold"></span></div>`
  );
}

function renderFounder(founder: Founder): string {
  const facts = founder.facts
    .map(
      (fact) =>
        `<div class="grid gap-2 py-5 sm:grid-cols-3 sm:gap-6">` +
        `<dt class="text-[0.66rem] uppercase tracking-[0.26em] text-stone sm:pt-1">${escapeHtml(fact.label)}</dt>` +
        `<dd class="text-[0.98rem] leading-relaxed text-muted sm:col-span-2">${escapeHtml(fact.value)}</dd></div>`,
    )
    .join("");
  return (
    `<article class="grid gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">` +
    `<div class="md:col-span-5 lg:col-span-4">${renderPhoto(founder.photo, founder.photoAlt, "object-[50%_25%]")}</div>` +
    `<div class="md:col-span-7 lg:col-span-7 md:pt-4">` +
    `<p class="${ROLE}">${escapeHtml(founder.role)}</p>` +
    `<h3 class="mt-5 font-display text-[clamp(2rem,4vw,2.9rem)] font-light leading-tight text-ink">${escapeHtml(founder.name)}</h3>` +
    `<p class="mt-6 text-[1rem] leading-[1.8] text-muted">${escapeHtml(founder.bio)}</p>` +
    `<dl class="mt-10 divide-y divide-sand border-y border-sand">${facts}</dl></div></article>`
  );
}

function renderMember(member: TeamMember): string {
  const highlights = member.highlights.map((item) => `<li class="py-3">${escapeHtml(item)}</li>`).join("");
  return (
    `<article>${renderPhoto(member.photo, member.photoAlt)}` +
    `<p class="mt-6 ${ROLE}">${escapeHtml(member.role)}</p>` +
    `<h3 class="mt-3 font-display text-[1.6rem] font-light leading-tight text-ink xl:text-[1.45rem]">${escapeHtml(member.name)}</h3>` +
    `<ul class="mt-5 divide-y divide-sand border-t border-sand text-[0.88rem] leading-relaxed text-muted">${highlights}</ul></article>`
  );
}

/** Seção "Profissionais": sócio-fundador em destaque e a equipe em cartões, a partir de data/team.ts. */
export function renderProfissionais(): string {
  const { eyebrow, title, founder, members } = team;
  return (
    `<section id="profissionais" aria-labelledby="profissionais-title" class="bg-paper py-24 sm:py-32 lg:py-40">` +
    `<div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">` +
    `<div>${sectionHeading(eyebrow, title, "profissionais-title")}</div>` +
    `<div class="mt-16 space-y-20 lg:mt-24 lg:space-y-28">${renderFounder(founder)}` +
    `<div class="border-t border-sand pt-16 lg:pt-20">` +
    `<div class="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-6">${members.map(renderMember).join("")}</div>` +
    `</div></div></div></section>`
  );
}
