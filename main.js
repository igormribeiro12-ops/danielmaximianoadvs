"use strict";
(() => {
    const SCROLL_LIMIT = 40;
    const menuButton = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("menu-mobile");
    const header = document.getElementById("hdr");
    if (!(menuButton instanceof HTMLElement) || !(mobileMenu instanceof HTMLElement) || !(header instanceof HTMLElement)) {
        return;
    }
    const isMenuOpen = () => !mobileMenu.classList.contains("hidden");
    const syncHeader = () => {
        header.classList.toggle("hdr-solid", window.scrollY > SCROLL_LIMIT || isMenuOpen());
    };
    const setMenuOpen = (open) => {
        mobileMenu.classList.toggle("hidden", !open);
        menuButton.setAttribute("aria-expanded", String(open));
        syncHeader();
    };
    menuButton.addEventListener("click", () => setMenuOpen(!isMenuOpen()));
    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
})();
