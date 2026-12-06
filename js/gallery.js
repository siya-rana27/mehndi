
/* =========================================
   SIYA'S MEHNDI ART
   Gallery JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // =========================================
    // 1. SELECT ELEMENTS
    // =========================================

    const galleryGrid = document.querySelector(".gallery-grid");

    if (!galleryGrid) return;

    const galleryItems = Array.from(
        galleryGrid.querySelectorAll(".gallery-item")
    );

    const filterButtons = document.querySelectorAll(
        ".gallery-filter"
    );

    const lightbox = document.querySelector(".gallery-lightbox");
    const lightboxImage = lightbox?.querySelector(".lightbox-image");
    const lightboxCaption = lightbox?.querySelector(".lightbox-caption");
    const lightboxClose = lightbox?.querySelector(".lightbox-close");
    const lightboxPrev = lightbox?.querySelector(".lightbox-prev");
    const lightboxNext = lightbox?.querySelector(".lightbox-next");

    let visibleItems = [];
    let currentImageIndex = 0;
    let lastFocusedElement = null;

    // =========================================
    // 2. GALLERY FILTERING
    // =========================================

    function updateVisibleItems() {
        visibleItems = galleryItems.filter((item) => {
            return !item.classList.contains("hidden");
        });
    }

    function filterGallery(category) {
        galleryItems.forEach((item) => {
            const itemCategory = item.dataset.category || "all";

            const shouldShow =
                category === "all" ||
                itemCategory === category;

            item.classList.toggle("hidden", !shouldShow);

            if (shouldShow) {
                item.setAttribute("aria-hidden", "false");
            } else {
                item.setAttribute("aria-hidden", "true");
            }
        });

        updateVisibleItems();
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const category = button.dataset.filter || "all";

            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;

                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            filterGallery(category);
        });
    });

    // =========================================
    // 3. LIGHTBOX IMAGE DATA
    // =========================================

    function getImageData(item) {
        const image = item.querySelector("img");

        if (!image) return null;

        return {
            src: image.dataset.full || image.currentSrc || image.src,
            alt: image.alt || "Mehendi artwork by Siya",
            caption:
                item.dataset.caption ||
                image.dataset.caption ||
                image.alt ||
                "Beautiful mehendi artwork"
        };
    }

    // =========================================
    // 4. OPEN LIGHTBOX
    // =========================================

    function openLightbox(index) {
        if (!lightbox || !lightboxImage) return;

        const item = visibleItems[index];

        if (!item) return;

        const imageData = getImageData(item);

        if (!imageData) return;

        currentImageIndex = index;
        lastFocusedElement = document.activeElement;

        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.alt;

        if (lightboxCaption) {
            lightboxCaption.textContent = imageData.caption;
        }

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        if (lightboxClose) {
            lightboxClose.focus();
        }

        updateLightboxButtons();
    }

    // =========================================
    // 5. CLOSE LIGHTBOX
    // =========================================

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

        if (lightboxImage) {
            lightboxImage.src = "";
        }

        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    // =========================================
    // 6. UPDATE LIGHTBOX NAVIGATION
    // =========================================

    function updateLightboxButtons() {
        const hasMultipleImages = visibleItems.length > 1;

        if (lightboxPrev) {
            lightboxPrev.hidden = !hasMultipleImages;
        }

        if (lightboxNext) {
            lightboxNext.hidden = !hasMultipleImages;
        }
    }

    // =========================================
    // 7. SHOW NEXT IMAGE
    // =========================================

    function showNextImage() {
        if (visibleItems.length <= 1) return;

        currentImageIndex =
            (currentImageIndex + 1) % visibleItems.length;

        updateLightboxImage();
    }

    // =========================================
    // 8. SHOW PREVIOUS IMAGE
    // =========================================

    function showPreviousImage() {
        if (visibleItems.length <= 1) return;

        currentImageIndex =
            (currentImageIndex - 1 + visibleItems.length) %
            visibleItems.length;

        updateLightboxImage();
    }

    // =========================================
    // 9. UPDATE LIGHTBOX CONTENT
    // =========================================

    function updateLightboxImage() {
        if (!lightboxImage) return;

        const item = visibleItems[currentImageIndex];

        if (!item) return;

        const imageData = getImageData(item);

        if (!imageData) return;

        lightboxImage.src = imageData.src;
        lightboxImage.alt = imageData.alt;

        if (lightboxCaption) {
            lightboxCaption.textContent = imageData.caption;
        }
    }

    // =========================================
    // 10. GALLERY ITEM CLICK EVENTS
    // =========================================

    galleryItems.forEach((item) => {
        const image = item.querySelector("img");

        item.addEventListener("click", () => {
            updateVisibleItems();

            const index = visibleItems.indexOf(item);

            if (index !== -1) {
                openLightbox(index);
            }
        });

        // Keyboard accessibility
        if (!item.hasAttribute("tabindex")) {
            item.setAttribute("tabindex", "0");
        }

        item.addEventListener("keydown", (event) => {
            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();
                item.click();
            }
        });

        if (image) {
            item.setAttribute("role", "button");

            item.setAttribute(
                "aria-label",
                `View ${image.alt || "mehendi artwork"}`
            );
        }
    });

    // =========================================
    // 11. LIGHTBOX BUTTON EVENTS
    // =========================================

    lightboxClose?.addEventListener("click", closeLightbox);

    lightboxNext?.addEventListener("click", showNextImage);

    lightboxPrev?.addEventListener("click", showPreviousImage);

    // Close when clicking the lightbox background
    lightbox?.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // =========================================
    // 12. KEYBOARD NAVIGATION
    // =========================================

    document.addEventListener("keydown", (event) => {
        if (!lightbox?.classList.contains("active")) return;

        switch (event.key) {
            case "Escape":
                closeLightbox();
                break;

            case "ArrowRight":
                showNextImage();
                break;

            case "ArrowLeft":
                showPreviousImage();
                break;
        }
    });

    // =========================================
    // 13. INITIALIZE GALLERY
    // =========================================

    filterGallery("all");

    filterButtons.forEach((button) => {
        const isDefault =
            (button.dataset.filter || "all") === "all";

        button.classList.toggle("active", isDefault);
        button.setAttribute("aria-pressed", String(isDefault));
    });

});
