document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuButton = document.querySelector(".menu-button");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            navigation.classList.toggle("open");
        });
    }

    // Automatically update copyright year
    document.querySelectorAll("[data-year]").forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

    // Interactive service photo galleries
    document.querySelectorAll(".service-toggle").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".service-card");
            const gallery = card.querySelector(".service-gallery");
            const isOpening = gallery.hidden;

            // Close all other galleries
            document.querySelectorAll(".service-gallery").forEach(function (item) {
                item.hidden = true;
            });

            document.querySelectorAll(".service-toggle").forEach(function (item) {
                item.setAttribute("aria-expanded", "false");
                item.querySelector(".gallery-label").textContent = "View Photos +";
            });

            // Open selected gallery
            if (isOpening) {
                gallery.hidden = false;
                button.setAttribute("aria-expanded", "true");
                button.querySelector(".gallery-label").textContent = "Hide Photos −";
            }

        });

    });

    // Click-to-enlarge service photos
    const imageModal = document.getElementById("image-modal");
    const expandedImage = document.getElementById("expanded-image");
    const closeImageButton = document.querySelector(".image-modal-close");

    // Only run if the image viewer exists on this page
    if (imageModal && expandedImage && closeImageButton) {

        // Open enlarged image
        document.querySelectorAll(".service-gallery img").forEach(function (image) {

            image.addEventListener("click", function () {

                expandedImage.src = image.src;
                expandedImage.alt = image.alt;

                imageModal.classList.add("active");
                imageModal.setAttribute("aria-hidden", "false");

            });

        });

        // Close image viewer
        function closeImageModal() {

            imageModal.classList.remove("active");
            imageModal.setAttribute("aria-hidden", "true");

            expandedImage.src = "";

        }

        // Close button
        closeImageButton.addEventListener("click", closeImageModal);

        // Close when clicking outside image
        imageModal.addEventListener("click", function (event) {

            if (event.target === imageModal) {
                closeImageModal();
            }

        });

        // Close with Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape" && imageModal.classList.contains("active")) {
                closeImageModal();
            }

        });

    }

});