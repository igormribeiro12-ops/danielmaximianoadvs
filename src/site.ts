/**
 * Tudo o que o `npm run montar` gera além do conteúdo do index.html:
 * as páginas internas (Sobre, Contato, Termos de uso, Política de privacidade),
 * as versões em Markdown, o llms.txt, o dados/escritorio.json e o sitemap.xml.
 */
import { practiceAreas } from "./data/areas";
import { about, firm, SITE_URL } from "./data/firm";
import { type LegalDocument, privacyPolicy, termsOfUse } from "./data/legal";
import { team } from "./data/team";
import {
  aboutMarkdown,
  areaMarkdown,
  contactMarkdown,
  homeMarkdown,
  legalMarkdown,
  markdownDocument,
  NOTICE,
  teamMarkdown,
} from "./markdown";
import { renderPage } from "./page";
import { renderContato } from "./sections/contato";
import { renderFooter } from "./sections/footer";
import { renderHeader } from "./sections/header";
import { renderProfissionais } from "./sections/profissionais";
import { renderSobre } from "./sections/sobre";
import { renderWhatsapp } from "./sections/whatsapp";
import { escapeHtml } from "./utils/html";

export { renderPage };

export interface SubPage {
  /** Pasta da página, com barra no fim (ex.: "sobre/"). */
  path: string;
  /** Rótulo curto (trilha de navegação e llms.txt). */
  label: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  schemaType: "AboutPage" | "ContactPage" | "WebPage";
  body: () => string;
  markdown: () => string;
}

function renderLegal(doc: LegalDocument): string {
  const sections = doc.sections
    .map((s) => {
      const paragraphs = s.paragraphs.map((p) => `<p class="mt-4">${escapeHtml(p)}</p>`).join("");
      const items = s.items
        ? `<ul class="mt-4 list-disc space-y-2 pl-5">${s.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`
        : "";
      return `<h2 class="mt-14 font-display text-[1.7rem] font-normal leading-snug text-ink">${escapeHtml(s.title)}</h2>${paragraphs}${items}`;
    })
    .join("");
  return (
    `<section class="bg-paper py-20 sm:py-28"><div class="mx-auto max-w-3xl px-5 text-[1rem] leading-[1.8] text-muted sm:px-8">` +
    `<p class="text-[0.66rem] uppercase tracking-[0.3em] text-stone">Última atualização: ${escapeHtml(doc.updated)}</p>` +
    `${sections}</div></section>`
  );
}

export const subpages: SubPage[] = [
  {
    path: "sobre/",
    label: "Sobre o escritório",
    title: "Sobre o escritório | Daniel Maximiano Advogados",
    description: `Conheça o escritório Daniel Maximiano Advogados, em ${firm.city} – ${firm.state}: história, missão, visão, valores e equipe de profissionais.`,
    heading: "Quem somos",
    intro: `História, missão, visão e valores do escritório e a equipe de profissionais que atende em ${firm.areaServed}.`,
    schemaType: "AboutPage",
    body: () => renderSobre() + renderProfissionais(),
    markdown: () =>
      markdownDocument("Sobre o escritório", about.lead, `${SITE_URL}/sobre/`, `${aboutMarkdown()}\n\n${teamMarkdown()}`),
  },
  {
    path: "contato/",
    label: "Contato",
    title: "Contato | Daniel Maximiano Advogados",
    description: `Fale com o escritório Daniel Maximiano Advogados em ${firm.city} – ${firm.state}: telefone e WhatsApp ${firm.phoneDisplay}, e-mail e Instagram.`,
    heading: "Contato",
    intro: `Atendimento em ${firm.areaServed}. Fale com o escritório pelo telefone, WhatsApp, e-mail ou Instagram.`,
    schemaType: "ContactPage",
    body: () => renderContato(),
    markdown: () =>
      markdownDocument(
        "Contato",
        `Canais oficiais do escritório ${firm.name}.`,
        `${SITE_URL}/contato/`,
        `${contactMarkdown()}\n\nEntrar em contato não estabelece relação advogado-cliente; ela só se forma após a contratação dos serviços.`,
      ),
  },
  {
    path: "termos-de-uso/",
    label: "Termos de uso",
    title: "Termos de uso | Daniel Maximiano Advogados",
    description: "Termos de uso do site do escritório Daniel Maximiano Advogados: caráter informativo, propriedade intelectual e responsabilidades.",
    heading: "Termos de uso",
    intro: "Condições para o uso deste site e do seu conteúdo.",
    schemaType: "WebPage",
    body: () => renderLegal(termsOfUse),
    markdown: () =>
      markdownDocument("Termos de uso", "Condições para o uso deste site e do seu conteúdo.", `${SITE_URL}/termos-de-uso/`, legalMarkdown(termsOfUse)),
  },
  {
    path: "politica-de-privacidade/",
    label: "Política de privacidade",
    title: "Política de privacidade | Daniel Maximiano Advogados",
    description: "Como o escritório Daniel Maximiano Advogados trata dados pessoais, conforme a Lei Geral de Proteção de Dados (LGPD).",
    heading: "Política de privacidade",
    intro: "Como tratamos dados pessoais, conforme a Lei Geral de Proteção de Dados (LGPD).",
    schemaType: "WebPage",
    body: () => renderLegal(privacyPolicy),
    markdown: () =>
      markdownDocument(
        "Política de privacidade",
        "Como tratamos dados pessoais, conforme a LGPD.",
        `${SITE_URL}/politica-de-privacidade/`,
        legalMarkdown(privacyPolicy),
      ),
  },
];

function pageJsonLd(page: SubPage): string {
  const url = `${SITE_URL}/${page.path}`;
  const data = {
    "@context": "https://schema.org",
    "@type": page.schemaType,
    "@id": `${url}#pagina`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": `${SITE_URL}/#site` },
    about: { "@id": `${SITE_URL}/#escritorio` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.label, item: url },
      ],
    },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Documento HTML completo de uma página interna. */
export function renderSubpage(page: SubPage, css: string, script: string): string {
  const url = `${SITE_URL}/${page.path}`;
  const t = escapeHtml(page.title);
  const d = escapeHtml(page.description);
  const hero =
    `<section class="bg-ink text-paper"><div class="mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:px-10 lg:pt-44">` +
    `<nav aria-label="Trilha de navegação"><ol class="flex flex-wrap items-center gap-3 text-[0.66rem] uppercase tracking-[0.3em] text-paper/50">` +
    `<li><a href="/" class="hover:text-paper">Início</a></li><li aria-hidden="true">/</li><li aria-current="page" class="text-gold-soft">${escapeHtml(page.label)}</li></ol></nav>` +
    `<h1 class="mt-8 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-light leading-[1.02] tracking-[-0.01em]">${escapeHtml(page.heading)}</h1>` +
    `<p class="mt-6 max-w-2xl text-[1.02rem] leading-[1.75] text-paper/70">${escapeHtml(page.intro)}</p></div></section>`;
  return `<!doctype html>
<!-- Página gerada pelo npm run montar (src/site.ts). Não edite à mão. -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t}</title>
<meta name="description" content="${d}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" type="text/markdown" href="/${page.path}index.md" title="Versão em Markdown">
<link rel="describedby" type="text/plain" href="/llms.txt">
<meta name="theme-color" content="#0d0d0e">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${escapeHtml(firm.name)}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${SITE_URL}/assets/compartilhamento.jpg">
<meta property="og:image:width" content="768">
<meta property="og:image:height" content="403">
<meta property="og:image:alt" content="Letreiro iluminado do escritório Daniel Maximiano Advogados">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="180x180" href="/assets/favicon.png">
<link rel="apple-touch-icon" href="/assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Hanken+Grotesk:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>:root{--font-cormorant:"Cormorant Garamond";--font-hanken:"Hanken Grotesk";}</style>
<style>.hdr-solid{background:rgba(13,13,14,.94);backdrop-filter:blur(8px);border-color:#2c2c30!important}details>summary{list-style:none}details>summary::-webkit-details-marker{display:none}details[open] .pl{transform:rotate(45deg)}</style>
<style>${css}</style>
<script type="application/ld+json">${pageJsonLd(page)}</script>
</head>
<body>
${renderHeader()}<main id="conteudo-principal">${hero}${page.body()}</main>${renderFooter()}${renderWhatsapp()}
<script src="/${script}"></script>
</body>
</html>
`;
}

export function renderHomeMarkdown(): string {
  return homeMarkdown();
}

/** llms.txt (https://llmstxt.org): resumo do site e links para as páginas principais. */
export function renderLlmsTxt(): string {
  const md = (path: string) => `${SITE_URL}/${path}index.md`;
  return `# ${firm.name}

> Escritório de advocacia em ${firm.city} – ${firm.state} (Brasil), fundado por ${firm.founder}. ${firm.tagline} Atende pessoas físicas, empresas e outras entidades em ${practiceAreas.areas.length} áreas do Direito, de forma consultiva e contenciosa.

O site está em português do Brasil. Cada página tem uma versão em Markdown (o mesmo endereço com index.md no fim, ou pedindo Accept: text/markdown). ${NOTICE}

- Telefone e WhatsApp: ${firm.phone} (${firm.whatsapp})
- E-mail: ${firm.email}
- Instagram: ${firm.instagram}
- Atuação: ${firm.areaServed}

## Páginas

- [Início](${md("")}): apresentação, áreas de atuação, profissionais e contato
${subpages.map((p) => `- [${p.label}](${md(p.path)}): ${p.description}`).join("\n")}

## Áreas de atuação

${practiceAreas.areas.map((a) => `- ${a.title}: ${a.summary}`).join("\n")}

## Para agentes

- [Dados do escritório em JSON](${SITE_URL}/dados/escritorio.json): contatos, áreas de atuação e equipe
- [Servidor MCP](${SITE_URL}/mcp): ferramentas somente leitura com os dados do escritório (Streamable HTTP, sem autenticação); descrito em ${SITE_URL}/.well-known/mcp/server-card.json
- No navegador, o site registra ferramentas WebMCP (navigator.modelContext) com os mesmos dados

## Optional

- [Sitemap](${SITE_URL}/sitemap.xml)
`;
}

/** Dados públicos do escritório em JSON, lidos pelas ferramentas WebMCP e pelo servidor MCP. */
export function renderFirmJson(): string {
  const pages = [
    { id: "inicio", title: "Início", url: `${SITE_URL}/`, markdown: `${SITE_URL}/index.md` },
    ...subpages.map((p) => ({
      id: p.path.replace(/\/$/, ""),
      title: p.label,
      url: `${SITE_URL}/${p.path}`,
      markdown: `${SITE_URL}/${p.path}index.md`,
    })),
  ];
  const data = {
    name: firm.name,
    description: firm.tagline,
    website: `${SITE_URL}/`,
    location: { city: firm.city, state: firm.state, country: firm.country },
    areaServed: firm.areaServed,
    founder: firm.founder,
    contact: {
      phone: firm.phone,
      whatsapp: firm.whatsapp,
      email: firm.email,
      instagram: firm.instagram,
    },
    about: {
      summary: about.lead,
      details: about.paragraphs,
      mission: about.mission,
      vision: about.vision,
      values: about.values,
    },
    practiceAreas: practiceAreas.areas.map((a) => ({
      title: a.title,
      summary: a.summary,
      detailsMarkdown: areaMarkdown(a, 3),
    })),
    team: [
      { name: team.founder.name, role: team.founder.role, bio: team.founder.bio, highlights: team.founder.facts.map((f) => `${f.label}: ${f.value}`) },
      ...team.members.map((m) => ({ name: m.name, role: m.role, highlights: m.highlights })),
    ],
    pages,
    notice: NOTICE,
  };
  return `${JSON.stringify(data, null, 2)}\n`;
}

export function renderSitemap(lastmod: string): string {
  const urls = ["", ...subpages.map((p) => p.path)]
    .map((path) => `  <url>\n    <loc>${SITE_URL}/${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
