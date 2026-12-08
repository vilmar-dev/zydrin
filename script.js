
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");

    menuToggle.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("show")
    );
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ========================================
// 2. DARK MODE
// ========================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );
});


// ========================================
// 3. BLOG SEARCH
// ========================================

const searchInput = document.getElementById("searchInput");
const blogCards = document.querySelectorAll("#blogGrid .blog-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {
    const searchValue =
        searchInput.value.toLowerCase().trim();

    let visibleCards = 0;

    blogCards.forEach(function (card) {
        const cardText = card.textContent.toLowerCase();
        const searchData =
            card.getAttribute("data-search") || "";

        const matches =
            cardText.includes(searchValue) ||
            searchData.toLowerCase().includes(searchValue);

        card.style.display = matches ? "" : "none";

        if (matches) {
            visibleCards++;
        }
    });

    noResults.hidden = visibleCards !== 0;
});


// ========================================
// 4. CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent =
            "Please complete all fields.";

        return;
    }

    formMessage.textContent =
        "Thank you, " + name +
        "! Your message was entered successfully.";

    contactForm.reset();
});


// ========================================
// 5. BACK TO TOP BUTTON
// ========================================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 350) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ========================================
// 6. ACTIVE NAVIGATION LINK
// ========================================

const sections =
    document.querySelectorAll("main section");

const navigationLinks =
    document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop =
            section.offsetTop - 150;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navigationLinks.forEach(function (link) {
        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();


// ========================================
// 7. SCROLL REVEAL ANIMATIONS
// ========================================

// Automatically add animation classes to sections and cards.

const animatedElements = document.querySelectorAll(
    ".section-heading, .blog-card, " +
    ".reflection-content, .about-image, " +
    ".about-content, .contact-item, .contact-form"
);

animatedElements.forEach(function (element) {
    element.classList.add("reveal");
});

// Detect when elements enter the screen.

const observer = new IntersectionObserver(
    function (entries, observerInstance) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Stop observing after the animation.
                observerInstance.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

// Start observing all animated elements.

animatedElements.forEach(function (element) {
    observer.observe(element);
});


// ========================================
// 8. AUTOMATIC FOOTER YEAR
// ========================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();
