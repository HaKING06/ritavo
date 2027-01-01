export const en = {
  code: "en",
  ogLocale: "en_US",
  name: "English",
  shortName: "EN",
  ogImage: "/og-en.png",
  ogImageAlt: "Ritavo 1.4.0 free open-source Windows auto clicker and mouse macro recorder",
  skipToContent: "Skip to main content",
  langMenuLabel: "Language",
  navMenuLabel: "Menu",
  primaryNavLabel: "Primary navigation",
  specsLabel: "Specifications",
  breadcrumbLabel: "Breadcrumb",
  themeLabel: "Switch color theme",
  homeLinkLabel: "Ritavo home",
  nav: {
    workflow: "Features",
    guides: "Guides",
    security: "Security",
    faq: "FAQ",
  },
  counter: {
    unit: "interactions",
  },
  common: {
    downloadWindows: "Download for Windows",
    howItWorks: "How it works",
    metaLine: "v1.4.0 · 473 KB · No installation",
    hashLink: "Release notes & SHA-256 ↗",
    shaSumsLink: "SHA256SUMS.txt ↗",
    copyCommand: "Copy",
    copied: "Copied ✓",
    powershellLabel: "PowerShell · SHA-256",
    ghVerifyLabel: "GitHub CLI · Provenance",
    backToHome: "Back to Ritavo",
    readGuide: "Read guide",
    relatedGuides: "More guides",
  },
  home: {
    title: "Auto Clicker & Mouse Macro Recorder for Windows — Ritavo (Free, Open Source)",
    description:
      "Free open-source Windows auto clicker and mouse macro recorder in one 473 KB portable EXE. 1 ms–60 s click intervals, 256 fixed points (F8), F7 mouse recording, F9 replay, and Esc stop.",
    keywords:
      "auto clicker, autoclicker for Windows, free open source auto clicker, portable autoclicker, mouse macro recorder, multi point auto clicker, Windows mouse automation, Ritavo",
    h1Main: "Click once.",
    h1Sub: "Repeat at will.",
    lead: "Automate your clicks. Record and replay mouse paths.",
    deckLabel: "Interactive Ritavo shortcut deck",
    deckKeys: {
      esc: { code: "ESC", label: "Stop" },
      f7: { code: "F7", label: "Record" },
      f8: { code: "F8", label: "Point" },
      f9: { code: "F9", label: "Replay" },
    },
    deckStates: {
      idle: "Press a key to preview",
      f7: "F7 · Recording mouse path",
      f8: "F8 · Fixed point locked",
      f9: "F9 · Replaying clicks",
      esc: "ESC · Stopped cleanly",
    },
    ledger: [
      { value: "1 ms", label: "Min interval" },
      { value: "256", label: "Fixed points" },
      { value: "0.25–4×", label: "Replay speed" },
      { value: "473 KB", label: "Portable EXE" },
      { value: "MIT", label: "Open source" },
    ],
    workflowLabel: "INSIDE RITAVO",
    workflowHeading: "Quiet software. Real precision.",
    workflowLead: "Real Windows interface on the left. Live visual preview on the right.",
    sandbox: {
      playBtn: "Replay",
      recBtn: "Record",
      stopBtn: "Stop",
      resetBtn: "Reset",
      stateReady: "Ready",
      stateClicking: "Clicking points",
      stateRecording: "Recording path",
      stateReplaying: "Replaying path",
      stateStopped: "Stopped",
      reticleLabel: "Demo path marker",
    },
    chapters: [
      {
        num: "01",
        tabLabel: "Clicker",
        keyHint: "1 ms–60 s · F8",
        title: "Intervals & fixed points",
        body:
          "Set any interval from 1 ms to 60 seconds. Follow your cursor or lock up to 256 fixed spots with F8.",
        imgBase: "en-0",
        imgAlt:
          "Ritavo Clicker interface showing 100 ms interval, Left single click, Repeat, and Add point",
      },
      {
        num: "02",
        tabLabel: "Macro",
        keyHint: "F7 Record",
        title: "Mouse recording without keystrokes",
        body:
          "Tap F7 to record movement, clicks, drags, and scrolling. Keyboard input is never captured.",
        imgBase: "en-1",
        imgAlt:
          "Ritavo Macro interface showing recording timer, waveform, Record button, and 1x playback speed",
      },
      {
        num: "03",
        tabLabel: "Settings",
        keyHint: "F9 · Esc · .ritavo",
        title: "Custom keys & portable profiles",
        body:
          "Replay with F9 at 0.25–4× speed, stop instantly with Esc, rebind shortcuts, and export .ritavo files.",
        imgBase: "en-2",
        imgAlt:
          "Ritavo Settings interface showing English/Turkish language, Dark/Light appearance, F9 shortcut, and Profile Open/Save",
      },
    ],
    guidesLabel: "GUIDES",
    guidesHeading: "Step-by-step walkthroughs.",
    guideRows: [
      {
        num: "01",
        routeKey: "autoClicker",
        tag: "Auto Clicker",
        title: "Portable setup, intervals & 256 fixed points",
        summary: "Zero-install start, click modes, and multi-point capture with F8.",
      },
      {
        num: "02",
        routeKey: "mouseMacro",
        tag: "Mouse Macro",
        title: "Record with F7, replay with F9, stop with Esc",
        summary: "Mouse-only recording, playback speed, loop delay, and .ritavo profiles.",
      },
      {
        num: "03",
        routeKey: "security",
        tag: "Security",
        title: "SHA-256 verification, provenance & SmartScreen",
        summary: "Check your download in PowerShell and review how Ritavo handles privacy.",
      },
    ],
    aboutLabel: "OPEN SOURCE & SECURITY",
    aboutHeading: "Small, offline, verifiable.",
    aboutBody:
      "Built in native C++20 and Win32 by HaKING06. Ritavo runs offline from one 473 KB file under the MIT license—no installer, account, or telemetry.",
    aboutLinks: {
      source: "Source code ↗",
      changelog: "Changelog ↗",
      license: "MIT license ↗",
      issues: "Issues ↗",
      guide: "Full verification guide →",
    },
    signingHeading: "Verify before running",
    signingBody:
      "GitHub Actions builds each release with signed provenance and SHA256SUMS.txt. Ritavo.exe has no Windows Authenticode certificate, so SmartScreen may show an unknown publisher warning. Keep Windows security enabled and verify the hash.",
    privacyHeading: "Privacy",
    privacyBody:
      "The desktop app makes zero network calls and stores settings locally in %LOCALAPPDATA%\\Ritavo without recording keystrokes. This website keeps language and theme in your browser, uses Cloudflare for hosting and security, and records only anonymous aggregate interaction counts in Cloudflare D1—never raw IP addresses, fingerprints, or persistent visitor IDs. Downloads come directly from GitHub Releases.",
    cfLink: "Cloudflare privacy policy ↗",
    faqLabel: "FAQ",
    faqHeading: "Quick answers.",
    qa: [
      {
        q: "How do I try Ritavo safely for the first time?",
        a: "Run Ritavo.exe, set Repeat to 1 in Clicker, aim at a harmless spot, and press F9. Press Esc anytime to stop.",
      },
      {
        q: "Is it really free and open source?",
        a: "Yes. Both the Windows app and its C++20 source are free under the MIT license with no ads, accounts, or paywalls.",
      },
      {
        q: "Why does Windows SmartScreen show a warning?",
        a: "The portable EXE does not include a paid Windows Authenticode certificate. Never turn off SmartScreen—verify the SHA-256 hash on GitHub or build from source.",
      },
      {
        q: "Why won’t it click inside Administrator windows?",
        a: "Windows UIPI blocks standard user apps from sending mouse input into elevated windows. Minimize Ritavo if it overlaps your target.",
      },
    ],
    endHeading: "Take the shortcut.",
    endSub: "Windows 10 / 11 · x64 · 473 KB · MIT",
    softwareFeatures: [
      "Portable 473 KB Windows 10/11 x64 executable with zero installation",
      "1 ms to 60,000 ms click interval with Left, Right, Middle and Single, Double, Triple modes",
      "Follow cursor or cycle up to 256 fixed screen points captured with F8",
      "F7 mouse macro recorder capturing movement, clicks, drags, and scrolling without keystrokes",
      "0.25x to 4x playback speed, loop delay, start delay, and time limits",
      "Rebindable global F9 start/stop hotkey and Esc emergency stop with button release",
      "Portable .ritavo profile export/import and offline storage in %LOCALAPPDATA%\\Ritavo",
    ],
  },
  guides: {
    autoClicker: {
      title: "Windows Auto Clicker Guide — Portable Setup, Intervals & 256 Fixed Points | Ritavo",
      description:
        "Complete guide to Ritavo 1.4.0 portable auto clicker on Windows: zero-install first run, 1–60,000 ms intervals, Left/Right/Middle clicks, 256 fixed points via F8, F9 start/stop, and Esc emergency stop.",
      keywords:
        "auto clicker guide, portable autoclicker Windows, click interval ms, multi point auto clicker, F8 fixed points, F9 auto clicker shortcut",
      crumb: "Auto Clicker Guide",
      eyebrow: "GUIDE 01 · AUTO CLICKER",
      h1: "Portable auto clicker setup, click intervals & fixed points",
      lead:
        "Run Ritavo.exe from any folder without installation, tune exact millisecond intervals, and switch between cursor follow or up to 256 fixed points.",
      heroImgBase: "en-0",
      heroImgAlt:
        "Ritavo 1.4.0 Clicker tab showing 100 ms interval, Left single click, Repeat count, Follow cursor, Add point, and F9 Start",
      sections: [
        {
          heading: "1. Zero-installation first run",
          paragraphs: [
            "Ritavo 1.4.0 ships as a single 473 KB Windows x64 executable (Ritavo.exe). It runs no installer, registers no Windows service, and adds no startup entries. Save it in any folder, verify its SHA-256 checksum against GitHub release v1.4.0, and double-click to open.",
            "For a safe first test, open the Clicker tab, click the Repeat field, type 1, and press Enter. Move the cursor over a harmless target and press F9. Ritavo completes one cycle and stops cleanly. Setting Repeat to 0 runs continuously until you press F9 again or Esc.",
          ],
          bullets: [
            "Click any numeric value in Ritavo to type a new number and confirm with Enter (Esc cancels editing).",
            "The Repeat setting (0–999,999) is shared across both the Clicker and Macro tabs.",
            "Minimize Ritavo from the top-right bar whenever its window covers your click target.",
          ],
        },
        {
          heading: "2. Click interval, mouse buttons & click types",
          paragraphs: [
            "Set Click interval anywhere between 1 ms and 60,000 ms (60 seconds) by clicking the millisecond readout or using the − and + buttons. Below the interval, Ritavo shows the target CPS (clicks per second).",
            "Target CPS is a pacing goal—actual speed depends on Windows timer precision and how quickly the target app handles input. Choose Left, Right, or Middle button and Single, Double, or Triple click mode.",
          ],
          bullets: [
            "Interval range: 1 ms – 60,000 ms (default 100 ms = 10 CPS target).",
            "Mouse buttons: Left, Right, or Middle.",
            "Click types: Single (1), Double (2), or Triple (3) clicks per cycle.",
          ],
        },
        {
          heading: "3. Follow cursor vs. 256 fixed screen points (F8)",
          paragraphs: [
            "By default, Position uses Follow cursor: Ritavo clicks wherever your mouse points and automatically pauses if the cursor moves over Ritavo’s own window.",
            "To target fixed coordinates, click + Add point, aim at your target spot, and press F8 to capture it (Esc cancels). You can store up to 256 points; Ritavo cycles through them in order and counts one repeat per point. Use the trash button to undo the last point or clear all.",
          ],
          bullets: [
            "Before starting fixed-point playback, Ritavo checks that every point falls on an active monitor.",
            "If Ritavo covers a fixed point during a run, playback stops and asks you to minimize Ritavo.",
            "Keep monitor scaling and window layout consistent since fixed points use virtual-screen coordinates.",
          ],
        },
        {
          heading: "4. Global F9 shortcut, Esc emergency stop & timers",
          paragraphs: [
            "F9 starts or stops the selected tool globally while another application is focused. Esc stops any running automation or point-capture mode immediately.",
            "In Settings, configure a Start delay (0–60 sec) or Time limit (0–86,400 sec; 0 = unlimited), or click F9 to bind a custom shortcut with optional Ctrl, Alt, or Shift modifiers. Windows UIPI blocks non-elevated apps from sending mouse input into Administrator windows.",
          ],
          bullets: [
            "Default Start / Stop: F9 (click to rebind; F7, F8, F12, Esc, Win, Alt+Tab, Alt+F4 are reserved).",
            "Emergency stop: Esc (always active during a run or point capture).",
            "All global hotkeys are released cleanly when Ritavo closes.",
          ],
          imgBase: "en-2",
          imgAlt:
            "Ritavo Settings tab showing F9 start/stop shortcut, F7 record hotkey, start delay, time limit, and Profile Open/Save",
        },
      ],
    },
    mouseMacro: {
      title: "Mouse Macro Recorder Guide for Windows — F7 Record, F9 Replay & Esc Stop | Ritavo",
      description:
        "Record and replay Windows mouse movements, clicks, drags, and scrolling with Ritavo 1.4.0. Guide covering F7 recording without keystrokes, 0.25–4× speed, loop delay, Esc stop, and .ritavo profiles.",
      keywords:
        "mouse macro recorder, record mouse movements Windows, F7 mouse recorder, F9 macro replay, portable macro recorder, .ritavo profile",
      crumb: "Mouse Macro Recorder Guide",
      eyebrow: "GUIDE 02 · MOUSE MACRO RECORDER",
      h1: "Record mouse movements with F7, replay with F9, stop with Esc",
      lead:
        "Capture cursor paths, clicks, drags, and scrolling without recording keyboard input, adjust replay speed from 0.25× to 4×, and save portable .ritavo files.",
      heroImgBase: "en-1",
      heroImgAlt:
        "Ritavo 1.4.0 Macro tab showing duration, waveform preview, Record button, 1x speed, repeat setting, 500 ms loop delay, and F9 Play",
      sections: [
        {
          heading: "1. Recording mouse actions with F7",
          paragraphs: [
            "Press F7 globally—or click Record in the Macro tab—to begin recording. Move, click, drag, or scroll vertically and horizontally, then press F7 again (or Finish recording / Esc) to stop.",
            "Ritavo listens strictly to low-level mouse events (movement sampled every ≥8 ms) and never records keyboard typing. Idle wait before your first mouse movement is trimmed automatically so playback begins immediately.",
          ],
          bullets: [
            "Recorded: cursor motion, Left/Right/Middle/X1/X2 clicks and drags, vertical & horizontal scroll.",
            "Excluded: keyboard keystrokes and typed text.",
            "Recording limit: up to 15 minutes (900,000 ms) or 150,000 events.",
          ],
        },
        {
          heading: "2. Replaying with F9 & stopping safely with Esc",
          paragraphs: [
            "In the Macro tab, press F9 (or click Play) to replay your recording. If you press F9 from Settings, Ritavo resumes your last active tool tab.",
            "Press Esc at any moment for an immediate emergency stop. Ritavo automatically releases any mouse buttons held mid-drag so a button never remains stuck down.",
          ],
          bullets: [
            "Playback speed choices: 0.25×, 0.5×, 1×, 1.5×, 2×, 3×, and 4×.",
            "Loop delay: 0–60,000 ms pause between repetitions (default 500 ms).",
            "Repeat: use 1 to verify once, or 0 for continuous looping.",
          ],
        },
        {
          heading: "3. Portable .ritavo profiles & display consistency",
          paragraphs: [
            "On normal exit, Ritavo stores your preferences and last macro in %LOCALAPPDATA%\\Ritavo\\last.ritavo. Use Settings → Profile · Save and Profile · Open to archive multiple workflows or transfer them to another PC.",
            "Exported .ritavo files contain numeric settings, fixed coordinates, and mouse event timings (legacy .vellune files also open). Before loading, Ritavo validates file headers, bounds, size (≤12 MB), and rejects trailing data.",
          ],
          bullets: [
            "Coordinates map to your virtual desktop; keep target windows and display scaling identical.",
            "Minimize Ritavo if its window overlaps a recorded click target.",
            "Only replay .ritavo profiles you created or trust.",
          ],
          imgBase: "en-2",
          imgAlt: "Ritavo Settings tab showing Profile Open, Profile Save, and shortcut controls",
        },
      ],
    },
    security: {
      title: "Security, SHA-256 Verification & SmartScreen Policy | Ritavo",
      description:
        "Verify Ritavo 1.4.0 with PowerShell SHA-256 and GitHub build provenance, understand why unsigned portable Windows EXEs trigger SmartScreen, and review offline and website privacy policies.",
      keywords:
        "Ritavo SHA-256 verification, open source auto clicker safe, Windows SmartScreen unsigned EXE, GitHub build provenance attestation",
      crumb: "Security & Verification",
      eyebrow: "GUIDE 03 · SECURITY & PRIVACY",
      h1: "SHA-256 verification, build provenance & SmartScreen policy",
      lead:
        "Verify every byte of Ritavo.exe before running, inspect GitHub Actions build provenance, and review how Ritavo protects your privacy.",
      heroImgBase: "en-2",
      heroImgAlt: "Ritavo 1.4.0 Settings screen showing version 1.4.0 and local profile management",
      sections: [
        {
          heading: "1. Verify Ritavo.exe with SHA-256",
          paragraphs: [
            "Every official desktop binary is published on GitHub Releases alongside SHA256SUMS.txt. For Ritavo v1.4.0 (483,840 bytes), the verified SHA-256 digest is:",
          ],
          hashBox: true,
          bullets: [
            "Open PowerShell in the folder containing Ritavo.exe and run Get-FileHash below.",
            "Compare all 64 hex characters against GitHub Releases.",
            "If even one character differs, delete the file and do not run it.",
          ],
        },
        {
          heading: "2. Verify GitHub Actions build provenance",
          paragraphs: [
            "Version tags run .github/workflows/release.yml on GitHub-hosted Windows runners, executing self-tests, compiling the release EXE, checking embedded version metadata, and signing a GitHub build provenance attestation.",
            "With GitHub CLI (gh), verify cryptographically that your local Ritavo.exe was produced by the repository’s official workflow:",
          ],
          attestationBox: true,
          bullets: [
            "Official workflow: HaKING06/ritavo/.github/workflows/release.yml.",
            "You can also audit main.cpp and compile your own binary with Visual Studio 2022 and build.cmd.",
          ],
        },
        {
          heading: "3. SmartScreen & Windows Authenticode status",
          paragraphs: [
            "Ritavo.exe is NOT signed with a Windows Authenticode publisher certificate. Windows Defender SmartScreen may therefore show an “Unknown publisher” warning on first run.",
            "Never disable SmartScreen, turn off Microsoft Defender, or import untrusted root certificates. Inspect the MIT source code, verify the SHA-256 hash and GitHub provenance attestation, or compile from source locally.",
          ],
          bullets: [
            "Portable EXE status: unsigned (no Windows Authenticode certificate).",
            "Windows UIPI boundary: Ritavo runs as a standard user process and cannot control Administrator windows.",
          ],
        },
        {
          heading: "4. Offline app storage & website privacy",
          paragraphs: [
            "The Windows app makes zero network requests. Preferences and your last recording remain locally in %LOCALAPPDATA%\\Ritavo, and keyboard typing is never recorded.",
            "On ritavo.haking.tr, language and light/dark theme choices stay in localStorage. Cloudflare handles hosting, security, and aggregate traffic analytics. The website interaction counter stores only anonymous aggregate totals, short-lived random deduplication event IDs, and rotating 10-minute hashed rate-limit buckets in Cloudflare D1—never raw IP addresses, browser fingerprints, or persistent visitor IDs.",
          ],
          bullets: [
            "Download buttons link directly to GitHub Releases and work even with JavaScript disabled.",
            "The website interaction figure is an aggregate metric and is never presented as verified unique users or completed downloads.",
          ],
        },
      ],
    },
  },
  footer: {
    tag: "Open-source auto clicker & mouse macro recorder for Windows.",
    meta: "Windows x64 · App v1.4.0 · Site v1.6.0",
    cols: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "/#workflow" },
          { label: "Demo", href: "/#demo" },
          { label: "Download", href: "/#download" },
          { label: "Security", href: "/#security" },
        ],
      },
      {
        heading: "Guides",
        links: [
          { label: "Auto Clicker", routeKey: "autoClicker" },
          { label: "Mouse Macro", routeKey: "mouseMacro" },
          { label: "Verification", routeKey: "security" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        heading: "Project",
        links: [
          { label: "Releases ↗", external: "releases" },
          { label: "Changelog ↗", external: "changelog" },
          { label: "Issues ↗", external: "issues" },
          { label: "Privacy", href: "/#privacy" },
          { label: "MIT license ↗", external: "license" },
        ],
      },
    ],
    copyright: "© 2026–2027 Ritavo · HaKING06",
    backToTop: "Top ↑",
  },
};
