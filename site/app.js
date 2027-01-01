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
  // Preserves explicit user preference, never overrides direct guide URLs,
  // and keeps hash anchors (#privacy, #security, #demo, etc.) intact.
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

  all("[data-lang-choice]").forEach((link) => {
    link.addEventListener("click", () => {
      const code = link.dataset.langChoice;
      if (code) pref("language", code);
    });
  });

  // Sync adaptive native Light / Dark Ritavo screenshots with active site theme.
  function syncPictureForTheme(pic, isDark) {
    const base = pic.dataset.shotBase;
    if (!base) return;
    const ver = pic.dataset.assetVer ? `?v=${pic.dataset.assetVer}` : "";
    const target = isDark ? base : `${base}-light`;
    const srcEl = $("source", pic);
    const imgEl = $("img", pic);
    if (srcEl) srcEl.srcset = `/${target}.webp${ver}`;
    if (imgEl && !imgEl.src.endsWith(`/${target}.png${ver}`)) {
      imgEl.src = `/${target}.png${ver}`;
    }
  }

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    all("[data-theme-picture]").forEach((pic) => syncPictureForTheme(pic, isDark));
  }

  const initialTheme =
    pref("theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);

  const themeBtn = $("#theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.classList.contains("dark") ? "light" : "dark";
      pref("theme", next);
      applyTheme(next);
    });
  }

  // Accessible dropdown menus & hover/focus/tap/keyboard tooltip.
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

  // Hover & keyboard-focus enhancement for the 703 counter tooltip.
  // Clicking after hover pins the tooltip open instead of immediately toggling <details> shut.
  const canHover = matchMedia("(hover: hover) and (pointer: fine)");
  all("details[data-hover-tip]").forEach((tip) => {
    const summary = $("summary", tip);
    let closeTimer = null;
    let openedByHover = false;
    tip.addEventListener("mouseenter", () => {
      if (!canHover.matches) return;
      clearTimeout(closeTimer);
      if (!tip.open) {
        tip.open = true;
        openedByHover = true;
      }
    });
    tip.addEventListener("mouseleave", () => {
      if (!canHover.matches) return;
      if (!openedByHover) return;
      closeTimer = setTimeout(() => {
        if (openedByHover && !tip.matches(":focus-within")) {
          tip.open = false;
          openedByHover = false;
        }
      }, 150);
    });
    if (summary) {
      summary.addEventListener("click", (e) => {
        if (openedByHover) {
          e.preventDefault();
          openedByHover = false;
        }
      });
    }
    tip.addEventListener("toggle", () => {
      if (!tip.open) openedByHover = false;
    });
    tip.addEventListener("focusout", (e) => {
      if (!tip.contains(e.relatedTarget)) {
        tip.open = false;
        openedByHover = false;
      }
    });
  });

  // Pause hero ripple breathing animation when hero leaves viewport.
  const heroStage = $(".hero-stage");
  if (heroStage && "IntersectionObserver" in window && !reduced.matches) {
    const heroIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroStage.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    heroIo.observe(heroStage);
  }

  // Scrollytelling Workflow + Contained Interactive Sandbox Demo
  const sandbox = $("[data-sandbox]");
  if (sandbox) {
    const steps = all(".story-step");
    const stepBtns = all("[data-step-btn]");
    const stagePic = $("#stage-shot-picture");
    const stageImg = $("#stage-shot");
    const canvasEl = $("[data-sandbox-canvas]", sandbox);
    const pathEl = $("[data-sb-path]", sandbox);
    const markerEl = $("[data-sb-marker]", sandbox);
    const pts = all("[data-sb-pt]", sandbox);
    const progressEl = $("[data-sb-progress]", sandbox);
    const statusEl = $("[data-sb-status]", sandbox);
    const metricEl = $("[data-sb-metric]", sandbox);

    const PT_COORDS = [
      { x: 46, y: 156 },
      { x: 162, y: 72 },
      { x: 272, y: 108 },
    ];

    const labels = {
      ready: sandbox.dataset.stateReady || "",
      clicking: sandbox.dataset.stateClicking || "",
      recording: sandbox.dataset.stateRecording || "",
      replaying: sandbox.dataset.stateReplaying || "",
      stopped: sandbox.dataset.stateStopped || "",
    };

    let activeStep = 0;
    let rafId = null;
    let clickTimer = null;
    let mode = "idle"; // idle | click | record | replay
    let inViewport = true;
    let simClicks = 0;
    const pathLen = pathEl && typeof pathEl.getTotalLength === "function" ? pathEl.getTotalLength() : 320;
    if (pathEl) {
      pathEl.style.strokeDasharray = String(pathLen);
      pathEl.style.strokeDashoffset = String(pathLen);
    }

    function setMarker(x, y) {
      if (markerEl) markerEl.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    }

    function setProgress(pct, metricText) {
      if (progressEl) progressEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
      if (metricEl && metricText !== undefined) metricEl.textContent = metricText;
    }

    function clearPlayback() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (clickTimer !== null) {
        clearInterval(clickTimer);
        clickTimer = null;
      }
      if (canvasEl) canvasEl.classList.remove("is-running");
      pts.forEach((p) => p.classList.remove("is-hit"));
    }

    function setStep(idx) {
      activeStep = Math.max(0, Math.min(steps.length - 1, idx));
      steps.forEach((el, i) => el.classList.toggle("is-active", i === activeStep));
      stepBtns.forEach((btn) => {
        const isOn = Number(btn.dataset.stepBtn) === activeStep;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-pressed", String(isOn));
      });
      const stepEl = steps[activeStep];
      if (stepEl && stagePic && stageImg) {
        const base = stepEl.dataset.imgBase;
        const alt = stepEl.dataset.imgAlt;
        if (base) {
          stagePic.dataset.shotBase = base;
          syncPictureForTheme(stagePic, root.classList.contains("dark"));
        }
        if (alt) stageImg.alt = alt;
      }
    }

    function runClickerDemo() {
      clearPlayback();
      setStep(0);
      mode = "click";
      simClicks = 0;
      if (pathEl) pathEl.style.strokeDashoffset = String(pathLen);
      if (statusEl) statusEl.textContent = labels.clicking;

      const tick = () => {
        if (!inViewport) return;
        const ptIdx = simClicks % PT_COORDS.length;
        const pt = PT_COORDS[ptIdx];
        setMarker(pt.x, pt.y);
        pts.forEach((el, i) => {
          el.classList.remove("is-hit");
          if (i === ptIdx && !reduced.matches) {
            void el.getBoundingClientRect();
            el.classList.add("is-hit");
          }
        });
        simClicks++;
        setProgress((simClicks / 9) * 100, `${simClicks} · ${(simClicks * 0.25).toFixed(1)} s`);
        if (simClicks >= 9) {
          clearPlayback();
          mode = "idle";
          if (statusEl) statusEl.textContent = labels.stopped;
        }
      };

      if (reduced.matches) {
        setMarker(PT_COORDS[2].x, PT_COORDS[2].y);
        setProgress(100, "3 · 0.3 s");
        mode = "idle";
        return;
      }
      if (canvasEl) canvasEl.classList.add("is-running");
      tick();
      clickTimer = setInterval(tick, 320);
    }

    function runPathDemo(kind) {
      clearPlayback();
      setStep(kind === "record" ? 1 : 2);
      mode = kind;
      if (statusEl) statusEl.textContent = kind === "record" ? labels.recording : labels.replaying;

      if (reduced.matches || !pathEl) {
        if (pathEl) pathEl.style.strokeDashoffset = "0";
        setMarker(PT_COORDS[2].x, PT_COORDS[2].y);
        setProgress(100, "2.2 s");
        mode = "idle";
        return;
      }

      if (canvasEl) canvasEl.classList.add("is-running");
      const duration = kind === "record" ? 2400 : 1800;
      const start = performance.now();

      const frame = (now) => {
        if (!inViewport) {
          clearPlayback();
          mode = "idle";
          return;
        }
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const dist = eased * pathLen;
        const pt = pathEl.getPointAtLength(dist);
        setMarker(pt.x, pt.y);
        if (kind === "record") {
          pathEl.style.strokeDashoffset = String(pathLen * (1 - eased));
        } else {
          pathEl.style.strokeDashoffset = "0";
        }
        setProgress(eased * 100, `${((duration * eased) / 1000).toFixed(1)} s`);
        if (t < 1) {
          rafId = requestAnimationFrame(frame);
        } else {
          clearPlayback();
          mode = "idle";
          if (statusEl) statusEl.textContent = labels.ready;
        }
      };
      rafId = requestAnimationFrame(frame);
    }

    function stopDemo() {
      clearPlayback();
      mode = "idle";
      if (statusEl) statusEl.textContent = labels.stopped;
    }

    function resetDemo() {
      clearPlayback();
      mode = "idle";
      setStep(0);
      if (pathEl) pathEl.style.strokeDashoffset = String(pathLen);
      setMarker(PT_COORDS[0].x, PT_COORDS[0].y);
      setProgress(0, "0 · 0.0 s");
      if (statusEl) statusEl.textContent = labels.ready;
    }

    stepBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.stepBtn);
        setStep(idx);
        if (idx === 0) runClickerDemo();
        else if (idx === 1) runPathDemo("record");
        else runPathDemo("replay");
      });
    });

    all("[data-sb-action]", sandbox).forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.sbAction;
        if (act === "play") {
          if (activeStep === 0) runClickerDemo();
          else runPathDemo("replay");
        } else if (act === "record") {
          runPathDemo("record");
        } else if (act === "stop") {
          stopDemo();
        } else if (act === "reset") {
          resetDemo();
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mode !== "idle") {
        stopDemo();
      }
    });

    // Sync active chapter gently on desktop scroll without hijacking scroll.
    if ("IntersectionObserver" in window) {
      const visIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inViewport = entry.isIntersecting;
            if (!inViewport && mode !== "idle") {
              clearPlayback();
              mode = "idle";
            }
          });
        },
        { threshold: 0.05 }
      );
      visIo.observe(sandbox);

      if (!reduced.matches && matchMedia("(min-width: 961px)").matches) {
        const stepIo = new IntersectionObserver(
          (entries) => {
            if (mode !== "idle") return;
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const idx = Number(entry.target.dataset.step);
                if (!Number.isNaN(idx)) setStep(idx);
              }
            });
          },
          { rootMargin: "-30% 0px -48% 0px", threshold: 0.2 }
        );
        steps.forEach((s) => stepIo.observe(s));
      }
    }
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

  // Centralized v2 single-number counter (baseline 703 + new requests since cutover).
  // Versioned cache key ignores legacy v1 (692) format; never flashes 692 or 0;
  // monotonic guard prevents stale responses from rolling the number backward.
  const counterRoot = $("[data-counter-root]");
  const STATS_CACHE_KEY = "ritavo_counter_v2";
  const SYNC_INTERVAL_MS = 60000;
  const REFERENCE_BASE = counterRoot
    ? Number(counterRoot.dataset.referenceBase) || 703
    : 703;
  let displayedTotal = REFERENCE_BASE;
  let lastVerifiedTotal = null;
  let lastSyncAt = 0;

  try {
    const raw = sessionPref(STATS_CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw);
      if (
        cached &&
        cached.schemaVersion === 2 &&
        typeof cached.total === "number" &&
        Number.isFinite(cached.total) &&
        cached.total >= REFERENCE_BASE
      ) {
        lastVerifiedTotal = Math.floor(cached.total);
        displayedTotal = lastVerifiedTotal;
      }
    }
  } catch {}

  function renderTotal(nextTotal, animate = false) {
    if (!counterRoot) return;
    const totalEl = $("[data-counter-total]", counterRoot);
    if (!totalEl) return;
    const clean = Math.max(REFERENCE_BASE, Math.floor(nextTotal));
    // Never allow a stale response to roll the displayed total backward.
    if (clean < displayedTotal) return;
    const changed = clean > displayedTotal;
    displayedTotal = clean;

    if (changed && animate && !reduced.matches) {
      totalEl.classList.add("tick");
      requestAnimationFrame(() => {
        totalEl.textContent = String(clean);
        setTimeout(() => totalEl.classList.remove("tick"), 190);
      });
    } else {
      totalEl.textContent = String(clean);
    }
  }

  function commitVerifiedTotal(total, animate = false) {
    if (typeof total !== "number" || !Number.isFinite(total)) return;
    const clean = Math.max(REFERENCE_BASE, Math.floor(total));
    if (lastVerifiedTotal !== null && clean < lastVerifiedTotal) return;
    lastVerifiedTotal = clean;
    sessionPref(
      STATS_CACHE_KEY,
      JSON.stringify({ schemaVersion: 2, total: clean })
    );
    renderTotal(clean, animate);
  }

  if (counterRoot && lastVerifiedTotal !== null) {
    renderTotal(lastVerifiedTotal, false);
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
      if (data && data.schemaVersion === 2 && typeof data.total === "number") {
        commitVerifiedTotal(data.total, false);
      }
    } catch {
      // Preserve last verified total (or 703 reference) silently on error.
      if (lastVerifiedTotal !== null) {
        renderTotal(lastVerifiedTotal, false);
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

  // Non-blocking download activation tracking (supports mouse click & native Enter key).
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
            if (data && data.schemaVersion === 2 && typeof data.total === "number") {
              commitVerifiedTotal(data.total, true);
            }
          })
          .catch(() => {});
      } catch {}
    });
  });
})();
