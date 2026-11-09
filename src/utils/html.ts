const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/** Escapa um texto para uso seguro dentro de HTML (conteúdo ou atributo). */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => ENTITIES[char] ?? char);
}

/** Cabeçalho padrão de seção: linha dourada + rótulo, e o título. */
export function sectionHeading(eyebrow: string, title: string, titleId: string): string {
  return (
    `<p class="flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.34em] text-gold-deep">` +
    `<span aria-hidden="true" class="h-px w-8 bg-gold"></span>${escapeHtml(eyebrow)}</p>` +
    `<h2 id="${titleId}" class="mt-6 font-display text-[clamp(2.3rem,5vw,3.6rem)] font-light leading-[1.05] tracking-[-0.005em] text-ink">${escapeHtml(title)}</h2>`
  );
}
