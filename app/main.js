// Router for Japan in Numbers.
//
// Hash routes only — the site is static files, so each page is a hash:
//   #/            Overview
//   #/population  Population
//   #/economy     Economy
//   #/society     Society
//   #/sources     Sources & methods
// An unknown hash falls back to the overview. After each render the page
// scrolls to the top and the matching nav link is marked current.

import {
  bindEconomy,
  bindOverview,
  bindPopulation,
  bindSociety,
  bindSources,
  renderEconomy,
  renderOverview,
  renderPopulation,
  renderSociety,
  renderSources,
} from "./views.js";

const ROUTES = {
  "/": { render: renderOverview, bind: bindOverview, label: "Overview" },
  "/population": { render: renderPopulation, bind: bindPopulation, label: "Population" },
  "/economy": { render: renderEconomy, bind: bindEconomy, label: "Economy" },
  "/society": { render: renderSociety, bind: bindSociety, label: "Society" },
  "/sources": { render: renderSources, bind: bindSources, label: "Sources & methods" },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

export function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  const app = document.getElementById("app");
  app.innerHTML = route.render();
  route.bind();
  document.querySelectorAll(".site-nav a").forEach((a) => {
    const active = a.getAttribute("href") === `#${path}`;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = path === "/" ? "Japan in Numbers — Key statistics of Japan" : `${route.label} — Japan in Numbers`;
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
