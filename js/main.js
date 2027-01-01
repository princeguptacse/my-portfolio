import { projects } from "./data.js";
import renderProjects from "./render.js";

const projectsContainer = document.getElementById("projects");
const countLabel = document.getElementById("project-count");

if (projectsContainer) {
  renderProjects(projects, projectsContainer, countLabel);
}
