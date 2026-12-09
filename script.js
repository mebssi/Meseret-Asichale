const menuButton = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const year = document.querySelector("#year");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (year) {
  year.textContent = new Date().getFullYear();
}

function setMenuOpen(isOpen) {
  if (!menuButton || !navLinks) return;

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  navLinks.classList.toggle("open", isOpen);
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  document.addEventListener("click", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen && !menuButton.contains(event.target) && !navLinks.contains(event.target)) {
      setMenuOpen(false);
    }
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());
    payload._subject = `Portfolio feedback from ${payload.name || "a visitor"}`;
    payload._replyto = payload.email;

    const submitButton = contactForm.querySelector('[type="submit"]');
    const originalButtonHTML = submitButton?.innerHTML;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
    }
    contactForm.setAttribute("aria-busy", "true");
    if (formStatus) formStatus.textContent = "Sending your feedback…";

    try {
      const response = await fetch("https://formsubmit.co/ajax/samrias420@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      const succeeded = result.success === true || result.success === "true";

      if (!response.ok || !succeeded) {
        throw new Error(result.message || "The form service rejected the message.");
      }

      contactForm.reset();
      if (formStatus) formStatus.textContent = "Your message was submitted successfully!";
      window.alert("Your message was submitted successfully!");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      if (formStatus) {
        formStatus.textContent = "Your message could not be sent. Please try again or email samrias420@gmail.com.";
      }
    } finally {
      contactForm.removeAttribute("aria-busy");
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHTML || "Send message";
      }
    }
  });
}
