"use strict";

const techFlipCards = Array.from(document.querySelectorAll(".flip-card--tech"));

const setCardState = (card, isFlipped) => {
  card.classList.toggle("is-flipped", isFlipped);
  card.setAttribute("aria-pressed", String(isFlipped));

  const frontFace = card.querySelector(".flip-card-front");
  const backFace = card.querySelector(".flip-card-back");

  if (frontFace) {
    frontFace.setAttribute("aria-hidden", String(isFlipped));
  }

  if (backFace) {
    backFace.setAttribute("aria-hidden", String(!isFlipped));
  }
};

techFlipCards.forEach((card) => {
  setCardState(card, false);

  card.addEventListener("click", () => {
    const nextState = !card.classList.contains("is-flipped");
    setCardState(card, nextState);

    if (nextState) {
      delete card.dataset.dismissed;
    } else {
      card.dataset.dismissed = "true";
    }
  });

  card.addEventListener("mouseleave", () => {
    if (!card.matches(":focus-visible")) {
      delete card.dataset.dismissed;
    }
  });

  card.addEventListener("blur", () => {
    delete card.dataset.dismissed;
  });
});
