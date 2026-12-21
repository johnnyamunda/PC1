(() => {
  "use strict";

  const DEFAULT_PARISH = "St Joseph's Parish";
  const DEFAULT_PRIEST = "Fr Mthembu";
  const CANONICAL_URL = "https://johnnyamunda.github.io/PC1/";
  const DEMO_WHATSAPP_NUMBER = "27768750296";
  const DEMO_EMAIL = "john@laetare.co.za";
  const VARIANT = "PC1";

  /* Ad-blocker-proof ref code + fail-safe Umami event tracking */
  function cleanTag(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "")
      .slice(0, 24);
  }

  function parseTrackingContext() {
    let source = "";
    let campaign = "";
    try {
      const params = new URLSearchParams(window.location.search);
      source = cleanTag(params.get("utm_source") || params.get("src"));
      campaign = cleanTag(params.get("utm_campaign") || params.get("cmp"));
    } catch {
      /* ignore URL parsing issues */
    }
    const refCode = [VARIANT, source, campaign].filter(Boolean).join("-");
    return { variant: VARIANT, source, campaign, refCode };
  }

  const tracking = parseTrackingContext();

  function trackEvent(eventName, props = {}) {
    if (typeof window.umami === "undefined" || typeof window.umami.track !== "function") {
      return;
    }
    try {
      const payload = { variant: VARIANT };
      if (tracking.source) payload.source = tracking.source;
      if (tracking.campaign) payload.campaign = tracking.campaign;
      Object.assign(payload, props);
      window.umami.track(eventName, payload);
    } catch {
      /* ignore analytics errors */
    }
  }

  const cards = Array.from(document.querySelectorAll(".deck-card"));
  const stepButtons = Array.from(document.querySelectorAll("[data-step-btn]"));
  const totalSteps = cards.length;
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
      denominator: 480,
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        {
          name: "Thandiwe Ndlovu",
          meta: "Female · Choir · Sec A",
          detail: "Sec A · Birthday 14 March (7:00 AM WhatsApp scheduled) · Choir & Women's League",
        },
        {
          name: "Sipho Khumalo",
          meta: "Male · Lector · Sec A",
          detail: "Sec A · Wedding anniversary 22 April · Parish Council & Lector",
        },
        {
          name: "Siphesihle Ndlovu",
          meta: "Child (10) · Altar Server",
          detail: "Sec A · Baptised · Linked to Ndlovu Family (4 members)",
        },
        {
          name: "Lukas van der Merwe",
          meta: "Male · RCIA · Sec A",
          detail: "Sec A · Newcomer (Day 12 of 30-day priest reminder) · RCIA Easter preparation",
        },
      ],
    },
    male: {
      title: "Male Parishioners — 204 Members",
      denominator: 204,
      baptised: 188,
      notBaptised: 16,
      ministry: 48,
      families: 141,
      samples: [
        {
          name: "Sipho Khumalo",
          meta: "Baptised · Lector · Sec A",
          detail: "Sec A · Birthday 9 June · Serves at 08:30 Mass rotation",
        },
        {
          name: "Lukas van der Merwe",
          meta: "Not Baptised · RCIA · Sec A",
          detail: "Sec A · Newcomer (Day 12 of 30-day priest reminder) · Easter Vigil candidate",
        },
        {
          name: "Bongani Zulu",
          meta: "Baptised · Men's Guild · Sec B",
          detail: "Sec B · Men's Guild treasurer · Next birthday 3 May",
        },
        {
          name: "Aiden Naidoo",
          meta: "Baptised · Child (8) · Sec B",
          detail: "Sec B · Catechism Year 2 · Linked to Naidoo Family",
        },
      ],
    },
    female: {
      title: "Female Parishioners — 276 Members",
      denominator: 276,
      baptised: 254,
      notBaptised: 22,
      ministry: 76,
      families: 156,
      samples: [
        {
          name: "Thandiwe Ndlovu",
          meta: "Baptised · Choir · Sec A",
          detail: "Sec A · Birthday 14 March (7:00 AM WhatsApp scheduled) · Choir & Women's League",
        },
        {
          name: "Priya Naidoo",
          meta: "Baptised · Choir · Sec B",
          detail: "Sec B · Organist & Choir · Linked to Naidoo Family (3 members)",
        },
        {
          name: "Nomsa Dlamini",
          meta: "Baptised · St Vincent de Paul",
          detail: "Sec B · Home visitation volunteer · 5 family members linked",
        },
        {
          name: "Zanele Mokoena",
          meta: "Not Baptised · RCIA · Sec B",
          detail: "Sec B · Newcomer (Day 8 of 30-day reminder) · Preparing for Baptism",
        },
      ],
    },
    children: {
      title: "Children (Under 18) — 118 Members",
      denominator: 118,
      baptised: 94,
      notBaptised: 24,
      ministry: 22,
      families: 68,
      samples: [
        {
          name: "Siphesihle Ndlovu",
          meta: "Age 10 · Altar Server · Baptised",
          detail: "Sec A · Next birthday 28 July · Parent contact verified on WhatsApp",
        },
        {
          name: "Aiden Naidoo",
          meta: "Age 8 · Catechism · Baptised",
          detail: "Sec B · First Holy Communion cohort 2027",
        },
        {
          name: "Lethabo Khumalo",
          meta: "Age 14 · Youth Choir · Baptised",
          detail: "Sec A · Confirmation preparation · Linked to Khumalo Family",
        },
        {
          name: "Mia van der Merwe",
          meta: "Age 5 · Infant Preparation",
          detail: "Sec A · Parents attending baptismal prep session 18 March",
        },
      ],
    },
    ministry: {
      title: "In Ministry — 124 Active Members",
      denominator: 124,
      baptised: 119,
      notBaptised: 5,
      ministry: 124,
      families: 89,
      samples: [
        {
          name: "Thandiwe Ndlovu",
          meta: "Choir & Women's League",
          detail: "Sec A · Birthday 14 March (7:00 AM WhatsApp scheduled) · Active 6 years",
        },
        {
          name: "Sipho Khumalo",
          meta: "Parish Council & Lector",
          detail: "Sec A · Lector coordinator · Wedding anniversary 22 April",
        },
        {
          name: "Siphesihle Ndlovu",
          meta: "Altar Server · Sec A",
          detail: "Sec A · 10:00 Mass altar team · Linked to Ndlovu Family",
        },
        {
          name: "Nomsa Dlamini",
          meta: "St Vincent de Paul · Sec B",
          detail: "Sec B · Coordinates monthly parish food parcels",
        },
      ],
    },
    families: {
      title: "Registered Families — 162 Households (480 Members)",
      denominator: 480,
      baptised: 442,
      notBaptised: 38,
      ministry: 124,
      families: 162,
      samples: [
        {
          name: "Ndlovu Family",
          meta: "4 members · Sec A · 2 in ministry",
          detail: "Sec A · Next family birthday: 14 March · WhatsApp & email verified",
        },
        {
          name: "Khumalo Family",
          meta: "3 members · Sec A · 2 in ministry",
          detail: "Sec A · Wedding anniversary: 22 April · Lector & Youth Choir",
        },
        {
          name: "Naidoo Family",
          meta: "3 members · Sec B · 1 in ministry",
          detail: "Sec B · Next family birthday: 19 May · Catechism parent linked",
        },
        {
          name: "Dlamini Family",
          meta: "5 members · Sec B · 1 in ministry",
          detail: "Sec B · Home visit logged 4 March · St Vincent de Paul",
        },
      ],
    },
  };

  let currentStep = 0;
  let replyTimer = null;
  let personaliseTracked = false;
  const seenSteps = new Set([0]);

  const refsModal = document.getElementById("refs-modal");
  const openRefsBtn = document.getElementById("open-refs-btn");
  const closeRefsBtn = document.getElementById("close-refs-btn");

  /* Step Navigation & 5-Segment Progress Rail */
  function goToStep(index) {
    const clamped = Math.max(0, Math.min(totalSteps - 1, index));
    currentStep = clamped;
    if (clamped > 0 && !seenSteps.has(clamped)) {
      seenSteps.add(clamped);
      trackEvent("step_view", { step: clamped + 1 });
    }

    cards.forEach((card, idx) => {
      card.hidden = idx !== currentStep;
    });

    stepButtons.forEach((btn, idx) => {
      if (idx < currentStep) {
        btn.dataset.state = "done";
        btn.removeAttribute("aria-current");
      } else if (idx === currentStep) {
        btn.dataset.state = "active";
        btn.setAttribute("aria-current", "step");
      } else {
        btn.dataset.state = "todo";
        btn.removeAttribute("aria-current");
      }
    });

    const isLastStep = currentStep === totalSteps - 1;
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

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-step-btn"));
      if (!Number.isNaN(idx)) goToStep(idx);
    });
  });

  /* Logo Click -> Return to Home (Card 1) */
  document.querySelectorAll("[data-go-home]").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      setDrawerOpen(false);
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

  if (offerBackBtn) {
    offerBackBtn.addEventListener("click", () => goToStep(totalSteps - 2));
  }

  /* Keyboard Left/Right & Escape Modal Support */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && refsModal && !refsModal.hidden) {
      setRefsModalOpen(false);
      return;
    }
    if (refsModal && !refsModal.hidden) return;

    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (document.activeElement?.getAttribute("role") === "tab") return;

    if (event.key === "ArrowRight" && currentStep < totalSteps - 1) {
      goToStep(currentStep + 1);
    } else if (event.key === "ArrowLeft" && currentStep > 0) {
      goToStep(currentStep - 1);
    }
  });

  /* Touch Swipe Support (guarded against interactive elements & modal) */
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEligible = false;

  document.addEventListener(
    "touchstart",
    (event) => {
      touchEligible = false;
      if (event.touches.length !== 1) return;
      if (refsModal && !refsModal.hidden) return;
      if (event.target.closest("input, textarea, button, a, .filter-row, .modal-card")) return;

      touchEligible = true;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (event) => {
      if (!touchEligible || event.changedTouches.length !== 1) return;
      touchEligible = false;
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

  /* Personalisation Drawer & Three-Way Input Sync (Header, Card 2, Card 5) */
  const parishInput = document.getElementById("parish-name");
  const priestInput = document.getElementById("priest-signature");
  const c2ParishInput = document.getElementById("c2-parish-name");
  const c2PriestInput = document.getElementById("c2-priest-signature");
  const offerParishInput = document.getElementById("offer-parish-name");
  const offerPriestInput = document.getElementById("offer-priest-signature");
  const toggleDrawerBtn = document.getElementById("toggle-drawer-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const contextDrawer = document.getElementById("context-drawer");
  const resetBtn = document.getElementById("reset-personalisation");

  const demoBtn = document.getElementById("cta-book-demo");
  const forwardBtn = document.getElementById("cta-forward-secretary");
  const emailLink = document.getElementById("cta-email-demo");
  const requestRefsBtn = document.getElementById("cta-request-refs");
  const requestRefsEmail = document.getElementById("cta-request-refs-email");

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
    const base =
      window.location.protocol === "https:" &&
      window.location.hostname !== "localhost"
        ? window.location.href.split("#")[0].split("?")[0]
        : CANONICAL_URL;
    return `${base}?utm_source=forward&utm_campaign=parish_share`;
  }

  function syncPersonalisation(rawParishValue, rawPriestValue, source) {
    if (source !== "top" && parishInput && priestInput) {
      parishInput.value = rawParishValue;
      priestInput.value = rawPriestValue;
    }
    if (source !== "card2" && c2ParishInput && c2PriestInput) {
      c2ParishInput.value = rawParishValue;
      c2PriestInput.value = rawPriestValue;
    }
    if (source !== "offer" && offerParishInput && offerPriestInput) {
      offerParishInput.value = rawParishValue;
      offerPriestInput.value = rawPriestValue;
    }

    const parish = rawParishValue.trim() || DEFAULT_PARISH;
    const priest = rawPriestValue.trim() || DEFAULT_PRIEST;

    if (
      source !== "init" &&
      source !== "reset" &&
      !personaliseTracked &&
      (parish !== DEFAULT_PARISH || priest !== DEFAULT_PRIEST)
    ) {
      personaliseTracked = true;
      trackEvent("personalise_used", { input_location: source });
    }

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
        `a 15-minute remote demo for ${parish} (${priest}). [Ref: ${tracking.refCode}]`;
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
        `and book a 15-minute remote demo for ${parish}.\n\nWarm regards,\n${priest}` +
        `\n\n[Ref: ${tracking.refCode}]`;
      emailLink.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    if (requestRefsBtn) {
      const refsMessage =
        `Good day Dr Nyamunda. Please share the full signed parish reference letters for ${parish} (${priest}). [Ref: ${tracking.refCode}]`;
      requestRefsBtn.href =
        `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(refsMessage)}`;
    }

    if (requestRefsEmail) {
      const subject = `Request for Signed Parish References — ${parish}`;
      const body =
        `Good day Dr Nyamunda,\n\nPlease share the full signed parish reference letters ` +
        `for the Pastoral Care System.\n\nWarm regards,\n${priest}\n${parish}` +
        `\n\n[Ref: ${tracking.refCode}]`;
      requestRefsEmail.href =
        `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  if (parishInput && priestInput) {
    const onTopInput = () =>
      syncPersonalisation(parishInput.value, priestInput.value, "top");
    parishInput.addEventListener("input", onTopInput);
    priestInput.addEventListener("input", onTopInput);
  }

  if (c2ParishInput && c2PriestInput) {
    const onCard2Input = () =>
      syncPersonalisation(c2ParishInput.value, c2PriestInput.value, "card2");
    c2ParishInput.addEventListener("input", onCard2Input);
    c2PriestInput.addEventListener("input", onCard2Input);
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

  /* Card 2: Replay 7:00 AM WhatsApp Send Animation */
  const waReplayBtn = document.getElementById("wa-replay-btn");
  const waTyping = document.getElementById("wa-typing");
  const waReply = document.getElementById("wa-reply");
  const waStatusText = document.getElementById("wa-status-text");

  if (waReplayBtn && waTyping && waReply && waStatusText) {
    waReplayBtn.addEventListener("click", () => {
      trackEvent("wa_replay_clicked");
      if (replyTimer) {
        clearTimeout(replyTimer);
        replyTimer = null;
      }

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        waTyping.hidden = true;
        waReply.hidden = false;
        waReply.classList.remove("is-entering");
        waStatusText.textContent = "Delivered";
        return;
      }

      waReply.hidden = true;
      waReply.classList.add("is-entering");
      waTyping.hidden = false;
      waStatusText.textContent = "Sending…";

      replyTimer = window.setTimeout(() => {
        waTyping.hidden = true;
        waReply.hidden = false;
        waStatusText.textContent = "Delivered";
        requestAnimationFrame(() => {
          waReply.classList.remove("is-entering");
        });
        replyTimer = null;
      }, 650);
    });
  }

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

  /* Card 3: Filterable Census, Animated Proportion Bars & Expandable Pastoral Rows */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const registerListEl = document.getElementById("register-list");
  const censusViewTitleEl = document.getElementById("census-view-title");
  const censusBaptisedEl = document.getElementById("census-baptised");
  const censusNotBaptisedEl = document.getElementById("census-not-baptised");
  const censusMinistryEl = document.getElementById("census-ministry");
  const censusFamiliesEl = document.getElementById("census-families");
  const barBaptisedEl = document.getElementById("bar-baptised");
  const barBaptisedLabelEl = document.getElementById("bar-baptised-label");
  const barMinistryEl = document.getElementById("bar-ministry");
  const barMinistryLabelEl = document.getElementById("bar-ministry-label");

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

    const bapPct = Math.round((view.baptised / view.denominator) * 100);
    const minPct = Math.round((view.ministry / view.denominator) * 100);

    if (barBaptisedEl) barBaptisedEl.style.width = `${bapPct}%`;
    if (barBaptisedLabelEl) {
      barBaptisedLabelEl.textContent = `${bapPct}% (${view.baptised} / ${view.denominator})`;
    }
    if (barMinistryEl) barMinistryEl.style.width = `${minPct}%`;
    if (barMinistryLabelEl) {
      barMinistryLabelEl.textContent = `${minPct}% (${view.ministry} / ${view.denominator})`;
    }

    if (registerListEl) {
      registerListEl.textContent = "";
      view.samples.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "register-item";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "register-btn";
        const detailId = `reg-detail-${filterKey}-${idx}`;
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-controls", detailId);

        const textWrap = document.createElement("span");
        textWrap.className = "reg-text";

        const nameSpan = document.createElement("span");
        nameSpan.className = "reg-name";
        nameSpan.textContent = item.name;

        const metaSpan = document.createElement("span");
        metaSpan.className = "reg-meta tabular";
        metaSpan.textContent = item.meta;

        textWrap.appendChild(nameSpan);
        textWrap.appendChild(metaSpan);

        const toggleSpan = document.createElement("span");
        toggleSpan.className = "reg-toggle";
        toggleSpan.setAttribute("aria-hidden", "true");
        toggleSpan.textContent = "+";

        btn.appendChild(textWrap);
        btn.appendChild(toggleSpan);

        const detailDiv = document.createElement("div");
        detailDiv.id = detailId;
        detailDiv.className = "register-detail";
        detailDiv.hidden = true;
        detailDiv.textContent = item.detail;

        btn.addEventListener("click", () => {
          const isExpanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!isExpanded));
          detailDiv.hidden = isExpanded;
          toggleSpan.textContent = isExpanded ? "+" : "−";
        });

        li.appendChild(btn);
        li.appendChild(detailDiv);
        registerListEl.appendChild(li);
      });
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterKey = btn.dataset.filter || "all";
      trackEvent("census_filter_clicked", { filter: filterKey });
      applyCensusFilter(filterKey);
    });
  });

  /* Card 5: Billing View Toggle */
  const billMonthlyBtn = document.getElementById("bill-monthly");
  const billAnnualBtn = document.getElementById("bill-annual");
  const billNoteEl = document.getElementById("bill-note");
  const timelinePriceChip = document.getElementById("timeline-price-chip");

  function setBillingView(mode) {
    const isAnnual = mode === "annual";
    if (billMonthlyBtn) billMonthlyBtn.setAttribute("aria-selected", String(!isAnnual));
    if (billAnnualBtn) billAnnualBtn.setAttribute("aria-selected", String(isAnnual));
    if (billNoteEl) {
      billNoteEl.textContent = isAnnual
        ? "Annual parish billing includes a discount on the R 399,00/mo rate—WhatsApp costs remain included. Ask during your 15-min demo."
        : "Month-to-month after your 2 free months. Automated birthday WhatsApp messages included.";
    }
    if (timelinePriceChip) {
      timelinePriceChip.textContent = isAnnual ? "Annual discount" : "R 399,00 / mo";
    }
  }

  if (billMonthlyBtn) {
    billMonthlyBtn.addEventListener("click", () => {
      trackEvent("billing_toggled", { plan: "monthly" });
      setBillingView("monthly");
    });
  }
  if (billAnnualBtn) {
    billAnnualBtn.addEventListener("click", () => {
      trackEvent("billing_toggled", { plan: "annual" });
      setBillingView("annual");
    });
  }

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

  /* Card 5: Optional Priest References Modal */
  function setRefsModalOpen(open) {
    if (!refsModal) return;
    refsModal.hidden = !open;
    document.body.classList.toggle("modal-open", open);
    if (open && closeRefsBtn) {
      closeRefsBtn.focus();
    } else if (!open && openRefsBtn) {
      openRefsBtn.focus();
    }
  }

  if (openRefsBtn) {
    openRefsBtn.addEventListener("click", () => {
      trackEvent("refs_modal_opened");
      setRefsModalOpen(true);
    });
  }
  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      trackEvent("cta_click", { action: "whatsapp_demo" });
    });
  }
  if (emailLink) {
    emailLink.addEventListener("click", () => {
      trackEvent("cta_click", { action: "email_demo" });
    });
  }
  if (forwardBtn) {
    forwardBtn.addEventListener("click", () => {
      trackEvent("cta_click", { action: "forward_secretary" });
    });
  }
  if (requestRefsBtn) {
    requestRefsBtn.addEventListener("click", () => {
      trackEvent("cta_click", { action: "whatsapp_refs" });
    });
  }
  if (requestRefsEmail) {
    requestRefsEmail.addEventListener("click", () => {
      trackEvent("cta_click", { action: "email_refs" });
    });
  }
  if (closeRefsBtn) {
    closeRefsBtn.addEventListener("click", () => setRefsModalOpen(false));
  }
  if (refsModal) {
    refsModal.addEventListener("click", (event) => {
      if (event.target === refsModal) {
        setRefsModalOpen(false);
      }
    });
  }

  /* Initialise */
  syncPersonalisation(DEFAULT_PARISH, DEFAULT_PRIEST, "init");
  applyCensusFilter("all");
  setBillingView("monthly");
  goToStep(0);
})();
