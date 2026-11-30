/* ===== Rhandel Valdez – Portfolio interactions ===== */
(function () {
  "use strict";

  /* ---------- Theme toggle (remembers choice) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", savedTheme || (prefersDark ? "dark" : "light"));
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- Typing effect ---------- */
  const roles = [
    "Client Operations Specialist",
    "Virtual Assistant & Bookkeeper",
    "Order Management Expert",
    "Technical Support Professional",
  ];
  const typedEl = document.getElementById("typed");
  let roleIdx = 0, charIdx = 0, deleting = false;
  function type() {
    const current = roles[roleIdx];
    typedEl.textContent = deleting ? current.slice(0, --charIdx) : current.slice(0, ++charIdx);
    let delay = deleting ? 45 : 85;
    if (!deleting && charIdx === current.length) { delay = 1800; deleting = true; }
    else if (deleting && charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();

  /* ---------- Scroll: progress bar, navbar shadow, back-to-top, active link ---------- */
  const progressBar = document.getElementById("progressBar");
  const navbar = document.getElementById("navbar");
  const toTop = document.getElementById("toTop");
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...navLinks.querySelectorAll("a")];

  function onScroll() {
    const scrollTop = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docH > 0 ? (scrollTop / docH) * 100 : 0) + "%";
    navbar.classList.toggle("scrolled", scrollTop > 10);
    toTop.classList.toggle("show", scrollTop > 500);

    let currentId = "";
    sections.forEach((s) => { if (scrollTop >= s.offsetTop - 120) currentId = s.id; });
    links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + currentId));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.count, suffix = el.dataset.suffix || "";
      let n = 0;
      const step = () => { n = Math.min(n + 1, target); el.textContent = n + suffix; if (n < target) setTimeout(step, 180); };
      step();
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => counterObs.observe(c));

  /* ---------- Experience tabs ---------- */
  const tabs = document.querySelectorAll(".exp-tab");
  const panels = document.querySelectorAll(".exp-panel");
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      document.getElementById(tab.dataset.tab).classList.add("active");
    })
  );

  /* ---------- Skills: filter + animate bars ---------- */
  const skillsGrid = document.getElementById("skillsGrid");
  const skills = skillsGrid.querySelectorAll(".skill");
  document.querySelectorAll("#skillFilters .filter").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll("#skillFilters .filter").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.filter;
      skills.forEach((s) => s.classList.toggle("hide", f !== "all" && s.dataset.cat !== f));
    })
  );
  const barsObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { skillsGrid.classList.add("animate"); barsObs.disconnect(); } });
  }, { threshold: 0.2 });
  barsObs.observe(skillsGrid);

  /* ---------- Contact form (mailto, no backend needed) ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let valid = true;
    [["name", name], ["email", email], ["message", message]].forEach(([field, val]) => {
      const bad = !val || (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
      form[field].classList.toggle("error", bad);
      if (bad) valid = false;
    });
    if (!valid) {
      note.textContent = "Please fill in all fields with a valid email address.";
      note.className = "form-note err";
      return;
    }
    const subject = encodeURIComponent("Inquiry from " + name + " via your portfolio");
    const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
    window.location.href = "mailto:rhandel.valdez@gmail.com?subject=" + subject + "&body=" + body;
    note.textContent = "Opening your email app… Thank you, " + name + "!";
    note.className = "form-note ok";
    form.reset();
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
