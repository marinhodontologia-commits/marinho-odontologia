/* ==========================================================
   Marinho Odontologia & Estética — scripts
   ========================================================== */

// WhatsApp da clínica (DDI + DDD + número, só dígitos)
const WHATSAPP = "5561998080308";

/* ---- Imagens: usa a cópia local em /assets; se ainda não existir,
        carrega a do site atual (atributo data-remote) ---- */
document.querySelectorAll("img[data-remote]").forEach((img) => {
  const fallback = () => {
    if (img.dataset.remote && img.src !== img.dataset.remote) img.src = img.dataset.remote;
  };
  if (img.complete && img.naturalWidth === 0) fallback();
  img.addEventListener("error", fallback, { once: true });
});

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");

  /* ---- Header muda de cor ao rolar ---- */
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Menu mobile ---- */
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  header.querySelectorAll(".nav a").forEach((a) =>
    a.addEventListener("click", () => {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---- Links de WhatsApp ---- */
  document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    const msg = a.dataset.whatsapp;
    a.href = `https://wa.me/${WHATSAPP}` + (msg ? `?text=${encodeURIComponent(msg)}` : "");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---- Animação ao rolar ---- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("visible"));
  }
});
