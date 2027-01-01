export function formatTechList(technologies) {
  return technologies.join(" · ");
}

export function getProjectCountLabel(count) {
  return count === 1 ? "1 project" : `${count} projects`;
}
