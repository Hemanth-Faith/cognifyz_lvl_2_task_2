// Simple client-side filter for student focus buttons

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("button[data-filter]");
  const cards = document.querySelectorAll(".platform-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active button UI
      filterButtons.forEach((b) => b.classList.remove("active", "btn-primary"));
      filterButtons.forEach((b) => b.classList.add("btn-outline-primary"));
      btn.classList.add("active", "btn-primary");
      btn.classList.remove("btn-outline-primary");

      const filter = btn.getAttribute("data-filter");

      cards.forEach((card) => {
        const tags = card.getAttribute("data-tags") || "";
        if (filter === "all" || tags.includes(filter)) {
          card.classList.remove("d-none");
        } else {
          card.classList.add("d-none");
        }
      });
    });
  });
});
