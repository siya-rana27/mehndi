
/* =========================================
   SIYA'S MEHNDI ART
   Main JavaScript File
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // =========================================
    // 1. SELECT ELEMENTS
    // =========================================

    const header = document.querySelector(".site-header");
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    const backToTop = document.querySelector(".back-to-top");

    const navLinks = document.querySelectorAll(
        '.main-nav a[href^="#"]'
    );

    const revealElements = document.querySelectorAll(
        ".reveal, [data-reveal]"
    );

    // =========================================
    // 2. MOBILE NAVIGATION
    // =========================================

    function closeMobileMenu() {
        if (!menuToggle || !mainNav) return;

        menuToggle.classList.remove("active");
        mainNav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    if (menuToggle && mainNav) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));

            document.body.classList.toggle("menu-open", isOpen);
        });

        // Close menu after clicking a navigation link
        navLinks.forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        // Close menu when clicking outside it
        document.addEventListener("click", (event) => {
            const clickedInsideMenu =
                mainNav.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                closeMobileMenu();
            }
        });

        // Close menu with Escape key
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        // Close mobile menu when returning to desktop layout
        window.addEventListener("resize", () => {
            if (window.innerWidth > 992) {
                closeMobileMenu();
            }
        });
    }

    // =========================================
    // 3. STICKY HEADER EFFECT
    // =========================================

    function handleHeaderScroll() {
        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );
    }

    // =========================================
    // 4. BACK TO TOP BUTTON
    // =========================================

    function handleBackToTop() {
        if (!backToTop) return;

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );
    }

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // =========================================
    // 5. SCROLL REVEAL ANIMATIONS
    // =========================================

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach((element) => {
            element.classList.add("revealed");
        });
    }

    // =========================================
    // 6. ACTIVE NAVIGATION LINK
    // =========================================

    const sections = document.querySelectorAll(
        "section[id]"
    );

    function updateActiveNavigation() {
        let currentSection = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            const targetId = link
                .getAttribute("href")
                .substring(1);

            link.classList.toggle(
                "active",
                targetId === currentSection
            );
        });
    }

    // =========================================
    // 7. SMOOTH SCROLLING
    // =========================================

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                const headerHeight = header
                    ? header.offsetHeight
                    : 0;

                const targetPosition =
                    targetElement.getBoundingClientRect().top +
                    window.scrollY -
                    headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // =========================================
    // 8. FOOTER CURRENT YEAR
    // =========================================

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // =========================================
    // 9. SCROLL EVENT HANDLER
    // =========================================

    let scrollTicking = false;

    function handleScroll() {
        if (scrollTicking) return;

        scrollTicking = true;

        window.requestAnimationFrame(() => {
            handleHeaderScroll();
            handleBackToTop();
            updateActiveNavigation();

            scrollTicking = false;
        });
    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    // Set correct initial states
    handleHeaderScroll();
    handleBackToTop();
    updateActiveNavigation();

});
