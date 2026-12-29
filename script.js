// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after choosing a link
mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Copy email button
const copyBtn = document.getElementById("copyEmail");
const copyStatus = document.getElementById("copyStatus");

copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied to clipboard.";
  } catch (err) {
    copyStatus.textContent = "Couldn't copy. My email is " + email;
  }
  setTimeout(() => { copyStatus.textContent = ""; }, 3000);
});

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
