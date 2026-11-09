/**
 * Daniel Maximiano Advogados — ponto de entrada do site.
 * Monta a página dentro do <body> do index.html e liga o menu.
 */
import { initMenu } from "./menu";
import { renderAreas } from "./sections/areas";
import { renderContato } from "./sections/contato";
import { renderFooter } from "./sections/footer";
import { renderHeader } from "./sections/header";
import { renderHero } from "./sections/hero";
import { renderProfissionais } from "./sections/profissionais";
import { renderSobre } from "./sections/sobre";
import { renderWhatsapp } from "./sections/whatsapp";

function renderPage(): string {
  const main = [renderHero(), renderSobre(), renderAreas(), renderProfissionais(), renderContato()].join("");
  return `${renderHeader()}<main id="conteudo-principal">${main}</main>${renderFooter()}${renderWhatsapp()}`;
}

document.body.insertAdjacentHTML("afterbegin", renderPage());
initMenu();

// Se o endereço já veio com #seção, rola até ela agora que a página foi montada.
if (window.location.hash.length > 1) {
  document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
}
