
/* ==========================================
   DC STUDIO — MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ----------------------------------------
    // FOOTER YEAR
    // ----------------------------------------
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ----------------------------------------
    // MOBILE NAVIGATION
    // ----------------------------------------
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    function closeNav() {
        if (!navToggle || !navMenu) return;

        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");

            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeNav);
        });

        document.addEventListener("click", event => {
            if (
                navMenu.classList.contains("open") &&
                !navMenu.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                closeNav();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) {
                closeNav();
            }
        });
    }


    // ----------------------------------------
    // ROYAL PLATE MENU VIEWER
    // ----------------------------------------
    const menuLightbox = document.getElementById("menuLightbox");
    const menuOpenButton = document.querySelector(".menu-preview-trigger");
    const menuCloseButton = document.querySelector(".menu-lightbox-close");

    const menuPages = menuLightbox
        ? Array.from(menuLightbox.querySelectorAll(".rp-menu-page"))
        : [];

    const previousButton = document.getElementById("menuPrevPage");
    const nextButton = document.getElementById("menuNextPage");
    const pageIndicator = document.getElementById("menuPageIndicator");

    let currentMenuPage = 0;
    let lastFocusedElement = null;

    function updateMenuPage() {
        menuPages.forEach((page, index) => {
            page.hidden = index !== currentMenuPage;
        });

        if (previousButton) {
            previousButton.disabled = currentMenuPage === 0;
        }

        if (nextButton) {
            nextButton.disabled = currentMenuPage === menuPages.length - 1;
        }

        if (pageIndicator) {
            pageIndicator.textContent =
                `PAGE ${currentMenuPage + 1} OF ${menuPages.length}`;
        }
    }

    function openMenu() {
        if (!menuLightbox) return;

        lastFocusedElement = document.activeElement;
        currentMenuPage = 0;
        updateMenuPage();

        menuLightbox.classList.add("open");
        menuLightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");

        if (menuCloseButton) {
            menuCloseButton.focus();
        }
    }

    function closeMenu() {
        if (!menuLightbox) return;

        menuLightbox.classList.remove("open");
        menuLightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    if (menuOpenButton) {
        menuOpenButton.addEventListener("click", openMenu);
    }

    if (menuCloseButton) {
        menuCloseButton.addEventListener("click", closeMenu);
    }

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            if (currentMenuPage > 0) {
                currentMenuPage--;
                updateMenuPage();
            }
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            if (currentMenuPage < menuPages.length - 1) {
                currentMenuPage++;
                updateMenuPage();
            }
        });
    }

    // Close when clicking the dark background
    if (menuLightbox) {
        menuLightbox.addEventListener("click", event => {
            if (event.target === menuLightbox) {
                closeMenu();
            }
        });
    }

    // Keyboard support
    document.addEventListener("keydown", event => {
        if (!menuLightbox || !menuLightbox.classList.contains("open")) {
            return;
        }

        if (event.key === "Escape") {
            closeMenu();
        }

        if (event.key === "ArrowRight" && currentMenuPage < menuPages.length - 1) {
            currentMenuPage++;
            updateMenuPage();
        }

        if (event.key === "ArrowLeft" && currentMenuPage > 0) {
            currentMenuPage--;
            updateMenuPage();
        }
    });


    // ----------------------------------------
    // WHATSAPP ENQUIRY
    // ----------------------------------------
    const enquiryButton = document.getElementById("whatsappEnquiry");
    const customerName = document.getElementById("customerName");
    const projectType = document.getElementById("projectType");
    const projectMessage = document.getElementById("projectMessage");

    // DC Studio WhatsApp number
    const studioWhatsApp = "918638021728";

    if (enquiryButton) {
        enquiryButton.addEventListener("click", () => {

            const name = customerName?.value.trim() || "";
            const service = projectType?.value || "";
            const message = projectMessage?.value.trim() || "";

            if (!name) {
                alert("Please enter your name.");
                customerName?.focus();
                return;
            }

            if (!service) {
                alert("Please select a service.");
                projectType?.focus();
                return;
            }

            if (!message) {
                alert("Please describe your project.");
                projectMessage?.focus();
                return;
            }

            const enquiryText =
`Hello DC Studio!

My name is ${name}.

Service required: ${service}

Project details:
${message}

I would like to discuss this project further.`;

            const whatsappURL =
                `https://wa.me/${studioWhatsApp}?text=${encodeURIComponent(enquiryText)}`;

            window.open(whatsappURL, "_blank", "noopener,noreferrer");
        });
    }

});
