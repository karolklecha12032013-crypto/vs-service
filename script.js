
// ANIMACJE ELEMENTÓW

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".service-card, .why-card, .gallery-item, .contact-card"
).forEach((element) => {
    element.classList.add("hidden");
    observer.observe(element);
});


// POWRÓT NA GÓRĘ

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// OBSŁUGA FORMULARZA

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Uzupełnij wszystkie pola!");
            return;
        }

        alert("Dziękujemy za wiadomość! Formularz działa poprawnie.");

        contactForm.reset();
    });
}


// AKTYWNA SEKCJA MENU

const sections = document.querySelectorAll(
    "#home, #about, #services, #gallery, #contact"
);

const navLinks = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});


// MENU MOBILNE

const menuToggle = document.querySelector(".menu-toggle");
const mobileNavLinks = document.querySelector(".nav-links");

if (menuToggle && mobileNavLinks) {
    menuToggle.addEventListener("click", function() {
        const isOpen = mobileNavLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mobileNavLinks.addEventListener("click", function(event) {
        if (event.target.closest("a")) {
            mobileNavLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        }
    });
}
