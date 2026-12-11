/**
 * Daniel Maximiano Advogados — script do navegador.
 * O conteúdo já vem pronto no index.html (gerado por src/page.ts no `npm run montar`);
 * aqui só ligamos o menu do celular, o fundo do cabeçalho e as ferramentas WebMCP
 * para assistentes de IA (src/webmcp.ts).
 */
import { initMenu } from "./menu";
import { registerWebMcpTools } from "./webmcp";

initMenu();
registerWebMcpTools();
