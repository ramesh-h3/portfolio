"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const body = document.body;
  const themeButton = document.querySelector("#theme-toggle");
  const menuButton = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#nav-links");
  const navLinks = [...document.querySelectorAll("#nav-links a")];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const header = document.querySelector("#site-header");
  const progress = document.querySelector("#scroll-progress");
  const backToTop = document.querySelector("#back-to-top");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = window.matchMedia("(min-width: 761px)");

  body.classList.add("js-ready");
  document.querySelector("#year").textContent = String(new Date().getFullYear());

  // Theme preference, persisted when localStorage is available.
  const themeKey = "ramesh-portfolio-theme";
  const readTheme = () => {
    try { return localStorage.getItem(themeKey); } catch { return null; }
  };
  const saveTheme = theme => {
    try { localStorage.setItem(themeKey, theme); } catch { /* Storage is optional. */ }
  };
  const setTheme = theme => {
    const isLight = theme === "light";
    root.dataset.theme = isLight ? "light" : "dark";
    themeButton.setAttribute("aria-pressed", String(isLight));
    themeButton.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    themeButton.firstElementChild.textContent = isLight ? "☾" : "☀";
    document.querySelector('meta[name="theme-color"]').content = isLight ? "#f8fafc" : "#101622";
  };
  setTheme(readTheme() === "light" ? "light" : "dark");
  themeButton.hidden = false;
  themeButton.addEventListener("click", () => {
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(theme);
    saveTheme(theme);
  });

  // Responsive navigation with keyboard and outside-click support.
  menuButton.hidden = false;
  const closeMenu = (focus = false) => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    if (focus) menuButton.focus();
  };
  menuButton.addEventListener("click", () => {
    if (nav.classList.contains("open")) {
      closeMenu();
    } else {
      nav.classList.add("open");
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
    }
  });
  navLinks.forEach(link => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) closeMenu(true);
  });
  document.addEventListener("click", event => {
    if (nav.classList.contains("open") && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  desktop.addEventListener("change", event => { if (event.matches) closeMenu(); });

  // Highlight the current section, update the reading progress bar,
  // and show the return-to-top button once the visitor scrolls.
  let queued = false;
  const updateScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = "scaleX(" + (maxScroll ? Math.min(1, scrollY / maxScroll) : 0) + ")";
    backToTop.hidden = scrollY < 450;
    let current = sections[0]?.id;
    const offset = header.offsetHeight + 100;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) current = section.id;
    }
    if (maxScroll > 0 && scrollY > maxScroll - 24) current = sections.at(-1)?.id;
    navLinks.forEach(link => {
      if (link.getAttribute("href") === "#" + current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    queued = false;
  };
  const scheduleScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateScroll);
    }
  };
  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll);
  updateScroll();
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    document.querySelector(".brand").focus({ preventScroll: true });
  });

  // Project filtering. Buttons are shown only when JavaScript is active.
  const filters = document.querySelector("#project-filters");
  const filterButtons = [...filters.querySelectorAll("[data-filter]")];
  const projects = [...document.querySelectorAll(".project-card")];
  const filterStatus = document.querySelector("#filter-status");
  const applyFilter = value => {
    let count = 0;
    projects.forEach(project => {
      const show = value === "all" || project.dataset.category === value;
      project.hidden = !show;
      if (show) {
        count++;
        project.classList.add("visible");
      }
    });
    filterButtons.forEach(button => {
      const active = button.dataset.filter === value;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    filterStatus.textContent = count + (count === 1 ? " project" : " projects");
    scheduleScroll();
  };
  filters.hidden = false;
  filterStatus.textContent = projects.length + " projects";
  filterButtons.forEach(button => button.addEventListener("click", () => applyFilter(button.dataset.filter)));

  // Reveal content gently, without requiring animation or leaving it
  // invisible if IntersectionObserver is unavailable.
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const revealItems = [...document.querySelectorAll(".reveal")];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    body.classList.add("motion-ready");
    revealItems.forEach(item => observer.observe(item));
    reducedMotion.addEventListener("change", event => {
      if (event.matches) {
        body.classList.remove("motion-ready");
        observer.disconnect();
      }
    });
  }

  // If the original ExpenseTrack screenshot is present, show it.
  // Otherwise keep the clearly illustrative dashboard artwork.
  document.querySelectorAll(".project-screenshot[data-src]").forEach(img => {
    const fallback = img.parentElement.querySelector(".visual-fallback");
    const testImage = new Image();
    testImage.addEventListener("load", () => {
      img.src = testImage.src;
      img.hidden = false;
      if (fallback) fallback.hidden = true;
    }, { once: true });
    testImage.addEventListener("error", () => { img.hidden = true; }, { once: true });
    testImage.src = img.dataset.src;
  });

  // Copy contact email. If clipboard access fails, the mailto link remains
  // available and the visitor can select the address manually.
  const copy = document.querySelector("#copy-email");
  const copyStatus = document.querySelector("#copy-status");
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(copy.dataset.email);
      copyStatus.textContent = "Email copied!";
    } catch {
      copyStatus.textContent = "Copy the email address manually from the link above.";
    }
  });
});
