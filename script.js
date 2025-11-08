// Show alert and reveal hidden message when "Learn More" is clicked
document.getElementById("learnBtn").addEventListener("click", function () {
  alert("You're doing great! Let's keep building 🚀");
});

// Smooth scroll for nav links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    document.getElementById(targetId).scrollIntoView({ behavior: "smooth" });
  });
});

// Simple live clock
function updateClock() {
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  document.getElementById("clock").textContent = "Current Time: " + timeString;
}
setInterval(updateClock, 1000);
updateClock();

// Contact form handler
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("formResponse").textContent =
    "Thank you, " +
    document.getElementById("name").value +
    "! Your message has been received.";
  this.reset();
});
