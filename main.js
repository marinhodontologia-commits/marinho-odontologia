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

/* ==========================================================
   Google Ads — rastreamento de conversões
   Preencha os 3 valores abaixo com os dados da conta da clínica.
   Enquanto GADS_ID estiver vazio, nada é carregado.
   ========================================================== */
const GADS_ID = "AW-18573085101";
const CONV_WHATSAPP = "oagoCKKw08IdEK2Tq5hF"; // conversão "Clique no WhatsApp"
const CONV_TELEFONE = "knH0CKWw08IdEK2Tq5hF"; // conversão "Clique no telefone"
const GA4_ID = "G-TTL7SCL54M";   // Google Analytics 4
const CONV_LIGACAO = "-DCeCMiq28IdEK2Tq5hF"; // conversão "Ligação ((61) 99808-0308)"
const TELEFONE_SITE = "(61) 99808-0308";

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

if (GADS_ID) {
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GADS_ID;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", GADS_ID);
  if (GA4_ID) gtag("config", GA4_ID);

  // Ligações vindas do site: para quem chegou por um anúncio, o Google troca o
  // número exibido por um número de encaminhamento e conta a ligação.
  if (CONV_LIGACAO) {
    gtag("config", GADS_ID + "/" + CONV_LIGACAO, { phone_conversion_number: TELEFONE_SITE });
    const trocarLinks = (formatado, numero) => {
      document.querySelectorAll('a[href^="tel:"]').forEach((a) => { a.href = "tel:" + numero; });
    };
    const aguardarGoogle = (tentativa = 0) => {
      if (window._googWcmGet) window._googWcmGet(trocarLinks, TELEFONE_SITE);
      else if (tentativa < 20) setTimeout(() => aguardarGoogle(tentativa + 1), 500);
    };
    aguardarGoogle();
  }

  const conversao = (rotulo) => {
    if (rotulo) gtag("event", "conversion", { send_to: GADS_ID + "/" + rotulo });
  };
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    if (link.hasAttribute("data-whatsapp") || link.href.includes("wa.me/")) conversao(CONV_WHATSAPP);
    else if (link.href.startsWith("tel:")) conversao(CONV_TELEFONE);
  });
}
