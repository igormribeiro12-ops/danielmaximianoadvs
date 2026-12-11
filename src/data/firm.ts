/**
 * Dados do escritório usados em vários lugares: páginas, versões em Markdown, llms.txt,
 * dados/escritorio.json (lido pelas ferramentas de IA) e o servidor MCP.
 * Se mudar telefone, e-mail ou Instagram, mude aqui, nas seções que ainda têm o texto
 * escrito à mão (contato.ts, footer.ts, whatsapp.ts) e no JSON-LD do index.html.
 */

export const SITE_URL = "https://danielmaximianoadvogados.com.br";

export const firm = {
  name: "Daniel Maximiano Advogados",
  tagline: "Banca moderna e especializada, com atuação em Canaã dos Carajás e região.",
  city: "Canaã dos Carajás",
  state: "PA",
  country: "Brasil",
  areaServed: "Canaã dos Carajás – PA e região",
  founder: "Daniel Maximiano",
  phone: "+55 94 98400-1075",
  phoneDisplay: "(94) 98400-1075",
  phoneHref: "tel:+5594984001075",
  whatsapp: "https://wa.me/5594984001075",
  email: "danielmaximiano@gmail.com",
  instagram: "https://www.instagram.com/Dmadv_s",
  instagramHandle: "@Dmadv_s",
} as const;

/** Textos da seção "O Escritório" (src/sections/sobre.ts). */
export const about = {
  lead: "O Escritório Daniel Maximiano Advogados é uma banca moderna e especializada, sediada em Canaã dos Carajás, com atuação na cidade e região.",
  paragraphs: [
    "Surgimos a partir de uma análise mercadológica que identificou a necessidade de uma assessoria jurídica especializada na dinâmica corporativa da região. Hoje, nosso escritório é composto por uma banca de advogados altamente capacitados que atuam nas mais diversas áreas do Direito, operando na modalidade full service. Essa estrutura nos permite representar com excelência pessoas físicas e jurídicas — incluindo empresas, empreendedores, associações, sindicatos, entre outras entidades.",
    "Nossa equipe auxilia na organização jurídica e administrativa, otimizando recursos para reduzir e prevenir custos com demandas judiciais. Adotando uma abordagem interdisciplinar, destacamo-nos tanto na atuação estratégica quanto no contencioso, o que garante um atendimento personalizado, abrangente e eficiente para as demandas específicas de cada cliente.",
  ],
  mission:
    "Oferecer serviços jurídicos com ética, transparência e total dedicação. Nosso propósito é entregar soluções ágeis e inteligentes, protegendo os interesses dos nossos clientes e garantindo segurança jurídica para seus projetos, negócios e decisões.",
  vision:
    "Ser um escritório reconhecido pela excelência técnica e pelo atendimento próximo e estratégico. Queremos construir relações sólidas e duradouras, consolidando nossa atuação como a primeira escolha de quem busca resultados práticos, eficiência e confiança.",
  values: [
    { name: "Ética", text: "Atuar com integridade inegociável, respeito e transparência em todas as nossas relações." },
    {
      name: "Comprometimento",
      text: "Assumir as demandas dos nossos clientes com proximidade e energia, defendendo seus interesses com zelo e responsabilidade.",
    },
    {
      name: "Excelência",
      text: "Investir no aprimoramento constante e na atualização técnica para entregar sempre a melhor estratégia e o serviço mais resolutivo.",
    },
  ],
} as const;
