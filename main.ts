/**
 * Daniel Maximiano Advogados — script da página.
 * Controla o menu do celular e o fundo do cabeçalho ao rolar a página.
 *
 * Para gerar o JavaScript: `tsc` (usa o tsconfig.json desta pasta).
 * O resultado (dist/main.js) é o que vai dentro da tag <script> do index.html.
 * Se o script mudar, o código 'sha256-...' da Content-Security-Policy
 * (no index.html, no vercel.json e no _headers) precisa ser atualizado.
 */
(() => {
  const SCROLL_LIMIT = 40;

  const menuButton = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("menu-mobile");
  const header = document.getElementById("hdr");

  if (!(menuButton instanceof HTMLElement) || !(mobileMenu instanceof HTMLElement) || !(header instanceof HTMLElement)) {
    return;
  }

  const isMenuOpen = (): boolean => !mobileMenu.classList.contains("hidden");

  const syncHeader = (): void => {
    header.classList.toggle("hdr-solid", window.scrollY > SCROLL_LIMIT || isMenuOpen());
  };

  const setMenuOpen = (open: boolean): void => {
    mobileMenu.classList.toggle("hidden", !open);
    menuButton.setAttribute("aria-expanded", String(open));
    syncHeader();
  };

  menuButton.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

  mobileMenu.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();
})();
