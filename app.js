(() => {
  "use strict";

  const DEFAULT_PARISH = "St Joseph's Parish";
  const DEFAULT_PRIEST = "Fr Mthembu";
  const CANONICAL_URL = "https://johnnyamunda.github.io/PC1/";
  const DEMO_WHATSAPP_NUMBER = "27768750296";
  const DEMO_EMAIL = "john@laetare.co.za";

  const cards = Array.from(document.querySelectorAll(".deck-card"));
  const totalSteps = cards.length;
  const stepCounter = document.getElementById("step-counter");
  const progressFill = document.getElementById("progress-fill");
  const skipToOfferBtn = document.getElementById("skip-to-offer");
  const deckNav = document.getElementById("deck-nav");
  const navBackBtn = document.getElementById("nav-back");
  const navNextBtn = document.getElementById("nav-next");
  const offerBackBtn = document.getElementById("offer-back-btn");

  const nextLabels = [
    "Next: Acknowledge Every Birthday",
    "Next: Sample Reports & Census",
    "Next: Secretary Role",
    "Next: Claim Lent Offer",
    "Claim Lent Offer",
  ];

  /* Realistic sample parish census dataset (480 parishioners across 162 families) */
  const CENSUS_VIEWS = {
    all: {
      title: "All Parishioners — 480 Members",
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        { name: "Thandiwe Ndlovu", meta: "Female · Choir · Sec A" },
        { name: "Sipho Khumalo", meta: "Male · Lector · Sec A" },
        { name: "Siphesihle Ndlovu", meta: "Child (10) · Altar Server" },
        { name: "Lukas van der Merwe", meta: "Male · RCIA · Sec A" },
      ],
    },
    male: {
      title: "Male Parishioners — 204 Members",
      baptised: 188,
      notBaptised: 16,
      ministry: 48,
      families: 141,
      samples: [
        { name: "Sipho Khumalo", meta: "Baptised · Lector · Sec A" },
        { name: "Lukas van der Merwe", meta: "Not Baptised · RCIA · Sec A" },
        { name: "Bongani Zulu", meta: "Baptised · Men's Guild · Sec B" },
        { name: "Aiden Naidoo", meta: "Baptised · Child (8) · Sec B" },
      ],
    },
    female: {
      title: "Female Parishioners — 276 Members",
      baptised: 254,
      notBaptised: 22,
      ministry: 76,
      families: 156,
      samples: [
        { name: "Thandiwe Ndlovu", meta: "Baptised · Choir · Sec A" },
        { name: "Priya Naidoo", meta: "Baptised · Choir · Sec B" },
        { name: "Nomsa Dlamini", meta: "Baptised · St Vincent de Paul" },
        { name: "Zanele Mokoena", meta: "Not Baptised · RCIA · Sec B" },
      ],
    },
    children: {
      title: "Children (Under 18) — 118 Members",
      baptised: 94,
      notBaptised: 24,
      ministry: 22,
      families: 68,
      samples: [
        { name: "Siphesihle Ndlovu", meta: "Age 10 · Altar Server · Baptised" },
        { name: "Aiden Naidoo", meta: "Age 8 · Catechism · Baptised" },
        { name: "Lethabo Khumalo", meta: "Age 14 · Youth Choir · Baptised" },
        { name: "Mia van der Merwe", meta: "Age 5 · Infant Preparation" },
      ],
    },
    ministry: {
      title: "In Ministry — 124 Active Members",
      baptised: 119,
      notBaptised: 5,
      ministry: 124,
      families: 89,
      samples: [
        { name: "Thandiwe Ndlovu", meta: "Choir & Women's League" },
        { name: "Sipho Khumalo", meta: "Parish Council & Lector" },
        { name: "Siphesihle Ndlovu", meta: "Altar Server · Sec A" },
        { name: "Nomsa Dlamini", meta: "St Vincent de Paul · Sec B" },
      ],
    },
    families: {
      title: "Registered Families — 162 Households (480 Members)",
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        { name: "Ndlovu Family", meta: "4 members · Sec A · 2 in ministry" },
        { name: "Khumalo Family", meta: "3 members · Sec A · 2 in ministry" },
        { name: "Naidoo Family", meta: "3 members · Sec B · 1 in ministry" },
        { name: "Dlamini Family", meta: "5 members · Sec B · 1 in ministry" },
      ],
    },
  };

  let currentStep = 0;
  let replyTimer = null;

  /* Step Navigation */
  function goToStep(index) {
    const clamped = Math.max(0, Math.min(totalSteps - 1, index));
    currentStep = clamped;

    cards.forEach((card, idx) => {
      card.hidden = idx !== currentStep;
    });

    if (stepCounter) {
      stepCounter.textContent = `${currentStep + 1} / ${totalSteps}`;
    }

    if (progressFill) {
      const pct = ((currentStep + 1) / totalSteps) * 100;
      progressFill.style.width = `${pct}%`;
    }

    const isLastStep = currentStep === totalSteps - 1;
    if (skipToOfferBtn) {
      skipToOfferBtn.hidden = isLastStep;
    }

    if (deckNav) {
      deckNav.hidden = isLastStep;
    }

    if (navBackBtn) {
      navBackBtn.dataset.disabled = String(currentStep === 0);
    }

    if (navNextBtn) {
      navNextBtn.textContent = nextLabels[currentStep] || "Next";
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* Logo Click -> Return to Home (Card 1 Default View) */
  document.querySelectorAll("[data-go-home]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      setDemoOpen("1", false);
      goToStep(0);
    });
  });

  if (navBackBtn) {
    navBackBtn.addEventListener("click", () => {
      if (currentStep > 0) goToStep(currentStep - 1);
    });
  }

  if (navNextBtn) {
    navNextBtn.addEventListener("click", () => {
      if (currentStep < totalSteps - 1) goToStep(currentStep + 1);
    });
  }

  if (skipToOfferBtn) {
    skipToOfferBtn.addEventListener("click", () => goToStep(totalSteps - 1));
  }

  if (offerBackBtn) {
    offerBackBtn.addEventListener("click", () => goToStep(totalSteps - 2));
  }

  /* Keyboard Left/Right & Touch Swipe Support */
  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (document.activeElement?.getAttribute("role") === "tab") return;

    if (event.key === "ArrowRight" && currentStep < totalSteps - 1) {
      goToStep(currentStep + 1);
    } else if (event.key === "ArrowLeft" && currentStep > 0) {
      goToStep(currentStep - 1);
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 60 && Math.abs(dy) < 40) {
        if (dx < 0 && currentStep < totalSteps - 1) {
          goToStep(currentStep + 1);
        } else if (dx > 0 && currentStep > 0) {
          goToStep(currentStep - 1);
        }
      }
    },
    { passive: true }
  );

  /* Personalisation Pill, Inline Drawer & Two-Way Sync with Card 5 Inputs */
  const parishInput = document.getElementById("parish-name");
  const priestInput = document.getElementById("priest-signature");
  const offerParishInput = document.getElementById("offer-parish-name");
  const offerPriestInput = document.getElementById("offer-priest-signature");
  const toggleDrawerBtn = document.getElementById("toggle-drawer-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const contextDrawer = document.getElementById("context-drawer");
  const resetBtn = document.getElementById("reset-personalisation");

  const demoBtn = document.getElementById("cta-book-demo");
  const forwardBtn = document.getElementById("cta-forward-secretary");
  const emailLink = document.getElementById("cta-email-demo");

  function setDrawerOpen(open) {
    if (!contextDrawer || !toggleDrawerBtn) return;
    contextDrawer.hidden = !open;
    toggleDrawerBtn.setAttribute("aria-expanded", String(open));
    toggleDrawerBtn.textContent = open ? "Close" : "Personalise Demo";
  }

  if (toggleDrawerBtn && contextDrawer) {
    toggleDrawerBtn.addEventListener("click", () => {
      setDrawerOpen(contextDrawer.hidden);
    });
  }

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener("click", () => setDrawerOpen(false));
  }

  function getShareUrl() {
    if (
      window.location.protocol === "https:" &&
      window.location.hostname !== "localhost"
    ) {
      return window.location.href.split("#")[0];
    }
    return CANONICAL_URL;
  }

  function syncPersonalisation(rawParishValue, rawPriestValue, source) {
    if (source !== "top" && parishInput && priestInput) {
      parishInput.value = rawParishValue;
      priestInput.value = rawPriestValue;
    }
    if (source !== "offer" && offerParishInput && offerPriestInput) {
      offerParishInput.value = rawParishValue;
      offerPriestInput.value = rawPriestValue;
    }

    const parish = rawParishValue.trim() || DEFAULT_PARISH;
    const priest = rawPriestValue.trim() || DEFAULT_PRIEST;

    document.querySelectorAll("[data-parish-name]").forEach((node) => {
      node.textContent = parish;
    });

    document.querySelectorAll("[data-priest-signature]").forEach((node) => {
      node.textContent = priest;
    });

    if (resetBtn) {
      const isDefault =
        rawParishValue.trim() === DEFAULT_PARISH &&
        rawPriestValue.trim() === DEFAULT_PRIEST;
      resetBtn.hidden = isDefault;
    }

    if (demoBtn) {
      const demoMessage =
        `Good day Dr Nyamunda. I would like to claim the Lent 2027 offer and book ` +
        `a 15-minute remote demo for ${parish} (${priest}).`;
      demoBtn.href = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(demoMessage)}`;
    }

    if (forwardBtn) {
      const shareMessage =
        `Please take 45 seconds to view this Pastoral Care System Lent offer for ${parish}: ` +
        getShareUrl();
      forwardBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    }

    if (emailLink) {
      const subject = `Lent 2027 Offer & 15-Min Demo — ${parish}`;
      const body =
        `Good day Dr Nyamunda,\n\nWe would like to claim the Lent/Easter 2027 offer ` +
        `and book a 15-minute remote demo for ${parish}.\n\nWarm regards,\n${priest}`;
      emailLink.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  if (parishInput && priestInput) {
    const onTopInput = () =>
      syncPersonalisation(parishInput.value, priestInput.value, "top");
    parishInput.addEventListener("input", onTopInput);
    priestInput.addEventListener("input", onTopInput);
  }

  if (offerParishInput && offerPriestInput) {
    const onOfferInput = () =>
      syncPersonalisation(offerParishInput.value, offerPriestInput.value, "offer");
    offerParishInput.addEventListener("input", onOfferInput);
    offerPriestInput.addEventListener("input", onOfferInput);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      syncPersonalisation(DEFAULT_PARISH, DEFAULT_PRIEST, "reset");
    });
  }

  /* In-Place Illustration <-> Interactive Demo Swaps (Cards 1, 2, 3) */
  const waReply = document.getElementById("wa-reply");

  function setDemoOpen(stageNum, isOpen) {
    const visual = document.getElementById(`stage-${stageNum}-visual`);
    const demo = document.getElementById(`stage-${stageNum}-demo`);
    if (!visual || !demo) return;

    visual.hidden = isOpen;
    demo.hidden = !isOpen;

    if (stageNum === "2" && waReply) {
      if (replyTimer) {
        clearTimeout(replyTimer);
        replyTimer = null;
      }
      if (!isOpen) {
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
    }
  }

  document.querySelectorAll("[data-open-demo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDemoOpen(btn.getAttribute("data-open-demo"), true);
    });
  });

  document.querySelectorAll("[data-close-demo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDemoOpen(btn.getAttribute("data-close-demo"), false);
    });
  });

  /* Segmented Tab Groups (Card 1 & Card 4) */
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

  /* Card 3: Filterable Parish Reports & Realistic Census Totals */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const registerListEl = document.getElementById("register-list");
  const censusViewTitleEl = document.getElementById("census-view-title");
  const censusBaptisedEl = document.getElementById("census-baptised");
  const censusNotBaptisedEl = document.getElementById("census-not-baptised");
  const censusMinistryEl = document.getElementById("census-ministry");
  const censusFamiliesEl = document.getElementById("census-families");

  function applyCensusFilter(filterKey) {
    const view = CENSUS_VIEWS[filterKey] || CENSUS_VIEWS.all;

    filterButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === filterKey));
    });

    if (censusViewTitleEl) censusViewTitleEl.textContent = view.title;
    if (censusBaptisedEl) censusBaptisedEl.textContent = String(view.baptised);
    if (censusNotBaptisedEl) censusNotBaptisedEl.textContent = String(view.notBaptised);
    if (censusMinistryEl) censusMinistryEl.textContent = String(view.ministry);
    if (censusFamiliesEl) censusFamiliesEl.textContent = String(view.families);

    if (registerListEl) {
      registerListEl.textContent = "";
      view.samples.forEach((item) => {
        const li = document.createElement("li");
        li.className = "register-row";

        const nameSpan = document.createElement("span");
        nameSpan.className = "reg-name";
        nameSpan.textContent = item.name;

        const metaSpan = document.createElement("span");
        metaSpan.className = "reg-meta tabular";
        metaSpan.textContent = item.meta;

        li.appendChild(nameSpan);
        li.appendChild(metaSpan);
        registerListEl.appendChild(li);
      });
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCensusFilter(btn.dataset.filter || "all");
    });
  });

  /* Card 5: Collapsible 3-Step Easter Rollout Toggle */
  const rolloutToggleBtn = document.getElementById("rollout-toggle-btn");
  const rolloutPanel = document.getElementById("rollout-panel");
  const rolloutIndicator = document.getElementById("rollout-indicator");

  if (rolloutToggleBtn && rolloutPanel) {
    rolloutToggleBtn.addEventListener("click", () => {
      const isOpening = rolloutPanel.hidden;
      rolloutPanel.hidden = !isOpening;
      rolloutToggleBtn.setAttribute("aria-expanded", String(isOpening));
      if (rolloutIndicator) {
        rolloutIndicator.textContent = isOpening ? "−" : "+";
      }
    });
  }

  /* Initialise */
  syncPersonalisation(DEFAULT_PARISH, DEFAULT_PRIEST, "init");
  applyCensusFilter("all");
  goToStep(0);
})();
