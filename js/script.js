"use strict";

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navbar = document.querySelector(".navbar");

const mobileScreen = window.matchMedia("(max-width: 640px)");

function setMenu(open) {
    navLinks.classList.toggle("is-open", open);

    menuToggle.setAttribute(
        "aria-expanded",
        String(open)
    );

    menuToggle.textContent = open ? "Close ×" : "Menu ☰";
}

if (menuToggle && navLinks && navbar) {

    menuToggle.hidden = false;

    document.documentElement.classList.add("menu-ready");

    menuToggle.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenu(!isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            if (mobileScreen.matches) {
                const target = document.getElementById(
                    link.hash.slice(1)
                );

                setMenu(false);

                if (target) {
                    target.setAttribute("tabindex", "-1");
                    target.focus({ preventScroll: true });
                }
            }

        });

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("is-open")
        ) {
            setMenu(false);
            menuToggle.focus();
        }

    });

    document.addEventListener("click", event => {

        if (!navbar.contains(event.target)) {
            setMenu(false);
        }

    });

    mobileScreen.addEventListener("change", () => {
        setMenu(false);
    });

}

const navigationLinks = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]')
);

const sections = Array.from(
    document.querySelectorAll("main section[id]")
).filter(section =>
    navigationLinks.some(
        link => link.hash === `#${section.id}`
    )
);

function updateActiveSection() {

    let currentSection = sections[0]?.id;

    const header = document.querySelector(".header");

    const stickyHeader =
        header &&
        getComputedStyle(header).position === "sticky";

    const offset = stickyHeader
        ? header.offsetHeight + 24
        : 24;

    sections.forEach(section => {

        if (section.getBoundingClientRect().top <= offset) {
            currentSection = section.id;
        }

    });

    const nearBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

    if (nearBottom && sections.length) {
        currentSection = sections[sections.length - 1].id;
    }

    navigationLinks.forEach(link => {

        const active =
            link.hash === `#${currentSection}`;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveSection,
    { passive: true }
);

window.addEventListener("resize", updateActiveSection);
window.addEventListener("load", updateActiveSection);

updateActiveSection();

const filters = document.getElementById("project-filters");

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(
    ".project-card[data-category]"
);

const filterStatus = document.getElementById("filter-status");

if (filters && filterStatus) {

    filters.hidden = false;
    filterStatus.hidden = false;

    filterStatus.textContent =
        `${projectCards.length} projects`;

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            let visibleCount = 0;

            filterButtons.forEach(item => {
                const active = item === button;

                item.classList.toggle("active", active);

                item.setAttribute(
                    "aria-pressed",
                    String(active)
                );
            });

            projectCards.forEach(card => {

                const category = card.dataset.category;

                const show =
                    selectedFilter === "all" ||
                    selectedFilter === category;

                card.hidden = !show;

                if (show) {
                    visibleCount++;
                }

            });

            filterStatus.textContent =
                `${visibleCount} matching projects`;

            updateActiveSection();

        });

    });

}

const animatedElements = document.querySelectorAll(
    ".skill-card, " +
    ".project-card, " +
    ".experience-card, " +
    ".education-card"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-in");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });

}

const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    function updateBackToTop() {
        backToTop.hidden = window.scrollY < 400;
    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    backToTop.addEventListener("click", () => {

        const homeHeading = document.querySelector("#home h1");

        if (homeHeading) {
            homeHeading.setAttribute("tabindex", "-1");
            homeHeading.focus({ preventScroll: true });
        }

        window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? "instant" : "smooth"
        });

    });

    updateBackToTop();

}

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

