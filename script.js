const menuButton = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const year = document.querySelector("#year");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function showNotification(message, type = "success") {
  document.querySelector(".form-toast")?.remove();

  const toast = document.createElement("div");
  toast.className = `form-toast form-toast-${type}`;
  toast.setAttribute("role", type === "error" ? "alert" : "status");
  toast.setAttribute("aria-live", type === "error" ? "assertive" : "polite");
  toast.textContent = message;
  document.body.append(toast);

  requestAnimationFrame(() => toast.classList.add("is-visible"));
  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.remove(), 250);
  }, 3500);
}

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

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch("https://formsubmit.co/ajax/samrias420@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      const succeeded = result.success === true || result.success === "true";

      if (!response.ok || !succeeded) {
        throw new Error(result.message || `Form service error (${response.status}).`);
      }

      contactForm.reset();
      if (formStatus) formStatus.textContent = "Your message was submitted successfully!";
      showNotification("Your message was submitted successfully!");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      if (formStatus) {
        formStatus.textContent = error.name === "AbortError"
          ? "Sending timed out. Check your connection and try again."
          : `Your message could not be sent${error.message ? `: ${error.message}` : "."} Please try again or email samrias420@gmail.com.`;
      }
      showNotification("Your message could not be sent. Please try again.", "error");
    } finally {
      window.clearTimeout(timeoutId);
      contactForm.removeAttribute("aria-busy");
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHTML || "Send message";
      }
    }
  });
}
const menuButton = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const year = document.querySelector("#year");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function showNotification(message, type = "success") {
  document.querySelector(".form-toast")?.remove();

  const toast = document.createElement("div");
  toast.className = `form-toast form-toast-${type}`;
  toast.setAttribute("role", type === "error" ? "alert" : "status");
  toast.setAttribute("aria-live", type === "error" ? "assertive" : "polite");
  toast.textContent = message;
  document.body.append(toast);

  requestAnimationFrame(() => toast.classList.add("is-visible"));
  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.remove(), 250);
  }, 3500);
}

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

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch("https://formsubmit.co/ajax/samrias420@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      const succeeded = result.success === true || result.success === "true";

      if (!response.ok || !succeeded) {
        throw new Error(result.message || `Form service error (${response.status}).`);
      }

      contactForm.reset();
      if (formStatus) formStatus.textContent = "Your message was submitted successfully!";
      showNotification("Your message was submitted successfully!");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      if (formStatus) {
        formStatus.textContent = error.name === "AbortError"
          ? "Sending timed out. Check your connection and try again."
          : `Your message could not be sent${error.message ? `: ${error.message}` : "."} Please try again or email samrias420@gmail.com.`;
      }
      showNotification("Your message could not be sent. Please try again.", "error");
    } finally {
      window.clearTimeout(timeoutId);
      contactForm.removeAttribute("aria-busy");
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHTML || "Send message";
      }
    }
  });
}
