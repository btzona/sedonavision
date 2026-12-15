(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll("[data-slide]"));
  const dialog = document.querySelector("[data-lightbox]");
  const viewer = dialog ? dialog.querySelector("[data-lightbox-img]") : null;
  const captionEl = dialog ? dialog.querySelector("[data-lightbox-caption]") : null;
  const countEl = dialog ? dialog.querySelector("[data-lightbox-count]") : null;
  let current = 0;
  let lastOpener = null;
  let swipeStartX = null;

  function captionFor(slide) {
    const kicker = slide.querySelector(".kicker");
    const body = slide.querySelector(".cap-body");
    if (kicker && body) {
      return kicker.textContent.trim() + " — " + body.textContent.trim();
    }
    const caption = slide.querySelector("figcaption");
    return caption ? caption.textContent.trim() : "";
  }

  function show(index) {
    if (!slides.length || !viewer) return;
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    const img = slide.querySelector("img");
    const src = img.getAttribute("src");
    const alt = img.getAttribute("alt") || "";
    const caption = captionFor(slide);

    if (captionEl) captionEl.textContent = caption;
    if (countEl) countEl.textContent = current + 1 + " / " + slides.length;
    dialog.setAttribute(
      "aria-label",
      "Photograph " + (current + 1) + " of " + slides.length + ". " + caption
    );

    viewer.alt = alt;
    viewer.style.opacity = "1";
    if (viewer.getAttribute("src") !== src) viewer.src = src;
  }

  function openAt(index, opener) {
    if (!dialog || !slides.length) return;
    lastOpener = opener || null;
    show(index);
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    const closeBtn = dialog.querySelector("[data-lightbox-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
  }

  if (dialog && slides.length) {
    document.querySelectorAll("[data-slide] button, [data-open]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const slide = btn.closest("[data-slide]");
        const index = slide
          ? slides.indexOf(slide)
          : Number(btn.getAttribute("data-open"));
        if (!Number.isInteger(index) || index < 0) return;
        openAt(index, btn);
      });
    });

    dialog.querySelector("[data-prev]").addEventListener("click", function () {
      show(current - 1);
    });
    dialog.querySelector("[data-next]").addEventListener("click", function () {
      show(current + 1);
    });
    dialog.querySelector("[data-lightbox-close]").addEventListener("click", closeLightbox);

    dialog.addEventListener("click", function (event) {
      const target = event.target;
      if (
        target === dialog ||
        (target.classList &&
          (target.classList.contains("lightbox-stage") ||
            target.classList.contains("lightbox-bar")))
      ) {
        closeLightbox();
      }
    });

    dialog.addEventListener("close", function () {
      if (lastOpener && typeof lastOpener.focus === "function") lastOpener.focus();
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        show(current + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(current - 1);
      }
    });

    dialog.addEventListener("pointerdown", function (event) {
      if (event.button !== 0) return;
      swipeStartX = event.clientX;
    });
    dialog.addEventListener("pointerup", function (event) {
      if (swipeStartX === null) return;
      const delta = event.clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(delta) < 48) return;
      if (event.target.closest && event.target.closest("button")) return;
      show(delta < 0 ? current + 1 : current - 1);
    });
    dialog.addEventListener("pointercancel", function () {
      swipeStartX = null;
    });
  }

  const frame = document.querySelector("[data-map-frame]");
  const mapSources = {
    map: "https://maps.google.com/maps?q=350+Cross+Creek+Circle,+Sedona,+AZ+86336&t=&z=14&ie=UTF8&iwloc=&output=embed",
    satellite:
      "https://maps.google.com/maps?q=350+Cross+Creek+Circle,+Sedona,+AZ+86336&t=k&z=14&ie=UTF8&iwloc=&output=embed",
  };
  document.querySelectorAll("[data-map-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const type = btn.getAttribute("data-map-type");
      if (!frame || !mapSources[type]) return;
      if (frame.getAttribute("src") !== mapSources[type]) frame.src = mapSources[type];
      document.querySelectorAll("[data-map-type]").forEach(function (other) {
        const on = other === btn;
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
    });
  });

  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
    document.querySelectorAll(".site-header a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open") && !dialog.open) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  if (nav) {
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const updateCurrent = function () {
      const line = 150;
      let currentId = "";
      links.forEach(function (link) {
        const section = document.querySelector(link.getAttribute("href"));
        if (!section) return;
        if (section.getBoundingClientRect().top <= line) currentId = section.id;
      });
      links.forEach(function (link) {
        const on = currentId !== "" && link.getAttribute("href") === "#" + currentId;
        link.classList.toggle("is-current", on);
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    updateCurrent();
    window.addEventListener("scroll", updateCurrent, { passive: true });
  }
})();
