const header = document.querySelector("#site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const currentYear = document.querySelector("#current-year");
const revealItems = document.querySelectorAll("[data-reveal]");
const slider = document.querySelector("[data-testimonial-slider]");
const sliderDots = document.querySelectorAll(".testimonial-dot");
const pageName = document.body?.dataset.page;
const navItems = document.querySelectorAll("[data-nav]");
const whatsappForms = document.querySelectorAll("[data-whatsapp-form]");
const images = document.querySelectorAll("img");
const autoplayVideos = document.querySelectorAll("video[autoplay]");
const openingPosterDeadline = new Date("2026-04-24T23:59:59+05:30");
const openingPosterSrc = "opening.png";

const showOpeningPoster = () => {
  if (!(document.body instanceof HTMLElement)) return;
  if (pageName !== "home") return;
  if (Date.now() > openingPosterDeadline.getTime()) return;

  const overlay = document.createElement("div");
  overlay.className = "opening-poster-modal";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Opening announcement");

  overlay.innerHTML = `
    <div class="opening-poster-card">
      <button type="button" class="opening-poster-close" aria-label="Close opening poster">
        Close
      </button>
      <img
        class="opening-poster-image"
        src="${openingPosterSrc}"
        alt="Keshari Swimming and Fun Point opening poster"
        loading="eager"
        fetchpriority="high"
      >
    </div>
  `;

  const closeButton = overlay.querySelector(".opening-poster-close");
  const handlePosterEscape = (event) => {
    if (event.key === "Escape" && document.body.contains(overlay)) {
      closePoster();
    }
  };

  const closePoster = () => {
    document.body.classList.remove("poster-open");
    window.removeEventListener("keydown", handlePosterEscape);
    overlay.remove();
  };

  closeButton?.addEventListener("click", closePoster);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closePoster();
    }
  });

  document.body.classList.add("poster-open");
  document.body.appendChild(overlay);
  closeButton?.focus();

  window.addEventListener("keydown", handlePosterEscape);
};

const optimizeMediaLoading = () => {
  images.forEach((image) => {
    image.decoding = "async";
  });

  document
    .querySelectorAll(".hero-background, .hero-logo, .hero-poster img, .page-hero-media img")
    .forEach((image) => {
      if (!(image instanceof HTMLImageElement)) return;
      image.loading = "eager";
      image.setAttribute("fetchpriority", "high");
    });

  autoplayVideos.forEach((video) => {
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    if (video.readyState >= 2) {
      tryPlay();
      return;
    }

    video.addEventListener("canplay", tryPlay, { once: true });
    video.load();
  });
};

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

const closeMenu = () => {
  if (!menuToggle || !siteNav) return;
  menuToggle.classList.remove("is-open");
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

const toggleMenu = () => {
  if (!menuToggle || !siteNav) return;
  const isOpen = menuToggle.classList.toggle("is-open");
  siteNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
};

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (pageName) {
  navItems.forEach((link) => {
    link.classList.toggle("is-current", link.dataset.nav === pageName);
  });
}

setHeaderState();
optimizeMediaLoading();
showOpeningPoster();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (menuToggle) {
  menuToggle.addEventListener("click", toggleMenu);
}

if (siteNav) {
  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

document.addEventListener("click", (event) => {
  if (!menuToggle || !siteNav) return;
  if (window.innerWidth >= 960) return;
  if (menuToggle.contains(event.target) || siteNav.contains(event.target)) return;
  closeMenu();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 960) {
    closeMenu();
  }
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observerRef) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observerRef.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (slider) {
  const slides = Array.from(slider.querySelectorAll(".testimonial-slide"));
  let activeIndex = slides.findIndex((slide) => slide.classList.contains("is-active"));
  let autoplayId = null;

  const setActiveSlide = (nextIndex) => {
    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === nextIndex);
    });

    sliderDots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === nextIndex);
    });

    activeIndex = nextIndex;
  };

  const startAutoplay = () => {
    if (slides.length <= 1) return;
    clearInterval(autoplayId);
    autoplayId = window.setInterval(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      setActiveSlide(nextIndex);
    }, 4200);
  };

  sliderDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const nextIndex = Number(dot.dataset.slide);
      if (Number.isNaN(nextIndex)) return;
      setActiveSlide(nextIndex);
      startAutoplay();
    });
  });

  slider.addEventListener("mouseenter", () => clearInterval(autoplayId));
  slider.addEventListener("mouseleave", startAutoplay);
  slider.addEventListener("focusin", () => clearInterval(autoplayId));
  slider.addEventListener("focusout", startAutoplay);

  if (activeIndex < 0) {
    activeIndex = 0;
    setActiveSlide(activeIndex);
  }

  startAutoplay();
}

whatsappForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const messageLines = [];
    const formTitle = form.dataset.formTitle;

    if (formTitle) {
      messageLines.push(formTitle);
      messageLines.push("");
    }

    Array.from(form.elements).forEach((field) => {
      if (!(field instanceof HTMLElement)) return;
      if (!("name" in field) || !field.name) return;
      if ("type" in field && (field.type === "submit" || field.type === "button")) return;
      if (!("value" in field)) return;

      const value = String(field.value).trim();
      if (!value) return;

      const label = field.dataset.label || field.name;
      messageLines.push(`${label}: ${value}`);
    });

    const message = encodeURIComponent(messageLines.join("\n"));
    const target = form.dataset.whatsapp || "918059838333";
    window.open(`https://wa.me/${target}?text=${message}`, "_blank", "noopener");
  });
});
