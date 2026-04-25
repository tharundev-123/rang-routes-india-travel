const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navLinks = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".destination-card");
const modal = document.querySelector("[data-modal]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalDetail = document.querySelector("[data-modal-detail]");
const modalClose = document.querySelector("[data-modal-close]");
const planner = document.querySelector("[data-planner]");
const routeCard = document.querySelector("[data-route-card]");
const daysOutput = document.querySelector("[data-days-output]");

const routes = {
  heritage: {
    title: "Jaipur - Jodhpur - Udaipur",
    copy: "Royal architecture, blue lanes, lake palaces, textile markets, and sunset dinners above old city rooftops.",
    best: "Best: Oct-Mar"
  },
  nature: {
    title: "Kochi - Alleppey - Munnar",
    copy: "Canals, tea gardens, spice trails, forest mist, and slow houseboat mornings through palm-lined water.",
    best: "Best: Sep-Feb"
  },
  coast: {
    title: "Goa - Gokarna - Udupi",
    copy: "Beach coves, old churches, temple kitchens, seafood shacks, and coastal drives along the Konkan edge.",
    best: "Best: Nov-Feb"
  },
  mountains: {
    title: "Leh - Nubra - Pangong",
    copy: "Monasteries, high passes, cold desert valleys, clear night skies, and lakes that look freshly painted.",
    best: "Best: Jun-Sep"
  }
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealItems.forEach((item) => observer.observe(item));

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    cards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

cards.forEach((card) => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalDetail.textContent = card.dataset.detail;

    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
  });
});

modalClose.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  const clickedOutside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;

  if (clickedOutside) {
    modal.close();
  }
});

planner.addEventListener("input", () => {
  const formData = new FormData(planner);
  const style = formData.get("style");
  const days = formData.get("days");
  const route = routes[style];

  daysOutput.textContent = `${days} days`;
  routeCard.querySelector("h3").textContent = route.title;
  routeCard.querySelector("p").textContent = route.copy;
  routeCard.querySelector(".route-meta").innerHTML = `
    <span>${days} days</span>
    <span>${days > 9 ? "Leisurely pace" : "Moderate pace"}</span>
    <span>${route.best}</span>
  `;
});
