/** Tipos do conteúdo do site. */

export interface ListItem {
  /** Nome do serviço, em destaque. Opcional. */
  title?: string;
  text: string;
}

export type DetailBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "list"; ordered: boolean; items: ListItem[] };

/** Bloco que abre ao clicar (ex.: "Principais serviços"). */
export interface AreaDetail {
  title: string;
  blocks: DetailBlock[];
}

export interface PracticeArea {
  title: string;
  /** Parágrafo sempre visível no cartão. */
  summary: string;
  details: AreaDetail[];
}

export interface PracticeAreasContent {
  eyebrow: string;
  title: string;
  intro: string;
  areas: PracticeArea[];
}

interface Person {
  name: string;
  role: string;
  /** Caminho da foto, em proporção 4:5. */
  photo: string;
  photoAlt: string;
}

export interface Founder extends Person {
  bio: string;
  facts: { label: string; value: string }[];
}

export interface TeamMember extends Person {
  highlights: string[];
}

export interface TeamContent {
  eyebrow: string;
  title: string;
  founder: Founder;
  members: TeamMember[];
}
