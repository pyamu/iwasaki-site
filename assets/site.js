// Two small things:
// 1. the Menu button on phones and tablets opens and closes the list of links;
// 2. today's row in the hours table gets marked (using Torrance time, wherever the visitor is).
// Without this file the page still works: the hours table just shows normally.

(function () {
  "use strict";

  const button = document.querySelector(".menu-button");
  const nav = document.getElementById("site-nav");
  if (!button || !nav) return;

  document.documentElement.classList.add("has-menu");

  function setOpen(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  // close it again after picking a link, or with the Escape key
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setOpen(false);
      button.focus();
    }
  });
})();

(function () {
  "use strict";

  const table = document.querySelector("[data-hours]");
  if (!table) return;

  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const WEEK = [1, 2, 3, 4, 5, 6, 0];

  function dayIndex(word) {
    const w = word.toLowerCase().replace(/[^a-z]/g, "");
    if (w.length < 3) return -1;
    return DAYS.findIndex((d) => d.toLowerCase().startsWith(w.slice(0, 3)));
  }

  // "Monday – Thursday", "Sat & Sun", "Mon, Wed, Fri" -> day numbers
  function parseDays(text) {
    const days = [];
    const parts = text
      .replace(/\s*(?:–|—|-|\bto\b|\bthrough\b|\bthru\b)\s*/gi, "~")
      .split(/,|&|\/|\band\b/i);
    for (const part of parts) {
      if (!part.trim()) continue;
      const [from, to] = part.split("~");
      const a = dayIndex(from);
      if (a < 0) return [];
      if (to === undefined) {
        days.push(a);
        continue;
      }
      const b = dayIndex(to);
      if (b < 0) return [];
      const start = WEEK.indexOf(a);
      for (let n = 0; n < 7; n++) {
        const d = WEEK[(start + n) % 7];
        days.push(d);
        if (d === b) break;
      }
    }
    return days;
  }

  const today = DAYS.indexOf(
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "long" }).format(new Date())
  );

  for (const row of table.querySelectorAll("tr[data-days]")) {
    if (parseDays(row.dataset.days).includes(today)) {
      row.classList.add("is-today");
      row.querySelector("th").insertAdjacentHTML("beforeend", ' <span class="today">(today)</span>');
    }
  }
})();
