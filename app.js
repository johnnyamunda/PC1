(() => {
  "use strict";

  const DEFAULT_PARISH = "St Joseph's Parish";
  const DEFAULT_PRIEST = "Fr Mthembu";
  const CANONICAL_URL = "https://YOUR-GITHUB-USERNAME.github.io/pastoral-care-walkthrough/";
  const DEMO_WHATSAPP_NUMBER = "27768750296";
  const DEMO_EMAIL = "john@laetare.co.za";

  const parishInput = document.getElementById("parish-name");
  const priestInput = document.getElementById("priest-signature");
  const resetBtn = document.getElementById("reset-personalisation");
  const demoBtn = document.getElementById("cta-book-demo");
  const forwardBtn = document.getElementById("cta-forward-secretary");
  const emailLink = document.getElementById("cta-email-demo");

  const filterLabels = {
    all: "All sample parishioners",
    baptised: "Baptised parishioners",
    ministry: "Choir / Ministry members",
    "section-a": "Section A parishioners",
  };

  let activeFilter = "all";
  let replyTimer = null;

  function getPersonalisation() {
    const parish = (parishInput?.value || "").trim() || DEFAULT_PARISH;
    const priest = (priestInput?.value || "").trim() || DEFAULT_PRIEST;
    return { parish, priest };
  }

  function getShareUrl() {
    if (window.location.protocol === "https:") {
      return window.location.href.split("#")[0];
    }
    return CANONICAL_URL;
  }

  function updatePersonalisation() {
    const { parish, priest } = getPersonalisation();

    document.querySelectorAll("[data-parish-name]").forEach((node) => {
      node.textContent = parish;
    });

    document.querySelectorAll("[data-priest-signature]").forEach((node) => {
      node.textContent = priest;
    });

    if (resetBtn) {
      const rawParish = (parishInput?.value || "").trim();
      const rawPriest = (priestInput?.value || "").trim();
      const isDefault = rawParish === DEFAULT_PARISH && rawPriest === DEFAULT_PRIEST;
      resetBtn.hidden = isDefault;
    }

    if (demoBtn) {
      const demoMessage =
        `Good day Dr Nyamunda. I would like to book a 15-minute remote demo of the ` +
        `Pastoral Care System for ${parish} (${priest}).`;
      demoBtn.href = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(demoMessage)}`;
    }

    if (forwardBtn) {
      const shareMessage =
        `Please have a look at this 60-second walkthrough of the Pastoral Care System for ${parish}: ` +
        getShareUrl();
      forwardBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    }

    if (emailLink) {
      const subject = `15-Minute Pastoral Care System Demo — ${parish}`;
      const body =
        `Good day Dr Nyamunda,\n\nWe would like to book a 15-minute remote demo of the ` +
        `Pastoral Care System for ${parish}.\n\nWarm regards,\n${priest}`;
      emailLink.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  if (parishInput && priestInput) {
    parishInput.addEventListener("input", updatePersonalisation);
    priestInput.addEventListener("input", updatePersonalisation);
  }

  if (resetBtn && parishInput && priestInput) {
    resetBtn.addEventListener("click", () => {
      parishInput.value = DEFAULT_PARISH;
      priestInput.value = DEFAULT_PRIEST;
      updatePersonalisation();
    });
  }

  /* Segmented tab helper with Left/Right keyboard support */
  function initTabGroup(tabs, panels) {
    function activate(targetTab) {
      tabs.forEach((tab, idx) => {
        const isActive = tab === targetTab;
        tab.setAttribute("aria-selected", String(isActive));
        if (panels[idx]) {
          panels[idx].hidden = !isActive;
        }
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const nextIdx =
          event.key === "ArrowRight"
            ? (idx + 1) % tabs.length
            : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        activate(tabs[nextIdx]);
      });
    });
  }

  initTabGroup(
    [document.getElementById("tab-current"), document.getElementById("tab-system")].filter(Boolean),
    [document.getElementById("panel-current"), document.getElementById("panel-system")].filter(Boolean)
  );

  initTabGroup(
    [document.getElementById("tab-priest-view"), document.getElementById("tab-secretary-view")].filter(Boolean),
    [document.getElementById("panel-priest-view"), document.getElementById("panel-secretary-view")].filter(Boolean)
  );

  /* Beat 02: 7:00 AM Birthday Message Preview */
  const previewWaBtn = document.getElementById("preview-wa-btn");
  const waPreview = document.getElementById("wa-preview");
  const waReply = document.getElementById("wa-reply");

  if (previewWaBtn && waPreview && waReply) {
    previewWaBtn.addEventListener("click", () => {
      if (replyTimer) {
        clearTimeout(replyTimer);
        replyTimer = null;
      }

      const isOpening = waPreview.hidden;
      waPreview.hidden = !isOpening;
      previewWaBtn.setAttribute("aria-expanded", String(isOpening));
      previewWaBtn.textContent = isOpening
        ? "Hide 7:00 AM Birthday Preview"
        : "Preview 7:00 AM Birthday Message";

      if (!isOpening) {
        waReply.hidden = true;
        return;
      }

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        waReply.hidden = false;
      } else {
        waReply.hidden = true;
        replyTimer = window.setTimeout(() => {
          waReply.hidden = false;
          replyTimer = null;
        }, 650);
      }
    });
  }

  /* Beat 03: Filterable Mini Parish Register & Census Snapshot */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const registerRows = Array.from(document.querySelectorAll("#register-tbody tr"));
  const registerCountEl = document.getElementById("register-count");
  const censusToggleBtn = document.getElementById("census-toggle-btn");
  const censusSnapshot = document.getElementById("census-snapshot");
  const censusFilterLabel = document.getElementById("census-filter-label");
  const censusTotalEl = document.getElementById("census-total");
  const censusBaptisedEl = document.getElementById("census-baptised");
  const censusMinistryEl = document.getElementById("census-ministry");
  const censusHouseholdEl = document.getElementById("census-household");

  function rowMatches(row, filter) {
    if (filter === "baptised") return row.dataset.baptised === "true";
    if (filter === "ministry") return row.dataset.ministry === "true";
    if (filter === "section-a") return row.dataset.section === "section-a";
    return true;
  }

  function applyRegisterFilter(filter) {
    activeFilter = filter;
    let visibleCount = 0;
    let baptisedCount = 0;
    let ministryCount = 0;
    let householdTotal = 0;

    registerRows.forEach((row) => {
      const matched = rowMatches(row, filter);
      row.hidden = !matched;
      if (matched) {
        visibleCount += 1;
        if (row.dataset.baptised === "true") baptisedCount += 1;
        if (row.dataset.ministry === "true") ministryCount += 1;
        const householdText = row.querySelector('[data-label="Household"]')?.textContent || "";
        const matchNum = householdText.match(/\d+/);
        if (matchNum) householdTotal += Number(matchNum[0]);
      }
    });

    filterButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === filter));
    });

    if (registerCountEl) {
      registerCountEl.textContent = `Showing ${visibleCount} of ${registerRows.length} sample parishioners`;
    }

    if (censusFilterLabel) {
      censusFilterLabel.textContent = `Filter applied: ${filterLabels[filter] || filterLabels.all}`;
    }
    if (censusTotalEl) censusTotalEl.textContent = String(visibleCount);
    if (censusBaptisedEl) censusBaptisedEl.textContent = String(baptisedCount);
    if (censusMinistryEl) censusMinistryEl.textContent = String(ministryCount);
    if (censusHouseholdEl) censusHouseholdEl.textContent = String(householdTotal);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyRegisterFilter(btn.dataset.filter || "all");
    });
  });

  if (censusToggleBtn && censusSnapshot) {
    censusToggleBtn.addEventListener("click", () => {
      const isOpening = censusSnapshot.hidden;
      censusSnapshot.hidden = !isOpening;
      censusToggleBtn.setAttribute("aria-expanded", String(isOpening));
      censusToggleBtn.textContent = isOpening
        ? "Hide Census Snapshot"
        : "Generate Census Snapshot";
    });
  }

  /* Reading progress indicator */
  const progressBar = document.getElementById("scroll-progress-bar");
  let scrollTicking = false;

  function updateScrollProgress() {
    scrollTicking = false;
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressBar.style.width = `${(ratio * 100).toFixed(1)}%`;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    },
    { passive: true }
  );

  updatePersonalisation();
  applyRegisterFilter("all");
  updateScrollProgress();
})();
