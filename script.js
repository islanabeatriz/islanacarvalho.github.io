document.documentElement.classList.add("js");

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Tema claro/escuro */
document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const current =
    root.dataset.theme ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

/* Menu mobile */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
menuToggle?.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* Borda do header ao rolar */
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Animação do "test runner" no hero */
const lines = document.querySelectorAll("#runner-body .r-line");
if (reduceMotion) {
  lines.forEach(l => l.classList.add("show"));
} else {
  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add("show"), 350 + i * (i === lines.length - 1 ? 380 : 300));
  });
}

/* Reveal ao rolar + link ativo no menu */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach(el => io.observe(el));

  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));
} else {
  reveals.forEach(el => el.classList.add("visible"));
}

/* Copiar email */
document.querySelectorAll("[data-copy]").forEach(btn => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copiado ✓";
      btn.classList.add("copied");
      setTimeout(() => { btn.textContent = "Copiar"; btn.classList.remove("copied"); }, 1800);
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});

/* Ano no rodapé */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
