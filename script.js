document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("yearNow");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    const copyBtn = document.getElementById("copyPhoneBtn");
    const copyText = document.getElementById("copyPhoneText");

    if (copyBtn && copyText) {
        const originalText = copyText.textContent;
        copyBtn.addEventListener("click", async () => {
            const phone = copyBtn.getAttribute("data-phone") || "01278836362";
            try {
                await navigator.clipboard.writeText(phone);
                copyBtn.classList.add("copied");
                copyText.textContent = "Copied!";
                setTimeout(() => {
                    copyBtn.classList.remove("copied");
                    copyText.textContent = originalText;
                }, 1800);
            } catch {
                copyText.textContent = phone;
            }
        });
    }
});