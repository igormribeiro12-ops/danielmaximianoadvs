/**
 * Daniel Maximiano Advogados — conteúdo da página.
 * Usado só pelo `npm run montar`, que grava este HTML dentro do <body> do index.html.
 * Assim o Google e as redes sociais leem o site completo sem precisar rodar JavaScript.
 */
import { renderAreas } from "./sections/areas";
import { renderContato } from "./sections/contato";
import { renderFooter } from "./sections/footer";
import { renderHeader } from "./sections/header";
import { renderHero } from "./sections/hero";
import { renderProfissionais } from "./sections/profissionais";
import { renderSobre } from "./sections/sobre";
import { renderWhatsapp } from "./sections/whatsapp";

export function renderPage(): string {
  const main = [renderHero(), renderSobre(), renderAreas(), renderProfissionais(), renderContato()].join("");
  return `${renderHeader()}<main id="conteudo-principal">${main}</main>${renderFooter()}${renderWhatsapp()}`;
}
