
// ============================
// MOBILE NAVBAR
// ============================

const menuToggle = document.getElementById("menu-toggle");
const navLink = document.getElementById("nav-link");

if (menuToggle && navLink) {

    menuToggle.addEventListener("click", function () {

        navLink.classList.toggle("active");

        const isOpen = navLink.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking a link

    navLink.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLink.classList.remove("active");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// ============================
// CONTACT FORM - WHATSAPP
// ============================

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const email = document.getElementById("customer-email").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const message = document.getElementById("customer-message").value.trim();

        if (!name || !email || !phone || !message) {

            formMessage.textContent = "Please fill in all the fields.";

            return;

        }

        const whatsappNumber = "918264367503";

        const whatsappMessage =
            `Hello Sweet Crumbs!

Name: ${name}
Email: ${email}
Phone: ${phone}

Message: ${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        formMessage.textContent = "Opening WhatsApp...";

        window.open(whatsappURL, "_blank");

        contactForm.reset();

    });

}



// Gallery Category Filter

const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryCards = document.querySelectorAll(".gallery-card");

galleryFilters.forEach((button) => {

    button.addEventListener("click", () => {

        galleryFilters.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        galleryCards.forEach((card) => {

            if (
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
