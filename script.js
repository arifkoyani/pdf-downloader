document.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("readingProgress");
  const articleBody = document.getElementById("articleBody");
  const readingTimeEl = document.getElementById("readingTime");
  const copyLinkBtn = document.getElementById("copyLinkBtn");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const currentYearEl = document.getElementById("currentYear");

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // Estimate reading time dynamically from article body word count
  if (articleBody && readingTimeEl) {
    const text = articleBody.textContent ? articleBody.textContent.trim() : "";
    const wordCount = text ? text.split(/\s+/).length : 0;
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    readingTimeEl.textContent = `${minutes} min read`;
  }

  // Update top scroll progress bar
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${percent}%`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Copy page URL with temporary visual feedback
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      const originalText = "Copy Link";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = window.location.href;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        copyLinkBtn.textContent = "Copied!";
        copyLinkBtn.classList.add("copied");
      } catch {
        copyLinkBtn.textContent = "Press Ctrl+C";
      }

      setTimeout(() => {
        copyLinkBtn.textContent = originalText;
        copyLinkBtn.classList.remove("copied");
      }, 2000);
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
