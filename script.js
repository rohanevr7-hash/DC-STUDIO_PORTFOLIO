/* ==========================================
   DC STUDIO — INTERACTIONS
========================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Footer year
    const yearElement = document.getElementById("currentYear");
    if (yearElement) yearElement.textContent = new Date().getFullYear();

    // Mobile navigation
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    function closeNav() {
        if (!navToggle || !navMenu) return;
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }
    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const open = navMenu.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", String(open));
        });
        navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNav));
        document.addEventListener("click", event => {
            if (navMenu.classList.contains("open") && !navMenu.contains(event.target) && !navToggle.contains(event.target)) closeNav();
        });
        window.addEventListener("resize", () => { if (window.innerWidth > 760) closeNav(); });
        document.addEventListener("keydown", event => { if (event.key === "Escape") closeNav(); });
    }

    // Royal Plate menu viewer (two-page scrollable overlay)
    const lightbox = document.getElementById("menuLightbox");
    const openButton = document.querySelector(".menu-preview-trigger");
    const closeButton = document.querySelector(".menu-lightbox-close");
    const pages = lightbox ? Array.from(lightbox.querySelectorAll("[data-menu-page]")) : [];
    const prev = document.getElementById("menuPrevPage");
    const next = document.getElementById("menuNextPage");
    const indicator = document.getElementById("menuPageIndicator");
    let pageIndex = 0;
    let lastFocus = null;

    function setPage(index, resetScroll = true) {
        if (!pages.length) return;
        pageIndex = Math.max(0, Math.min(index, pages.length - 1));
        pages.forEach((page, i) => {
            const active = i === pageIndex;
            page.hidden = !active;
            page.setAttribute("aria-hidden", String(!active));
        });
        if (prev) prev.disabled = pageIndex === 0;
        if (next) next.disabled = pageIndex === pages.length - 1;
        if (indicator) indicator.textContent = `PAGE ${pageIndex + 1} OF ${pages.length}`;
        if (resetScroll && lightbox) lightbox.scrollTop = 0;
    }

    function openMenu() {
        if (!lightbox) return;
        lastFocus = document.activeElement;
        setPage(0);
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        lightbox.scrollTop = 0;
        if (closeButton) closeButton.focus({ preventScroll: true });
    }
    function closeMenu() {
        if (!lightbox || !lightbox.classList.contains("open")) return;
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus({ preventScroll: true });
    }

    if (openButton) openButton.addEventListener("click", openMenu);
    if (closeButton) closeButton.addEventListener("click", closeMenu);
    if (prev) prev.addEventListener("click", () => setPage(pageIndex - 1));
    if (next) next.addEventListener("click", () => setPage(pageIndex + 1));
    if (lightbox) lightbox.addEventListener("click", event => { if (event.target === lightbox) closeMenu(); });
    document.addEventListener("keydown", event => {
        if (!lightbox || !lightbox.classList.contains("open")) return;
        if (event.key === "Escape") closeMenu();
        if (event.key === "ArrowRight") setPage(pageIndex + 1);
        if (event.key === "ArrowLeft") setPage(pageIndex - 1);
    });
    setPage(0, false);

    // WhatsApp enquiry
    const enquiryButton = document.getElementById("whatsappEnquiry");
    const customerName = document.getElementById("customerName");
    const projectType = document.getElementById("projectType");
    const projectMessage = document.getElementById("projectMessage");
    const studioWhatsApp = "918638021728";
    if (enquiryButton) {
        enquiryButton.addEventListener("click", () => {
            const name = customerName?.value.trim() || "";
            const service = projectType?.value || "";
            const message = projectMessage?.value.trim() || "";
            if (!name) { alert("Please enter your name."); customerName?.focus(); return; }
            if (!service) { alert("Please select a service."); projectType?.focus(); return; }
            if (!message) { alert("Please describe your project."); projectMessage?.focus(); return; }
            const text = `Hello DC Studio!\n\nMy name is ${name}.\n\nService required: ${service}\n\nProject details:\n${message}\n\nI would like to discuss this project further.`;
            const url = `https://wa.me/${studioWhatsApp}?text=${encodeURIComponent(text)}`;
            window.open(url, "_blank", "noopener,noreferrer");
        });
    }
});
