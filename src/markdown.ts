/**
 * Versões em Markdown das páginas, para agentes de IA (servidas quando pedem
 * Accept: text/markdown, e também em /index.md, /sobre/index.md etc.).
 */
import { practiceAreas } from "./data/areas";
import { about, firm, SITE_URL } from "./data/firm";
import type { LegalDocument } from "./data/legal";
import { team } from "./data/team";
import type { DetailBlock, ListItem, PracticeArea } from "./types";

const NOTICE =
  "Conteúdo de caráter exclusivamente informativo, em observância ao Código de Ética e Disciplina da OAB e ao Provimento nº 205/2021 do Conselho Federal da OAB. Não constitui aconselhamento jurídico.";

function listItem(item: ListItem): string {
  return item.title ? `**${item.title}** — ${item.text}` : item.text;
}

function block(detail: DetailBlock): string {
  switch (detail.kind) {
    case "paragraph":
      return detail.text;
    case "heading":
      return `**${detail.text}**`;
    case "list":
      return detail.items.map((item, i) => `${detail.ordered ? `${i + 1}.` : "-"} ${listItem(item)}`).join("\n");
  }
}

/** Uma área de atuação em Markdown, com os blocos de detalhes. */
export function areaMarkdown(area: PracticeArea, level = 3): string {
  const h = "#".repeat(level);
  const details = area.details.map((d) => `${h}# ${d.title}\n\n${d.blocks.map(block).join("\n\n")}`);
  return [`${h} ${area.title}`, area.summary, ...details].join("\n\n");
}

export function contactMarkdown(level = 2): string {
  const h = "#".repeat(level);
  return [
    `${h} Contato`,
    [
      `- Atuação: ${firm.areaServed}`,
      `- Telefone: [${firm.phoneDisplay}](${firm.phoneHref})`,
      `- WhatsApp: [${firm.phoneDisplay}](${firm.whatsapp})`,
      `- E-mail: [${firm.email}](mailto:${firm.email})`,
      `- Instagram: [${firm.instagramHandle}](${firm.instagram})`,
    ].join("\n"),
  ].join("\n\n");
}

export function aboutMarkdown(level = 2): string {
  const h = "#".repeat(level);
  return [
    `${h} Sobre o escritório`,
    about.lead,
    ...about.paragraphs,
    `- Sócio-fundador: ${firm.founder}\n- Sede: ${firm.city} – ${firm.state}\n- Atuação: ${firm.areaServed}`,
    `${h}# Missão`,
    about.mission,
    `${h}# Visão`,
    about.vision,
    `${h}# Valores`,
    about.values.map((v) => `- **${v.name}** — ${v.text}`).join("\n"),
  ].join("\n\n");
}

export function teamMarkdown(level = 2): string {
  const h = "#".repeat(level);
  const { founder, members } = team;
  return [
    `${h} Profissionais`,
    `${h}# ${founder.name} — ${founder.role}`,
    founder.bio,
    founder.facts.map((f) => `- **${f.label}:** ${f.value}`).join("\n"),
    ...members.map((m) => `${h}# ${m.name} — ${m.role}\n\n${m.highlights.map((x) => `- ${x}`).join("\n")}`),
  ].join("\n\n");
}

export function areasMarkdown(level = 2): string {
  const h = "#".repeat(level);
  return [`${h} ${practiceAreas.title}`, practiceAreas.intro, ...practiceAreas.areas.map((a) => areaMarkdown(a, level + 1))].join(
    "\n\n",
  );
}

export function pagesMarkdown(level = 2): string {
  return [
    `${"#".repeat(level)} Páginas`,
    [
      `- [Início](${SITE_URL}/) ([Markdown](${SITE_URL}/index.md))`,
      `- [Sobre o escritório](${SITE_URL}/sobre/) ([Markdown](${SITE_URL}/sobre/index.md))`,
      `- [Contato](${SITE_URL}/contato/) ([Markdown](${SITE_URL}/contato/index.md))`,
      `- [Termos de uso](${SITE_URL}/termos-de-uso/) ([Markdown](${SITE_URL}/termos-de-uso/index.md))`,
      `- [Política de privacidade](${SITE_URL}/politica-de-privacidade/) ([Markdown](${SITE_URL}/politica-de-privacidade/index.md))`,
    ].join("\n"),
  ].join("\n\n");
}

export function legalMarkdown(doc: LegalDocument): string {
  return [
    `_Última atualização: ${doc.updated}._`,
    ...doc.sections.map((s) =>
      [`## ${s.title}`, ...s.paragraphs, ...(s.items ? [s.items.map((i) => `- ${i}`).join("\n")] : [])].join("\n\n"),
    ),
  ].join("\n\n");
}

/** Monta um documento Markdown com título, resumo, endereço da página e aviso da OAB. */
export function markdownDocument(title: string, summary: string, url: string, body: string): string {
  return `# ${title}\n\n> ${summary}\n\nPágina: ${url}\n\n${body}\n\n---\n\n${NOTICE}\n`;
}

export function homeMarkdown(): string {
  return markdownDocument(
    firm.name,
    `Escritório de advocacia em ${firm.city} – ${firm.state}. ${firm.tagline}`,
    `${SITE_URL}/`,
    [aboutMarkdown(), areasMarkdown(), teamMarkdown(), contactMarkdown(), pagesMarkdown()].join("\n\n"),
  );
}

export { NOTICE };
