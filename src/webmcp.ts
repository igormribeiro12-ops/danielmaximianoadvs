/**
 * Ferramentas WebMCP: deixam assistentes de IA que rodam no navegador consultar os dados
 * do escritório (navigator.modelContext.registerTool). São somente leitura: lêem o
 * /dados/escritorio.json e as versões em Markdown das páginas, gerados pelo `npm run montar`.
 * Em navegadores sem WebMCP, nada acontece.
 */

interface ToolResult {
  content: { type: "text"; text: string }[];
  isError?: boolean;
}

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
}

interface ModelContext {
  registerTool?: (tool: WebMcpTool) => unknown;
  provideContext?: (context: { tools: WebMcpTool[] }) => unknown;
}

interface FirmData {
  contact: { whatsapp: string };
  practiceAreas: { title: string; summary: string; detailsMarkdown: string }[];
  team: unknown[];
  pages: { id: string; title: string; url: string; markdown: string }[];
  [key: string]: unknown;
}

const PAGES = ["inicio", "sobre", "contato", "termos-de-uso", "politica-de-privacidade"];

let firmData: Promise<FirmData> | undefined;

function loadFirm(): Promise<FirmData> {
  firmData ??= fetch("/dados/escritorio.json").then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json() as Promise<FirmData>;
  });
  firmData.catch(() => {
    firmData = undefined;
  });
  return firmData;
}

const text = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }],
});

const normalize = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function safely(run: (input: Record<string, unknown>) => Promise<ToolResult>) {
  return async (input: Record<string, unknown>): Promise<ToolResult> => {
    try {
      return await run(input ?? {});
    } catch (error) {
      return { ...text(`Não foi possível obter os dados: ${String(error)}`), isError: true };
    }
  };
}

const tools: WebMcpTool[] = [
  {
    name: "get_firm_info",
    description:
      "Returns the public profile of the Daniel Maximiano Advogados law firm (Canaã dos Carajás, Pará, Brazil): description, location, founder, phone, WhatsApp, e-mail, Instagram, mission and values, and the site's pages. Content is in Brazilian Portuguese.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: safely(async () => {
      const { practiceAreas, team, ...profile } = await loadFirm();
      return text({ ...profile, practiceAreas: practiceAreas.map((a) => a.title), teamSize: team.length });
    }),
  },
  {
    name: "list_practice_areas",
    description:
      "Lists the law firm's practice areas (e.g. business, labor, civil, criminal, social security, environmental and real estate law) with a summary of each. Pass `area` to get the full description and list of services of one area.",
    inputSchema: {
      type: "object",
      properties: {
        area: { type: "string", description: "Optional. Part of the area name, in Portuguese, e.g. \"Trabalhista\" or \"Previdenciário\"." },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: safely(async (input) => {
      const { practiceAreas } = await loadFirm();
      const query = typeof input.area === "string" ? normalize(input.area.trim()) : "";
      if (!query) return text(practiceAreas.map(({ title, summary }) => ({ title, summary })));
      const match = practiceAreas.find((a) => normalize(a.title).includes(query));
      return match
        ? text(match.detailsMarkdown)
        : { ...text(`Nenhuma área encontrada para "${input.area}". Áreas: ${practiceAreas.map((a) => a.title).join(", ")}.`), isError: true };
    }),
  },
  {
    name: "list_team",
    description: "Lists the firm's lawyers and staff with their role, education and specialties.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    execute: safely(async () => text((await loadFirm()).team)),
  },
  {
    name: "get_page_markdown",
    description: "Returns one page of the site as Markdown: home (inicio), about (sobre), contact (contato), terms of use (termos-de-uso) or privacy policy (politica-de-privacidade).",
    inputSchema: {
      type: "object",
      properties: { page: { type: "string", enum: PAGES, description: "Which page to read." } },
      required: ["page"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: safely(async (input) => {
      const page = String(input.page);
      if (!PAGES.includes(page)) return { ...text(`Página desconhecida. Use: ${PAGES.join(", ")}.`), isError: true };
      const response = await fetch(page === "inicio" ? "/index.md" : `/${page}/index.md`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return text(await response.text());
    }),
  },
  {
    name: "create_whatsapp_link",
    description:
      "Builds a WhatsApp link that opens a chat with the firm with a pre-filled message. It does not send anything: the user must open the link and send the message themselves. Contacting the firm does not create an attorney-client relationship.",
    inputSchema: {
      type: "object",
      properties: {
        message: { type: "string", description: "Message to pre-fill, preferably in Portuguese.", maxLength: 1000 },
      },
      required: ["message"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
    execute: safely(async (input) => {
      const message = String(input.message ?? "").slice(0, 1000);
      const { contact } = await loadFirm();
      return text(`${contact.whatsapp}?text=${encodeURIComponent(message)}`);
    }),
  },
];

/** Registra as ferramentas, se o navegador oferecer WebMCP. */
export function registerWebMcpTools(): void {
  const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
  if (!modelContext) return;
  try {
    if (typeof modelContext.registerTool === "function") {
      for (const tool of tools) modelContext.registerTool(tool);
    } else if (typeof modelContext.provideContext === "function") {
      modelContext.provideContext({ tools });
    }
  } catch (error) {
    console.warn("WebMCP: não foi possível registrar as ferramentas.", error);
  }
}
