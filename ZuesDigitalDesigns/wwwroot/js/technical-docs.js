"use strict";

const searchInput = document.querySelector("#documentation-search");
const filterButtons = document.querySelectorAll(".doc-filter-button");
const cards = Array.from(document.querySelectorAll(".doc-card"));
const resultStatus = document.querySelector("#documentation-results");
const emptyState = document.querySelector("#documentation-empty");

// Keep category selection as state so it combines with the search query.
let activeCategory = "all";

// Update card visibility and announce the current result count to visitors.
if (searchInput && resultStatus && emptyState && cards.length > 0) {
  const updateResults = () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCategory =
        activeCategory === "all" ||
        card.dataset.category === activeCategory;
      const matchesSearch = card.textContent
        .toLocaleLowerCase()
        .includes(query);
      const isVisible = matchesCategory && matchesSearch;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount !== 0;
    resultStatus.textContent =
      `Showing ${visibleCount} documentation samples.`;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category ?? "all";

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      updateResults();
    });
  });

  searchInput.addEventListener("input", updateResults);
  updateResults();
}