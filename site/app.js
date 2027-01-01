(() => {
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const all = (s, ctx = document) => [...ctx.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = matchMedia("(hover: hover) and (pointer: fine)");
  const isLowPower =
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    Boolean(navigator.connection && navigator.connection.saveData);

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

  // Pause CSS animations cleanly whenever tab is backgrounded.
  function syncVisibilityClass() {
    root.classList.toggle("is-hidden-tab", document.visibilityState !== "visible");
  }
  syncVisibilityClass();
  document.addEventListener("visibilitychange", syncVisibilityClass);

  // Adaptive native Light / Dark Ritavo screenshots synced with active theme.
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

  // Smooth theme switching with View Transitions API (radial clip-path reveal from toggle).
  const themeBtn = $("#theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.classList.contains("dark") ? "light" : "dark";
      pref("theme", next);

      if (
        !reduced.matches &&
        !isLowPower &&
        typeof document.startViewTransition === "function"
      ) {
        const rect = themeBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const maxR = Math.hypot(
          Math.max(x, innerWidth - x),
          Math.max(y, innerHeight - y)
        );
        root.style.setProperty("--vt-x", `${x.toFixed(0)}px`);
        root.style.setProperty("--vt-y", `${y.toFixed(0)}px`);
        root.style.setProperty("--vt-r", `${Math.ceil(maxR)}px`);
        try {
          document.startViewTransition(() => applyTheme(next));
          return;
        } catch {}
      }
      applyTheme(next);
    });
  }

  // Accessible dropdown menus (Language & Mobile Navigation).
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
  all(".nav-menu a").forEach((a) => {
    a.addEventListener("click", () => {
      const dd = a.closest("details[data-menu]");
      if (dd) dd.open = false;
    });
  });

  // =========================================================================
  // 1. HERO 3D MECHANICAL 4-KEY DECK (ESC · F7 · F8 · F9)
  // Purely visual in-page interactive demo — never intercepts OS shortcuts.
  // =========================================================================
  const deck = $("[data-hero-deck]");
  if (deck) {
    const rig = $("[data-deck-rig]", deck);
    const keys = all("[data-deck-key]", deck);
    const statusEl = $("[data-deck-status]", deck);
    const metricEl = $("[data-deck-metric]", deck);
    const burstEl = $("[data-deck-burst]", deck);
    const waveEl = $("[data-deck-wave]", deck);

    const states = {
      idle: deck.dataset.stateIdle || "",
      f7: deck.dataset.stateF7 || "",
      f8: deck.dataset.stateF8 || "",
      f9: deck.dataset.stateF9 || "",
      esc: deck.dataset.stateEsc || "",
    };

    const DEMO_SEQ = ["f7", "f8", "f9", "esc"];
    const BASE_RX = 11;
    const BASE_RY = -8;
    let curRx = BASE_RX;
    let curRy = BASE_RY;
    let tgtRx = BASE_RX;
    let tgtRy = BASE_RY;
    let tiltRaf = null;
    let deckVisible = true;
    let demoStep = 0;
    let demoTimer = null;
    let metricTimer = null;
    let resumeTimer = null;
    let lockedCount = 0;

    function stopMetricTicker() {
      if (metricTimer !== null) {
        clearInterval(metricTimer);
        metricTimer = null;
      }
    }

    function setWave(kind) {
      if (!waveEl) return;
      if (kind === "f7") {
        waveEl.setAttribute("d", "M2 9 Q10 2 16 9 T32 9 T48 9 T64 9 L70 9");
      } else if (kind === "f8") {
        waveEl.setAttribute("d", "M2 9 L20 9 L24 3 L28 15 L32 9 L50 9 L54 4 L58 14 L62 9 L70 9");
      } else if (kind === "f9") {
        waveEl.setAttribute("d", "M2 9 L12 9 L15 2 L18 16 L21 9 L33 9 L36 2 L39 16 L42 9 L54 9 L57 2 L60 16 L63 9 L70 9");
      } else {
        waveEl.setAttribute("d", "M2 9 Q10 9 16 9 T32 9 T48 9 T64 9 L70 9");
      }
    }

    function triggerBurst(cls) {
      if (!burstEl || reduced.matches) return;
      burstEl.classList.remove("is-ripple", "is-lock");
      void burstEl.getBoundingClientRect();
      burstEl.classList.add(cls);
    }

    function activateKey(code, { userInitiated = false } = {}) {
      const btn = keys.find((k) => k.dataset.deckKey === code);
      if (!btn) return;

      stopMetricTicker();
      deck.dataset.mode = code;

      keys.forEach((k) => {
        const match = k === btn;
        k.classList.toggle("is-active", match);
        k.setAttribute("aria-pressed", String(match));
      });

      // Physical press + mechanical spring rebound
      btn.classList.add("is-pressed");
      setTimeout(() => btn.classList.remove("is-pressed"), 190);

      if (statusEl && states[code]) statusEl.textContent = states[code];
      setWave(code);

      if (code === "f7") {
        let elapsed = 0;
        if (metricEl) metricEl.textContent = "REC 0.0 s";
        if (!reduced.matches) {
          metricTimer = setInterval(() => {
            if (!deckVisible || document.visibilityState !== "visible") {
              stopMetricTicker();
              return;
            }
            elapsed += 0.2;
            if (metricEl) metricEl.textContent = `REC ${elapsed.toFixed(1)} s`;
            if (elapsed >= 2.2) stopMetricTicker();
          }, 200);
        }
      } else if (code === "f8") {
        lockedCount = (lockedCount % 256) + 1;
        const x = 420 + ((lockedCount * 137) % 980);
        const y = 260 + ((lockedCount * 89) % 520);
        if (metricEl) {
          metricEl.textContent = `PT ${String(lockedCount).padStart(2, "0")} · ${x},${y}`;
        }
        triggerBurst("is-lock");
      } else if (code === "f9") {
        let pulses = 1;
        if (metricEl) metricEl.textContent = "100 ms · ×1";
        triggerBurst("is-ripple");
        if (!reduced.matches) {
          metricTimer = setInterval(() => {
            if (!deckVisible || document.visibilityState !== "visible") {
              stopMetricTicker();
              return;
            }
            pulses++;
            if (metricEl) metricEl.textContent = `100 ms · ×${pulses}`;
            if (pulses <= 3) triggerBurst("is-ripple");
            if (pulses >= 5) stopMetricTicker();
          }, 420);
        }
      } else if (code === "esc") {
        if (burstEl) burstEl.classList.remove("is-ripple", "is-lock");
        if (metricEl) metricEl.textContent = "IDLE · 0 ms";
      }

      if (userInitiated) {
        pauseAutoDemo();
        clearTimeout(resumeTimer);
        if (!reduced.matches) {
          resumeTimer = setTimeout(() => {
            if (deckVisible && document.visibilityState === "visible") {
              startAutoDemo();
            }
          }, 12000);
        }
      }
    }

    function pauseAutoDemo() {
      if (demoTimer !== null) {
        clearInterval(demoTimer);
        demoTimer = null;
      }
      stopMetricTicker();
    }

    function startAutoDemo() {
      if (reduced.matches || isLowPower || demoTimer !== null) return;
      demoTimer = setInterval(() => {
        if (!deckVisible || document.visibilityState !== "visible") return;
        const nextCode = DEMO_SEQ[demoStep % DEMO_SEQ.length];
        demoStep++;
        activateKey(nextCode, { userInitiated: false });
      }, 2700);
    }

    keys.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateKey(btn.dataset.deckKey, { userInitiated: true });
      });
    });

    // Pointer-reactive damped 3D perspective & per-key specular glint (desktop fine pointer only).
    function stepTilt() {
      const dx = tgtRx - curRx;
      const dy = tgtRy - curRy;
      curRx += dx * 0.14;
      curRy += dy * 0.14;
      if (rig) {
        rig.style.setProperty("--rx", `${curRx.toFixed(2)}deg`);
        rig.style.setProperty("--ry", `${curRy.toFixed(2)}deg`);
      }
      if (Math.abs(dx) > 0.04 || Math.abs(dy) > 0.04) {
        tiltRaf = requestAnimationFrame(stepTilt);
      } else {
        tiltRaf = null;
      }
    }

    function requestTilt() {
      if (tiltRaf === null && deckVisible && document.visibilityState === "visible") {
        tiltRaf = requestAnimationFrame(stepTilt);
      }
    }

    if (canHover.matches && !reduced.matches && !isLowPower) {
      deck.addEventListener("pointermove", (e) => {
        if (!deckVisible || e.pointerType !== "mouse") return;
        const rect = deck.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        tgtRx = BASE_RX - ny * 15;
        tgtRy = BASE_RY + nx * 16;
        requestTilt();

        // Update specular reflection highlight on each keycap
        const gx = Math.max(8, Math.min(92, (nx + 0.5) * 100));
        const gy = Math.max(8, Math.min(92, (ny + 0.5) * 100));
        keys.forEach((k) => {
          k.style.setProperty("--lx", `${gx.toFixed(0)}%`);
          k.style.setProperty("--ly", `${gy.toFixed(0)}%`);
        });
      });

      deck.addEventListener("pointerleave", () => {
        tgtRx = BASE_RX;
        tgtRy = BASE_RY;
        requestTilt();
      });
    }

    // Viewport & tab visibility pause governor
    if ("IntersectionObserver" in window) {
      const deckIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            deckVisible = entry.isIntersecting;
            deck.classList.toggle("in-view", deckVisible && !reduced.matches);
            if (!deckVisible) {
              pauseAutoDemo();
              if (tiltRaf !== null) {
                cancelAnimationFrame(tiltRaf);
                tiltRaf = null;
              }
            } else if (!reduced.matches && !isLowPower) {
              startAutoDemo();
            }
          });
        },
        { threshold: 0.12 }
      );
      deckIo.observe(deck);
    } else if (!reduced.matches) {
      deck.classList.add("in-view");
    }

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible") {
        pauseAutoDemo();
      } else if (deckVisible && !reduced.matches && !isLowPower) {
        startAutoDemo();
      }
    });

    // Kick off first gentle auto-demo cue shortly after load
    if (!reduced.matches && !isLowPower) {
      setTimeout(() => {
        if (deckVisible && document.visibilityState === "visible" && !deck.dataset.mode) {
          activateKey("f9", { userInitiated: false });
          demoStep = 0;
          startAutoDemo();
        }
      }, 1600);
    }
  }

  // =========================================================================
  // 2. GSAP + SCROLLTRIGGER CHOREOGRAPHY & SLIDING NAV INDICATOR
  // Non-blocking entrance: never traps LCP headline at opacity 0.
  // =========================================================================
  const navBar = $("[data-primary-nav]");
  const navIndicator = $("[data-nav-indicator]");
  const navLinks = navBar ? all("a[data-nav-section]", navBar) : [];

  function moveNavIndicator(sectionId) {
    if (!navBar || !navIndicator) return;
    const target = navLinks.find((a) => a.dataset.navSection === sectionId);
    navLinks.forEach((a) => a.classList.toggle("is-current", a === target));
    if (!target || navBar.offsetParent === null) {
      navIndicator.classList.remove("is-visible");
      return;
    }
    const navRect = navBar.getBoundingClientRect();
    const linkRect = target.getBoundingClientRect();
    const inset = 14;
    const x = linkRect.left - navRect.left + inset;
    const w = Math.max(18, linkRect.width - inset * 2);
    navIndicator.style.width = `${w.toFixed(0)}px`;
    navIndicator.style.transform = `translate3d(${x.toFixed(0)}px, 0, 0) scaleX(1)`;
    navIndicator.classList.add("is-visible");
  }

  if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Track active section for sliding nav indicator across all devices
    const trackedSections = all("[data-nav-target]");
    trackedSections.forEach((sec) => {
      const id = sec.dataset.navTarget;
      ScrollTrigger.create({
        trigger: sec,
        start: "top 44%",
        end: "bottom 44%",
        onEnter: () => moveNavIndicator(id),
        onEnterBack: () => moveNavIndicator(id),
      });
    });

    if (trackedSections.length) {
      ScrollTrigger.create({
        trigger: trackedSections[0],
        start: "top 50%",
        onLeaveBack: () => moveNavIndicator(null),
      });
    }

    window.addEventListener("resize", () => {
      const current = navLinks.find((a) => a.classList.contains("is-current"));
      if (current) moveNavIndicator(current.dataset.navSection);
    });

    if (!reduced.matches) {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Masked kinetic hero entrance (keeps opacity: 1 on H1 for zero LCP penalty)
        const h1Lines = all(".h1-inner");
        if (h1Lines.length) {
          gsap.from(h1Lines, {
            yPercent: 52,
            duration: 0.62,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });
        }

        const heroKeys = all(".key-body");
        if (heroKeys.length) {
          gsap.from(heroKeys, {
            y: 18,
            scale: 0.96,
            duration: 0.56,
            stagger: 0.06,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });
        }

        // Spec ledger crisp upward rhythm
        const ledgerCells = all("[data-anim-ledger] .ledger-cell");
        if (ledgerCells.length) {
          gsap.from(ledgerCells, {
            y: 16,
            opacity: 0,
            duration: 0.48,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-anim-ledger]",
              start: "top 88%",
              once: true,
            },
          });
        }

        // Product screenshot scroll-linked subtle depth scrub (desktop & non-low-power)
        const productFrame = $("[data-product-frame]");
        if (productFrame && !isLowPower) {
          gsap.fromTo(
            productFrame,
            { y: 18 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: "#workflow",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55,
              },
            }
          );
        }

        // Guides ledger architectural slide
        const guideRows = all("[data-anim-guides] .guide-row");
        if (guideRows.length) {
          gsap.from(guideRows, {
            x: -14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-anim-guides]",
              start: "top 86%",
              once: true,
            },
          });
        }

        // Security vault gentle architectural elevation
        const vault = $("[data-anim-vault]");
        if (vault) {
          gsap.from(vault, {
            y: 22,
            opacity: 0,
            duration: 0.58,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: vault,
              start: "top 86%",
              once: true,
            },
          });
        }

        // Closing monument concentric rings scrub rotation
        const ctaRings = $(".cta-rings");
        if (ctaRings && !isLowPower) {
          gsap.to(ctaRings, {
            rotation: 42,
            transformOrigin: "50% 50%",
            ease: "none",
            scrollTrigger: {
              trigger: "[data-anim-cta]",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      });
    }
  }

  // =========================================================================
  // 3. FEATURES WORKFLOW & CONTAINED MACRO SANDBOX
  // =========================================================================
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
    let mode = "idle";
    let inViewport = true;
    let simClicks = 0;
    const pathLen =
      pathEl && typeof pathEl.getTotalLength === "function"
        ? pathEl.getTotalLength()
        : 320;
    if (pathEl) {
      pathEl.style.strokeDasharray = String(pathLen);
      pathEl.style.strokeDashoffset = String(pathLen);
    }

    function setMarker(x, y) {
      if (markerEl) {
        markerEl.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
      }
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
        if (!inViewport || document.visibilityState !== "visible") return;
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
      const duration = kind === "record" ? 2300 : 1750;
      const start = performance.now();

      const frame = (now) => {
        if (!inViewport || document.visibilityState !== "visible") {
          clearPlayback();
          mode = "idle";
          return;
        }
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const dist = eased * pathLen;
        const pt = pathEl.getPointAtLength(dist);
        setMarker(pt.x, pt.y);
        pathEl.style.strokeDashoffset =
          kind === "record" ? String(pathLen * (1 - eased)) : "0";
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
      if (e.key === "Escape" && mode !== "idle") stopDemo();
    });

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

  // =========================================================================
  // 4. SMOOTH WAAPI FAQ ACCORDION
  // =========================================================================
  all("details[data-faq]").forEach((det) => {
    const summary = $("summary", det);
    const body = $(".faq-body", det);
    if (!summary || !body || typeof body.animate !== "function") return;
    let anim = null;

    summary.addEventListener("click", (e) => {
      if (reduced.matches) return;
      e.preventDefault();
      if (anim) anim.cancel();

      if (det.open) {
        const h = body.offsetHeight;
        anim = body.animate(
          [
            { height: `${h}px`, opacity: 1 },
            { height: "0px", opacity: 0 },
          ],
          { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        anim.onfinish = () => {
          det.open = false;
          anim = null;
        };
      } else {
        det.open = true;
        const h = body.offsetHeight;
        anim = body.animate(
          [
            { height: "0px", opacity: 0 },
            { height: `${h}px`, opacity: 1 },
          ],
          { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
        anim.onfinish = () => {
          anim = null;
        };
      }
    });
  });

  // =========================================================================
  // 5. COPY COMMANDS
  // =========================================================================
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

  // =========================================================================
  // 6. SIMPLIFIED LIVE INTERACTION COUNTER (v2 D1 backend untouched)
  // Displays single live total (703+), smooth vertical digit roll on increment,
  // monotonic guard, visible-tab sync, non-blocking download tracking.
  // =========================================================================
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
    if (clean < displayedTotal) return;
    const changed = clean > displayedTotal;
    displayedTotal = clean;

    if (changed && animate && !reduced.matches) {
      totalEl.classList.add("is-rolling-out");
      setTimeout(() => {
        totalEl.textContent = String(clean);
        totalEl.classList.remove("is-rolling-out");
        totalEl.classList.add("is-rolling-in");
        void totalEl.offsetWidth;
        requestAnimationFrame(() => {
          totalEl.classList.remove("is-rolling-in");
        });
      }, 140);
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
