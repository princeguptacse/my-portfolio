const greetBtn = document.getElementById("greet-btn");
const greetMsg = document.getElementById("greet-msg");

if (greetBtn && greetMsg) {
  greetBtn.addEventListener("click", () => {
    greetMsg.textContent = "Hi! Welcome to Prince's optimized portfolio.";
  });
}
