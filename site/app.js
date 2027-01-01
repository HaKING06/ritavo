(() => {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const all = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  function pref(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch {}
    return null;
  }

  function sessionPref(k, v) {
    try {
      if (v === undefined) return sessionStorage.getItem(k);
      sessionStorage.setItem(k, v);
    } catch {}
    return null;
  }

  // First-visit Turkish experience on root `/` only:
  // - Never overrides explicit language choice or direct language subpages.
  // - Preserves hash fragments like /#privacy -> /tr/#privacy.
  const routeKey = root.dataset.routeKey || "";
  const homeTr = root.dataset.homeTr || "/tr/";
  if (routeKey === "home" && location.pathname === "/") {
    const savedLang = pref("language");
    const browserLang = (navigator.language || "").split("-")[0].toLowerCase();
    const shouldGoTr =
      savedLang === "tr" ||
      (!savedLang && browserLang === "tr" && !sessionPref("ritavo_auto_tr_done"));
    if (shouldGoTr) {
      sessionPref("ritavo_auto_tr_done", "1");
      location.replace(homeTr + location.hash);
      return;
    }
  }

  // Persist explicit language selection before navigating.
  all("[data-lang-choice]").forEach((link) => {
    link.addEventListener("click", () => {
      const code = link.dataset.langChoice;
      if (code) pref("language", code);
    });
  });

  // Theme initialization & toggle.
  const initialTheme =
    pref("theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.classList.toggle("dark", initialTheme === "dark");
  const themeBtn = $("#theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = root.classList.toggle("dark");
      pref("theme", isDark ? "dark" : "light");
    });
  }

  // Accessible <details data-menu> dismissal on Escape and outside click.
  const menus = all("details[data-menu]");
  document.addEventListener("click", (e) => {
    menus.forEach((m) => {
      if (m.open && !m.contains(e.target)) m.open = false;
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      menus.forEach((m) => {
        if (m.open) {
          m.open = false;
          const summary = $("summary", m);
          if (summary) summary.focus();
        }
      });
    }
  });

  // Inside Ritavo tabs (progressive enhancement; all panels stay visible when JS is off).
  const tabBtns = all(".tab-btn");
  const tabPanels = all(".tab-panel");
  const shotImg = $("#shot");
  const shotWebp = $("#shot-webp");
  if (tabBtns.length && tabPanels.length && shotImg) {
    const chooseTab = (idx) => {
      tabBtns.forEach((btn, n) => {
        const active = n === idx;
        btn.setAttribute("aria-pressed", String(active));
        btn.setAttribute("aria-expanded", String(active));
        if (tabPanels[n]) tabPanels[n].hidden = !active;
      });
      const activeBtn = tabBtns[idx];
      if (activeBtn) {
        const base = activeBtn.dataset.imgBase;
        const alt = activeBtn.dataset.imgAlt;
        const ver = new URL(shotImg.src, location.origin).search || "";
        if (base) {
          if (shotWebp) shotWebp.srcset = `/${base}.webp${ver}`;
          shotImg.src = `/${base}.png${ver}`;
        }
        if (alt) shotImg.alt = alt;
      }
    };
    tabBtns.forEach((btn, i) => btn.addEventListener("click", () => chooseTab(i)));
    chooseTab(0);
  }

  // Interactive keycap demo on Home pages.
  const stage = $(".stage");
  const statusEl = $("#status");
  if (stage && statusEl) {
    let demoTimer = null;
    let demoClicks = 0;
    const labels = {
      idle: stage.dataset.demoIdle || "",
      playing: stage.dataset.demoPlaying || "",
      recording: stage.dataset.demoRecording || "",
      stopped: stage.dataset.demoStopped || "",
    };
    const runDemo = (k) => {
      const btn = $(`[data-key="${k}"]`, stage);
      if (btn) {
        btn.classList.add("pressed");
        setTimeout(() => btn.classList.remove("pressed"), 180);
      }
      if (k === "logo") k = "play";
      if (k === "play" && demoTimer) k = "esc";
      clearInterval(demoTimer);
      demoTimer = null;
      stage.classList.toggle("active", k !== "esc");
      if (k === "play") {
        demoClicks = 0;
        const tick = () => {
          statusEl.textContent = `${labels.playing} · ${++demoClicks}`;
          if (demoClicks >= 20) runDemo("esc");
        };
        demoTimer = setInterval(tick, 250);
        tick();
      } else {
        statusEl.textContent = k === "rec" ? labels.recording : labels.stopped;
      }
    };
    all(".key", stage).forEach((b) =>
      b.addEventListener("click", () => runDemo(b.dataset.key))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && (demoTimer || stage.classList.contains("active"))) {
        runDemo("esc");
      }
    });

    // Scroll parallax (disabled under prefers-reduced-motion).
    const cluster = $(".cluster", stage);
    const waves = $(".waves", stage);
    const screenBox = $(".screen");
    let pending = false;
    const onScroll = () => {
      pending = false;
      if (reduced.matches) return;
      const y = Math.min(scrollY / Math.max(innerHeight, 1), 1);
      if (cluster) cluster.style.setProperty("--spin", `${y * 19}deg`);
      if (waves) waves.style.setProperty("--zoom", String(1 + y * 0.12));
      if (screenBox && shotImg) {
        const r = screenBox.getBoundingClientRect();
        shotImg.style.transform = `translateY(${Math.max(
          -18,
          Math.min(18, (r.top + r.height / 2 - innerHeight / 2) * 0.05)
        )}px)`;
      }
    };
    addEventListener(
      "scroll",
      () => {
        if (!pending) {
          pending = true;
          requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
  }

  // Subtle reveal animation (disabled under prefers-reduced-motion).
  if (!reduced.matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.animate(
            [
              { opacity: 0.25, transform: "translateY(18px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 480, easing: "ease-out" }
          );
          io.unobserve(e.target);
        }
      })
    );
    all(".ribbon>div,.guide-card,.end").forEach((el) => io.observe(el));
  }

  // Copy buttons for PowerShell & GitHub CLI commands.
  all("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const orig = btn.dataset.copyLabel || btn.textContent;
      const copied = btn.dataset.copiedLabel || "Copied ✓";
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        btn.textContent = copied;
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch {
        const sel = getSelection();
        if (sel) sel.selectAllChildren(target);
        btn.textContent = "Ctrl + C";
      }
    });
  });

  // Live download request counter + non-blocking POST /api/download tracking.
  const counterRoot = $("[data-counter-root]");
  const STATS_CACHE_KEY = "ritavo_last_verified_stats_v1";
  const SYNC_INTERVAL_MS = 60000;
  let lastVerified = null;
  let lastSyncAt = 0;

  try {
    const cached = sessionPref(STATS_CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (
        parsed &&
        typeof parsed.baseline === "number" &&
        typeof parsed.requests === "number" &&
        parsed.requests >= 0
      ) {
        lastVerified = parsed;
      }
    }
  } catch {}

  function formatDateForLocale(isoString, fallbackDate) {
    if (!isoString || typeof isoString !== "string") return fallbackDate;
    const m = isoString.match(/^(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : fallbackDate;
  }

  function renderCounterStats(data) {
    if (!counterRoot) return;
    const baseEl = $("[data-counter-baseline]", counterRoot);
    const extraEl = $("[data-counter-extra]", counterRoot);
    const reqEl = $("[data-counter-requests]", counterRoot);
    const labelEl = $("[data-counter-label]", counterRoot);
    const noteEl = $("[data-counter-note]", counterRoot);
    const baseline = Number(counterRoot.dataset.baseline) || 692;

    if (baseEl) baseEl.textContent = String(baseline);

    if (!data || typeof data.requests !== "number" || !Number.isFinite(data.requests)) {
      if (extraEl) extraEl.hidden = true;
      if (noteEl && counterRoot.dataset.fallbackNote) {
        noteEl.textContent = counterRoot.dataset.fallbackNote;
      }
      return;
    }

    const reqCount = Math.max(0, Math.floor(data.requests));
    const prevText = reqEl ? reqEl.textContent : "";
    if (extraEl) extraEl.hidden = false;
    if (reqEl) {
      const nextText = String(reqCount);
      if (prevText !== nextText && !reduced.matches) {
        reqEl.classList.add("tick");
        requestAnimationFrame(() => {
          reqEl.textContent = nextText;
          setTimeout(() => reqEl.classList.remove("tick"), 160);
        });
      } else {
        reqEl.textContent = nextText;
      }
    }
    if (labelEl) {
      labelEl.textContent =
        reqCount === 1
          ? counterRoot.dataset.reqSingular || "new download request"
          : counterRoot.dataset.reqPlural || "new download requests";
    }
    if (noteEl) {
      const dateStr = formatDateForLocale(
        data.trackingStartedAt,
        counterRoot.dataset.defaultDate || "2027-01-01"
      );
      noteEl.textContent = `${counterRoot.dataset.notePrefix || ""} ${dateStr} ${counterRoot.dataset.noteSuffix || ""}`.trim();
    }
  }

  function saveVerified(data) {
    lastVerified = {
      baseline: data.baseline,
      requests: data.requests,
      trackingStartedAt: data.trackingStartedAt || null,
    };
    sessionPref(STATS_CACHE_KEY, JSON.stringify(lastVerified));
    renderCounterStats(lastVerified);
  }

  async function refreshStats() {
    if (!counterRoot) return;
    lastSyncAt = Date.now();
    try {
      const res = await fetch("/api/stats", {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        credentials: "omit",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (
        typeof data?.baseline === "number" &&
        typeof data?.requests === "number" &&
        Number.isFinite(data.requests)
      ) {
        saveVerified(data);
        return;
      }
      throw new Error("Invalid stats payload");
    } catch {
      if (lastVerified) {
        renderCounterStats(lastVerified);
      } else {
        renderCounterStats(null);
      }
    }
  }

  if (counterRoot) {
    refreshStats();
    setInterval(() => {
      if (document.visibilityState === "visible") {
        refreshStats();
      }
    }, SYNC_INTERVAL_MS);
    document.addEventListener("visibilitychange", () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() - lastSyncAt >= SYNC_INTERVAL_MS
      ) {
        refreshStats();
      }
    });
  }

  function makeEventId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  // Track real download activations on all download links without delaying or blocking navigation.
  // Native Enter key on <a href> dispatches a single trusted click event -> no double-counting.
  let lastDownloadAt = 0;
  all("a.download").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (!e.isTrusted) return;
      const now = Date.now();
      if (now - lastDownloadAt < 2500) return;
      lastDownloadAt = now;

      const source = link.dataset.downloadSource || "hero";
      const eventId = makeEventId();
      try {
        fetch("/api/download", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ eventId, source }),
          keepalive: true,
          credentials: "omit",
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (
              data &&
              typeof data.baseline === "number" &&
              typeof data.requests === "number"
            ) {
              saveVerified(data);
            }
          })
          .catch(() => {});
      } catch {}
    });
  });
})();
