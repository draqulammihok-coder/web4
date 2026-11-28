document.addEventListener("DOMContentLoaded", () => {
  // Current year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Scroll reveal animations
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(element => revealObserver.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // Quote form: frontend validation and honest demo response
  const quoteForm = document.getElementById("quoteForm");
  const formStatus = document.getElementById("formStatus");

  quoteForm.addEventListener("submit", event => {
    event.preventDefault();
    formStatus.classList.remove("visible");

    if (!quoteForm.reportValidity()) return;

    const formData = new FormData(quoteForm);
    const name = String(formData.get("name") || "").trim();

    formStatus.textContent =
      `Thanks, ${name}! Your form passed validation. This is a frontend demo only; no request has been sent. Connect a backend or form service to receive real enquiries.`;

    formStatus.classList.add("visible");
    quoteForm.reset();
  });

  // Gallery filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = [...document.querySelectorAll(".gallery-item")];

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      galleryItems.forEach(item => {
        const matches = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden", !matches);
      });
    });
  });

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const closeLightbox = document.querySelector(".lightbox-close");
  const previousImage = document.querySelector(".lightbox-prev");
  const nextImage = document.querySelector(".lightbox-next");
  let currentGalleryIndex = 0;

  function visibleGalleryItems() {
    return galleryItems.filter(item => !item.classList.contains("hidden"));
  }

  function showGalleryImage(index) {
    const items = visibleGalleryItems();
    if (!items.length) return;

    currentGalleryIndex = (index + items.length) % items.length;
    const item = items[currentGalleryIndex];

    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector("img").alt;
  }

  function openLightbox(item) {
    const items = visibleGalleryItems();
    const index = items.indexOf(item);
    if (index < 0) return;

    showGalleryImage(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeLightbox.focus();
  }

  function hideLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  galleryItems.forEach(item => {
    item.addEventListener("click", () => openLightbox(item));
  });

  closeLightbox.addEventListener("click", hideLightbox);
  previousImage.addEventListener("click", () => showGalleryImage(currentGalleryIndex - 1));
  nextImage.addEventListener("click", () => showGalleryImage(currentGalleryIndex + 1));

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) hideLightbox();
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") hideLightbox();
    if (event.key === "ArrowLeft") showGalleryImage(currentGalleryIndex - 1);
    if (event.key === "ArrowRight") showGalleryImage(currentGalleryIndex + 1);
  });

  // FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");

      faqItems.forEach(otherItem => {
        otherItem.classList.remove("open");
        otherItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("open");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Testimonial slider
  // These are sample reviews, not verified customer testimonials.
  const reviews = [
    {
      text: "The team communicated clearly and made the process easy to understand. Great attention to detail.",
      name: "Jordan M.",
      role: "Sample customer review",
      initial: "J"
    },
    {
      text: "The service process was straightforward, and I appreciated the clear explanation of the work.",
      name: "Taylor R.",
      role: "Sample customer review",
      initial: "T"
    },
    {
      text: "A clean, simple experience from the first conversation through to the final check.",
      name: "Alex P.",
      role: "Sample customer review",
      initial: "A"
    }
  ];

  let activeReview = 0;

  const reviewText = document.getElementById("reviewText");
  const reviewName = document.getElementById("reviewName");
  const reviewRole = document.getElementById("reviewRole");
  const reviewInitial = document.getElementById("reviewInitial");
  const reviewCount = document.getElementById("reviewCount");

  function renderReview() {
    const review = reviews[activeReview];

    reviewText.textContent = `“${review.text}”`;
    reviewName.textContent = review.name;
    reviewRole.textContent = review.role;
    reviewInitial.textContent = review.initial;
    reviewCount.textContent =
      `${String(activeReview + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
  }

  document.getElementById("prevReview").addEventListener("click", () => {
    activeReview = (activeReview - 1 + reviews.length) % reviews.length;
    renderReview();
  });

  document.getElementById("nextReview").addEventListener("click", () => {
    activeReview = (activeReview + 1) % reviews.length;
    renderReview();
  });

});