const endings = {
  stay: "When the riders pass, you stand with everyone else. The woman holds your seat with her hand.",
  walk: "By the time you can no longer hear the bells, you realize you still have the ribbon. You carry it the rest of the way."
};
const choices = document.querySelectorAll("[data-ending]");
const ending = document.getElementById("ending");
for (const choice of choices) {
  choice.addEventListener("click", () => {
    for (const button of choices) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
    ending.textContent = endings[choice.dataset.ending];
  });
}
