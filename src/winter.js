const FLAKE_COUNT = 18;
const MODAL_FLAKE_COUNT = 10;

function makeSnowflakes(count) {
  return Array.from({ length: count }, () => {
    const flake = document.createElement("span");
    flake.textContent = "❄";
    return flake;
  });
}

export function applyWinterPresentation(date = new Date(), search = window.location.search) {
  const preview = new URLSearchParams(search).get("winter") === "true";
  const active = preview || date.getMonth() === 11;
  const body = document.body;
  const snowfall = document.getElementById("winter-snowfall");

  body.classList.toggle("winter-theme", active);
  if (snowfall) {
    snowfall.hidden = !active;
    snowfall.replaceChildren(...(active ? makeSnowflakes(FLAKE_COUNT) : []));
  }

  document.querySelectorAll(".modal-content").forEach((content) => {
    content.querySelector(":scope > .winter-modal-snowfall")?.remove();
    if (!active) return;

    const modalSnowfall = document.createElement("div");
    modalSnowfall.className = "winter-modal-snowfall";
    modalSnowfall.setAttribute("aria-hidden", "true");
    modalSnowfall.append(...makeSnowflakes(MODAL_FLAKE_COUNT));
    content.append(modalSnowfall);
  });

  return active;
}
