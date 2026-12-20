"use strict";

const searchInput = document.querySelector("#documentation-search");
const filterButtons = Array.from(document.querySelectorAll(".doc-filter-button"));
const headachePills = Array.from(document.querySelectorAll(".doc-headache-pill"));
const recommendationBox = document.querySelector("#doc-recommendation");
const cards = Array.from(document.querySelectorAll(".doc-card"));
const resultStatus = document.querySelector("#documentation-results");
const emptyState = document.querySelector("#documentation-empty");

// Keep category selection as state so guided selector pills and search combine cleanly.
let activeCategory = "all";

const updateResults = () => {
  if (cards.length === 0) return;

  const query = searchInput ? searchInput.value.trim().toLocaleLowerCase() : "";
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesCategory =
      activeCategory === "all" ||
      card.dataset.category === activeCategory;
    const matchesSearch =
      query === "" ||
      card.textContent.toLocaleLowerCase().includes(query);
    const isVisible = matchesCategory && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  if (emptyState) {
    emptyState.hidden = visibleCount !== 0;
  }

  if (resultStatus) {
    const noun = visibleCount === 1 ? "offering" : "offerings";
    resultStatus.textContent = `Showing ${visibleCount} documentation ${noun}.`;
  }
};

const setActiveCategory = (category) => {
  activeCategory = category || "all";

  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  headachePills.forEach((pill) => {
    const isActive = pill.dataset.headacheCategory === activeCategory;
    pill.classList.toggle("is-active", isActive);
    pill.setAttribute("aria-pressed", String(isActive));
  });

  updateResults();
};

if (filterButtons.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (recommendationBox) {
        recommendationBox.hidden = true;
        recommendationBox.textContent = "";
      }
      setActiveCategory(button.dataset.category ?? "all");
    });
  });
}

if (headachePills.length > 0) {
  headachePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const targetCategory = pill.dataset.headacheCategory ?? "all";
      const alreadyActive = activeCategory === targetCategory &&
        pill.classList.contains("is-active");

      if (alreadyActive) {
        if (recommendationBox) {
          recommendationBox.hidden = true;
          recommendationBox.textContent = "";
        }
        setActiveCategory("all");
        return;
      }

      if (recommendationBox) {
        recommendationBox.textContent = pill.dataset.recommendation ?? "";
        recommendationBox.hidden = !recommendationBox.textContent;
      }

      if (searchInput) {
        searchInput.value = "";
      }

      setActiveCategory(targetCategory);
    });
  });
}

if (searchInput) {
  searchInput.addEventListener("input", updateResults);
}

updateResults();
