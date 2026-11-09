import { practiceAreas } from "../data/areas";
import type { AreaDetail, DetailBlock, ListItem, PracticeArea } from "../types";
import { escapeHtml, sectionHeading } from "../utils/html";

const DETAIL_TEXT = "text-[0.85rem] leading-relaxed text-muted";

function renderListItem(item: ListItem): string {
  const text = escapeHtml(item.text);
  return item.title
    ? `<li><strong class="font-medium text-ink">${escapeHtml(item.title)}</strong> — ${text}</li>`
    : `<li>${text}</li>`;
}

function renderBlock(block: DetailBlock, previous: DetailBlock | undefined): string {
  switch (block.kind) {
    case "paragraph":
      return `<p class="mt-4 ${DETAIL_TEXT}">${escapeHtml(block.text)}</p>`;
    case "heading":
      return `<h4 class="mt-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink">${escapeHtml(block.text)}</h4>`;
    case "list": {
      const tag = block.ordered ? "ol" : "ul";
      const marker = block.ordered ? "list-decimal" : "list-disc";
      const margin = previous?.kind === "heading" ? "mt-3" : "mt-4";
      const spacing = block.items.some((item) => item.title) ? "space-y-3" : "space-y-2";
      const items = block.items.map(renderListItem).join("");
      return `<${tag} class="${margin} ${spacing} pl-5 ${DETAIL_TEXT} ${marker}">${items}</${tag}>`;
    }
  }
}

function renderDetail(detail: AreaDetail): string {
  const blocks = detail.blocks.map((block, index) => renderBlock(block, detail.blocks[index - 1])).join("");
  return (
    `<details class="mt-8 border-t border-sand pt-4">` +
    `<summary class="flex cursor-pointer items-center justify-between text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold-deep">` +
    `${escapeHtml(detail.title)}<span class="pl text-lg leading-none">+</span></summary>${blocks}</details>`
  );
}

function renderArea(area: PracticeArea, index: number): string {
  const number = String(index + 1).padStart(2, "0");
  return (
    `<li class="relative bg-bone"><article class="flex h-full flex-col p-8 hover:bg-paper sm:p-10">` +
    `<span class="font-display text-[2.6rem] font-light leading-none text-gold-deep/70">${number}</span>` +
    `<h3 class="mt-10 font-display text-[1.45rem] font-normal leading-snug text-ink">${escapeHtml(area.title)}</h3>` +
    `<p class="mt-4 text-[0.92rem] leading-relaxed text-muted">${escapeHtml(area.summary)}</p>` +
    `<div class="mt-auto">${area.details.map(renderDetail).join("")}</div></article></li>`
  );
}

/** Seção "Áreas de atuação": um cartão numerado por área, a partir de data/areas.ts. */
export function renderAreas(): string {
  const { eyebrow, title, intro, areas } = practiceAreas;
  return (
    `<section id="areas" aria-labelledby="areas-title" class="bg-bone py-24 sm:py-32 lg:py-40">` +
    `<div class="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">` +
    `<div>${sectionHeading(eyebrow, title, "areas-title")}` +
    `<p class="mt-6 max-w-2xl text-[0.98rem] leading-relaxed text-muted">${escapeHtml(intro)}</p></div>` +
    `<ul class="mt-16 grid items-stretch gap-px bg-sand md:grid-cols-2 lg:mt-20">${areas.map(renderArea).join("")}</ul>` +
    `</div></section>`
  );
}
