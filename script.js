document.addEventListener("DOMContentLoaded", () => {
  // Keep the copyright year current.
  const year = document.getElementById("yearNow");
  if (year) year.textContent = String(new Date().getFullYear());

  // Mobile navigation.
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    const closeMenu = () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Profile image fallback.
  const photo = document.getElementById("profilePhoto");
  const fallback = document.getElementById("photoFallback");

  if (photo && fallback) {
    const showFallback = () => {
      photo.style.display = "none";
      fallback.style.display = "flex";
    };
    photo.addEventListener("error", showFallback);
    if (photo.complete && photo.naturalWidth === 0) showFallback();
  }

  // Copy phone number with a graceful fallback for unsupported contexts.
  const copyButton = document.getElementById("copyPhoneBtn");
  const copyText = document.getElementById("copyPhoneText");

  if (copyButton && copyText) {
    const originalText = copyText.textContent;
    copyButton.addEventListener("click", async () => {
      const phone = copyButton.dataset.phone || "01278836362";
      try {
        if (!navigator.clipboard || !window.isSecureContext) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(phone);
        copyText.textContent = "Copied!";
        copyButton.classList.add("copied");
      } catch {
        // Fallback: select a temporary input so the visitor can copy manually.
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = phone;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        const copied = document.execCommand("copy");
        temporaryInput.remove();
        copyText.textContent = copied ? "Copied!" : phone;
        if (copied) copyButton.classList.add("copied");
      }

      window.setTimeout(() => {
        copyText.textContent = originalText;
        copyButton.classList.remove("copied");
      }, 1800);
    });
  }

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
});
