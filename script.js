// ==========================
// TVK Technology Website JS
// ==========================

// -------- Navbar Toggle (Mobile Menu) --------
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.createElement("div");
  menuToggle.classList.add("menu-toggle");
  menuToggle.innerHTML = "☰";

  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelector(".nav-links");

  // Insert toggle button in navbar
  navbar.insertBefore(menuToggle, navLinks);

  // Toggle menu on click
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    menuToggle.innerHTML = navLinks.classList.contains("show") ? "✖" : "☰";
  });

  // Close menu after clicking a link (mobile)
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      if (navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
        menuToggle.innerHTML = "☰";
      }
    });
  });

  // -------- Active Page Highlight --------
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // -------- Smooth Scroll Effect --------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // -------- Contact Form Validation --------
  const contactForm = document.querySelector("form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = this.querySelector('input[type="text"]');
      const email = this.querySelector('input[type="email"]');
      const message = this.querySelector("textarea");

      if (name.value.trim() === "" || email.value.trim() === "" || message.value.trim() === "") {
        alert("⚠️ Please fill out all fields.");
        return;
      }

      if (!validateEmail(email.value)) {
        alert("⚠️ Please enter a valid email address.");
        return;
      }

      alert(`✅ Thank you ${name.value}, your message has been sent!`);
      this.reset();
    });
  }

  // -------- Email Validation Function --------
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
});
