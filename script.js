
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
// WEB3FORMS SUBMISSIONS
// ============================

const WEB3FORMS_ACCESS_KEY = "4e3b4e43-c0a9-4169-9c43-4851b349f9b3";

function setupWeb3FormsSubmission(form, status, successMessage) {

    if (!form || !status) {
        return;
    }

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const formData = new FormData(form);

        formData.set("access_key", WEB3FORMS_ACCESS_KEY);
        formData.set(
            "subject",
            form.id === "sweet-contact-form"
                ? "New cake order request - Sweet Crumbs"
                : "New contact message - Sweet Crumbs"
        );
        status.textContent = "Sending...";

        if (submitButton) {
            submitButton.disabled = true;
        }

        try {

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Web3Forms submission failed.");
            }

            form.reset();
            status.textContent = successMessage;

        } catch (error) {

            console.error("Web3Forms submission failed:", error);
            status.textContent = "Sorry, your request could not be sent. Please try again.";

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
            }

        }

    });

}

setupWeb3FormsSubmission(
    document.getElementById("contact-form"),
    document.getElementById("form-message"),
    "Thank you! Your message has been sent."
);

const orderForm = document.getElementById("sweet-contact-form");

setupWeb3FormsSubmission(
    orderForm,
    orderForm ? orderForm.querySelector(".form-note") : null,
    "Thank you! Your order request has been sent."
);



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
