// Paste your Google Apps Script web app URL here (see README.md)
const SCRIPT_URL = "PASTE_YOUR_WEB_APP_URL_HERE";

const dark = matchMedia("(prefers-color-scheme: dark)");
const setTheme = () => document.documentElement.dataset.bsTheme = dark.matches ? "dark" : "light";
setTheme();
dark.addEventListener("change", setTheme);

document.addEventListener("DOMContentLoaded", () => {
  // Menu and footer are written once here and shared by all pages
  const page = location.pathname.split("/").pop() || "index.html";
  const links = [["index.html", "Home"], ["about.html", "About"], ["contact.html", "Contact"]]
    .map(([href, text]) => `<li class="nav-item"><a class="nav-link${href === page ? " active" : ""}" href="${href}">${text}</a></li>`)
    .join("");
  document.getElementById("header").innerHTML = `
    <nav class="navbar navbar-expand-md border-bottom"><div class="container">
      <a class="navbar-brand fw-bold" href="index.html">Bipul<span class="accent">.</span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">${links}</ul></div>
    </div></nav>`;
  document.getElementById("footer").innerHTML =
    `<div class="container py-4 border-top small">© ${new Date().getFullYear()} Bipul. <a href="https://github.com/your-username">GitHub</a></div>`;

  const form = document.getElementById("contactForm");
  if (!form) return;
  const status = document.getElementById("status");
  const button = form.querySelector("button");
  const show = (type, text) => { status.className = `alert alert-${type} mt-3`; status.textContent = text; };

  form.addEventListener("submit", async event => {
    event.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;
    if (!SCRIPT_URL.startsWith("https://")) return show("warning", "The form is not connected yet.");
    button.disabled = true;
    show("info", "Sending…");
    try {
      const response = await fetch(SCRIPT_URL, { method: "POST", body: new URLSearchParams(new FormData(form)) });
      const result = await response.json();
      if (!result.ok) throw new Error("Not saved");
      form.reset();
      form.classList.remove("was-validated");
      show("success", "Message sent. Thank you!");
    } catch {
      show("danger", "Message not sent. Check your connection and try again.");
    } finally {
      button.disabled = false;
    }
  });
});
