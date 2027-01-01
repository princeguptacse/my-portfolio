import { formatTechList, getProjectCountLabel } from "./utils.js";

export default function renderProjects(projects, containerEl, countEl) {
  containerEl.textContent = "";

  if (countEl) {
    countEl.textContent = `Showing ${getProjectCountLabel(projects.length)}`;
  }

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.index = `${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = project.name;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const tech = document.createElement("p");
    tech.className = "tech";
    tech.textContent = formatTechList(project.technologies);

    card.append(title, desc, tech);
    containerEl.append(card);
  });
}
