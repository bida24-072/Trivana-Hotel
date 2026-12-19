const WHATSAPP_NUMBER = "26772706831";
const HOTEL_EMAIL = "axiomiqdigitalinnovation@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMobileNav();
  initHeroSlider();
  initRushCarousel();
  initQuickBooking();
  initContactForms();
  initGalleryFilter();
  initLightbox();
});

/* Light / Dark Theme */
function initTheme() {
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("trivana-theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  if (toggle) {
    toggle.textContent = saved === "dark" ? "Light" : "Dark";
    toggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("trivana-theme", next);
      toggle.textContent = next === "dark" ? "Light" : "Dark";
    });
  }
}

/* Mobile Menu */
function initMobileNav() {
  const btn = document.getElementById("mobileToggle");
  const nav = document.getElementById("navLinks");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

/* Fast Automatic Hero Slideshow (3.5s rush interval) */
function initHeroSlider() {
  const slider = document.querySelector(".hero-slider");
  if (!slider) return;

  const slides = slider.querySelectorAll(".slide");
  const dotsContainer = slider.querySelector(".slider-controls");
  const prevBtn = slider.querySelector(".slider-arrow.prev");
  const nextBtn = slider.querySelector(".slider-arrow.next");

  let current = 0;
  let timer = null;

  if (dotsContainer) {
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.className = "slider-dot" + (idx === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => goTo(idx));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = slider.querySelectorAll(".slider-dot");

  function goTo(index) {
    slides[current].classList.remove("active");
    if (dots[current]) dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    if (dots[current]) dots[current].classList.add("active");
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => goTo(current + 1), 3500);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAuto(); });

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  startAuto();
}

/* Secondary Automatic Rush Carousel (2.8s interval) */
function initRushCarousel() {
  const carousels = document.querySelectorAll(".rush-carousel");
  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".rush-track");
    const slides = carousel.querySelectorAll(".rush-slide");
    if (!track || slides.length < 2) return;

    let idx = 0;
    let timer = setInterval(() => {
      idx = (idx + 1) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
    }, 2800);

    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", () => {
      timer = setInterval(() => {
        idx = (idx + 1) % slides.length;
        track.style.transform = `translateX(-${idx * 100}%)`;
      }, 2800);
    });
  });
}

/* Quick WhatsApp Booking Bar */
function initQuickBooking() {
  const form = document.getElementById("quickBookingForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const room = document.getElementById("roomType").value;
    const guests = document.getElementById("guests").value;

    const msg = `Hello Trivana Hotel, I would like to check availability.%0A` +
      `Room: ${encodeURIComponent(room)}%0A` +
      `Check-in: ${encodeURIComponent(checkIn || "TBD")}%0A` +
      `Check-out: ${encodeURIComponent(checkOut || "TBD")}%0A` +
      `Guests: ${encodeURIComponent(guests)}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  });
}

/* Direct WhatsApp / Email Inquiry Forms */
function initContactForms() {
  const forms = document.querySelectorAll(".js-inquiry-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name") || "Guest";
      const email = data.get("email") || "";
      const phone = data.get("phone") || "";
      const message = data.get("message") || "";
      const channel = data.get("channel") || "whatsapp";

      if (channel === "email") {
        const subject = encodeURIComponent(`Trivana Hotel Inquiry - ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${HOTEL_EMAIL}?subject=${subject}&body=${body}`;
      } else {
        const text = `Hello Trivana Hotel,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AEmail: ${encodeURIComponent(email)}%0AMessage: ${encodeURIComponent(message)}`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
      }
      form.reset();
    });
  });
}

/* Gallery Category Filter */
function initGalleryFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  if (!buttons.length || !items.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      items.forEach((item) => {
        item.style.display = (filter === "all" || item.dataset.category === filter) ? "block" : "none";
      });
    });
  });
}

/* Image Lightbox */
function initLightbox() {
  const items = document.querySelectorAll(".gallery-item img");
  if (!items.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = `<button class="lightbox-close" aria-label="Close">&times;</button><img src="" alt="Preview">`;
  document.body.appendChild(box);

  const imgEl = box.querySelector("img");
  const closeBtn = box.querySelector(".lightbox-close");

  items.forEach((img) => {
    img.addEventListener("click", () => {
      imgEl.src = img.src;
      box.classList.add("open");
    });
  });

  closeBtn.addEventListener("click", () => box.classList.remove("open"));
  box.addEventListener("click", (e) => {
    if (e.target === box) box.classList.remove("open");
  });
}
