// 1. Time-based greeting
const greeting = document.getElementById("greeting");
const hour = new Date().getHours();
const timeOfDay = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
greeting.textContent = timeOfDay + ", I'm building my first website.";

// 2. Dark / light mode toggle (remembers your choice)
const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(saved || (prefersDark ? "dark" : "light"));

toggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// 3. Copy email button
const copyBtn = document.getElementById("copy-email");
const status = document.getElementById("copy-status");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("you@example.com");
    status.textContent = "Email copied.";
  } catch (e) {
    status.textContent = "Could not copy. Select the email above instead.";
  }
});

// 4. Footer year
document.getElementById("year").textContent = new Date().getFullYear();
