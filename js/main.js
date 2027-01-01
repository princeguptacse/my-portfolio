import { projects } from "./data.js";
import renderProjects from "./render.js";

const projectsContainer = document.getElementById("projects");
const countLabel = document.getElementById("project-count");
const filterBtns = document.querySelectorAll(".filter-btn");
const themeBtn = document.getElementById("theme-toggle");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

renderProjects(projects, projectsContainer, countLabel);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const tech = btn.dataset.tech;
    const filtered = tech === "All"
      ? projects
      : projects.filter((p) => p.technologies.includes(tech));
    renderProjects(filtered, projectsContainer, countLabel);
  });
});

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeBtn.textContent = "Dark mode";
}

themeBtn.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeBtn.textContent = isLight ? "Dark mode" : "Light mode";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const msg = document.getElementById("c-message").value.trim();
  if (!name || !email.includes("@") || !msg) {
    formStatus.textContent = "Please fill in a valid name, email, and message.";
    return;
  }
  formStatus.textContent = `Thanks ${name}! Your message has been received.`;
  contactForm.reset();
});
