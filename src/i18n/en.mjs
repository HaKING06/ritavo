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
    workflow: "Workflow",
    guides: "Guides",
    about: "Architecture",
    security: "Security",
    faq: "FAQ",
  },
  counter: {
    unit: "interactions",
    ariaPrefix: "Combined interaction count:",
    infoLabel: "How 703 is calculated",
    tooltip: "692 reported users + 11 past GitHub downloads + new download requests.",
  },
  common: {
    eyebrow: "v1.4.0 · Windows x64 · MIT Open Source",
    downloadWindows: "Download for Windows",
    tryDemo: "Interactive demo",
    metaLine: "v1.4.0 · 473 KB portable EXE · Windows 10 / 11 · No installation",
    hashLink: "Release notes & SHA-256 ↗",
    shaSumsLink: "SHA256SUMS.txt ↗",
    copyCommand: "Copy command",
    copied: "Copied ✓",
    powershellLabel: "PowerShell · SHA-256 check",
    ghVerifyLabel: "GitHub CLI · Build provenance",
    backToHome: "Back to Ritavo",
    readGuide: "Read guide",
    relatedGuides: "Continue reading",
  },
  home: {
    title: "Auto Clicker & Mouse Macro Recorder for Windows — Ritavo (Free, Open Source)",
    description:
      "Free open-source Windows auto clicker and mouse macro recorder in one 473 KB portable EXE. Set 1 ms–60 s click intervals, 256 fixed points (F8), F7 mouse recording, F9 replay, and Esc stop.",
    keywords:
      "auto clicker, autoclicker for Windows, free open source auto clicker, portable autoclicker, mouse macro recorder, multi point auto clicker, Windows mouse automation, Ritavo",
    h1Main: "Auto clicker & mouse macro.",
    h1Sub: "Built for precision.",
    lead:
      "Automate clicks, cycle up to 256 fixed points, and replay recorded mouse paths from a single 473 KB portable Windows app.",
    heroStageLabel: "Ritavo 1.4.0 Clicker interface",
    heroImgBase: "en-0",
    heroImgAlt:
      "Ritavo 1.4.0 Windows auto clicker window showing 100 ms interval, 10 CPS target, Left single click, Repeat count, Follow cursor, Add point, and F9 Start",
    heroPills: [
      { key: "F7", label: "Record mouse" },
      { key: "F9", label: "Start / replay" },
      { key: "Esc", label: "Instant stop" },
    ],
    ledger: [
      { value: "1 ms", label: "Minimum interval" },
      { value: "256", label: "Fixed click points" },
      { value: "0.25–4×", label: "Macro replay speed" },
      { value: "473 KB", label: "Single portable EXE" },
      { value: "MIT", label: "Auditable C++20" },
    ],
    workflowLabel: "HOW IT WORKS",
    workflowHeading: "Three motions. One quiet rhythm.",
    workflowLead:
      "Scroll through the sequence or interact directly inside the contained preview below—no real system input or downloads are triggered.",
    sandbox: {
      badge: "CONTAINED PREVIEW · NO SYSTEM INPUT",
      playBtn: "Replay",
      recBtn: "Record",
      stopBtn: "Stop",
      resetBtn: "Reset",
      cadenceLabel: "Demo cadence",
      stateReady: "Ready · Choose a step or press Replay",
      stateClicking: "Simulating fixed-point cadence",
      stateRecording: "Tracing sample mouse path (F7)",
      stateReplaying: "Replaying recorded path (F9)",
      stateStopped: "Stopped cleanly (Esc) · Buttons released",
      reticleLabel: "Demo path marker",
    },
    chapters: [
      {
        num: "01",
        tabLabel: "Clicker",
        keyHint: "1–60,000 ms · F8",
        title: "Choose an interval and lock fixed points",
        body:
          "Set any interval from 1 ms to 60,000 ms (60 seconds), pick Left, Right, or Middle button in Single, Double, or Triple click mode, and either follow your cursor or capture up to 256 fixed screen coordinates with F8. Repeat = 1 tests safely; 0 runs continuously.",
        imgBase: "en-0",
        imgAlt:
          "Ritavo Clicker screen showing 100 ms click interval, Left button, Single click, Repeat, and Add point controls",
      },
      {
        num: "02",
        tabLabel: "Macro",
        keyHint: "F7 Record · No keys",
        title: "Record mouse paths with F7—never keystrokes",
        body:
          "Press F7 globally to capture smooth cursor movement (sampled ≥8 ms), clicks, drags, and vertical or horizontal wheel scrolling up to 15 minutes or 150,000 events. Keyboard input is strictly excluded and leading idle time is trimmed automatically.",
        imgBase: "en-1",
        imgAlt:
          "Ritavo Macro screen showing recording duration, waveform timeline, Record button, 1x speed, and 500 ms loop delay",
      },
      {
        num: "03",
        tabLabel: "Replay & Stop",
        keyHint: "F9 Replay · Esc Stop",
        title: "Replay at 0.25–4× and halt safely with Esc",
        body:
          "Press F9 to replay your routine with custom playback speed (0.25× to 4×), loop delay, start delay (0–60 s), and time limit (0–86,400 s). Press Esc at any instant to stop and release held mouse buttons. Click F9 in Settings to rebind or save portable .ritavo profiles.",
        imgBase: "en-2",
        imgAlt:
          "Ritavo Settings screen showing English/Turkish language, Dark/Light appearance, F9 start/stop shortcut, start delay, time limit, and Profile Open/Save",
      },
    ],
    guidesLabel: "GUIDES & WALKTHROUGHS",
    guidesHeading: "Source-verified guides for every workflow.",
    guidesIntro:
      "Every shortcut, numerical bound, and Windows security detail below is verified straight from main.cpp and lang.h.",
    guideRows: [
      {
        num: "01",
        routeKey: "autoClicker",
        tag: "Auto Clicker",
        title: "Portable setup, 1–60,000 ms intervals & 256 fixed points",
        summary:
          "Run without installing, test with Repeat = 1, configure click modes, and map multi-point sequences with F8.",
      },
      {
        num: "02",
        routeKey: "mouseMacro",
        tag: "Macro Recorder",
        title: "Mouse recording with F7, 0.25–4× replay with F9 & Esc stop",
        summary:
          "Record movement, drags, and scrolling without keystrokes, tune loop delays, and carry portable .ritavo profiles.",
      },
      {
        num: "03",
        routeKey: "security",
        tag: "Security & SHA-256",
        title: "SHA-256 verification, GitHub provenance & honest SmartScreen guide",
        summary:
          "Check Ritavo.exe byte-for-byte with PowerShell or GitHub CLI, understand unsigned EXEs, and review privacy boundaries.",
      },
    ],
    aboutLabel: "ARCHITECTURE",
    aboutHeading: "Native Win32 speed. Zero runtime weight.",
    aboutBody:
      "Written in C++20 directly on Win32 and GDI+ by HaKING06, Ritavo avoids Electron bundles, background updaters, accounts, and telemetry. Drop the 473 KB executable in any folder and run it offline—whether testing a desktop UI, repeating canvas drags, or automating fixed clicks.",
    aboutMore:
      "Every line of source code is public under the MIT license. Inspect it, build it yourself with Visual Studio and build.cmd, or report issues on GitHub.",
    specsTable: [
      { k: "Binary", v: "Ritavo.exe · 473 KB · Windows 10/11 x64" },
      { k: "Stack", v: "C++20, Win32, GDI+, static CRT (no installer)" },
      { k: "Local storage", v: "%LOCALAPPDATA%\\Ritavo (prefs.txt, last.ritavo)" },
      { k: "Profiles", v: "Portable .ritavo export/import (+ legacy .vellune)" },
      { k: "Limits", v: "1–60,000 ms · 256 points · 15 min / 150k macro events" },
      { k: "License", v: "MIT Open Source · Offline · Zero network calls" },
    ],
    aboutLinks: {
      source: "Source code on GitHub ↗",
      changelog: "Version history ↗",
      license: "MIT license ↗",
      issues: "Support & issues ↗",
    },
    securityLabel: "SECURITY & PRIVACY",
    securityHeading: "Transparent binary provenance.",
    securityAdvice:
      "Run Get-FileHash in PowerShell and compare every character with the v1.4.0 GitHub release checksum. Never run a binary whose SHA-256 does not match.",
    signingHeading: "Code signing & SmartScreen reality",
    signingBody:
      "GitHub Actions compiles Ritavo.exe from public source and publishes a signed GitHub build provenance attestation plus SHA256SUMS.txt. The portable EXE is NOT signed with a Windows Authenticode publisher certificate, so Windows Defender SmartScreen may show an unknown publisher prompt. Never turn off SmartScreen or antivirus protections, and never import untrusted root certificates—verify the SHA-256 hash and attestation, or build from source.",
    privacyHeading: "Privacy & data boundaries",
    privacyApp:
      "Desktop app: Ritavo operates completely offline. Preferences and your last recording stay locally in %LOCALAPPDATA%\\Ritavo. Mouse recordings capture cursor coordinates, button events, scrolling, and timing—never keyboard input—and are never transmitted. Only replay .ritavo files you trust.",
    privacySite:
      "Website: Language and color theme stay in your browser’s localStorage. Cloudflare handles hosting, security, and aggregate traffic analytics. The combined interaction counter (692 reported users + 11 past GitHub downloads + new download requests) stores only aggregate totals, short-lived random event IDs for atomic deduplication, and rotating 10-minute hashed rate-limit buckets in Cloudflare D1—never raw IP addresses, browser fingerprints, or persistent visitor IDs. Download buttons link directly to GitHub Releases.",
    cfLink: "Cloudflare privacy policy ↗",
    faqLabel: "FAQ",
    faqHeading: "Questions before you run.",
    qa: [
      {
        q: "How do I start using Ritavo without installing anything?",
        a: "Download Ritavo.exe from GitHub Releases, verify its SHA-256 hash, and launch it directly. For a safe first check, keep Clicker selected, set Repeat to 1, aim at a harmless spot, and press F9. Press Esc anytime to stop.",
      },
      {
        q: "Is Ritavo free and genuinely open source?",
        a: "Yes. Both the Windows executable and the complete C++20 source code are free under the MIT license—no paywalls, ads, sign-in, or analytics inside the desktop app.",
      },
      {
        q: "How does the 703 interaction count work?",
        a: "It shows a single combined interaction figure: 692 reported users + 11 past GitHub downloads (fixed snapshot) + new valid download requests recorded after cutover. It is not a unique-user, active-user, or completed-download metric.",
      },
      {
        q: "Why might Windows SmartScreen show an unknown publisher warning?",
        a: "Ritavo.exe does not embed a paid Windows Authenticode certificate. GitHub Actions signs a separate build provenance attestation and publishes SHA256SUMS.txt. Do not disable SmartScreen or Defender; verify the hash/attestation or compile the app yourself from source.",
      },
      {
        q: "Why can’t Ritavo click inside an Administrator window?",
        a: "Windows User Interface Privilege Isolation (UIPI) blocks normal-privilege desktop apps from sending synthetic mouse input into elevated windows. Keep targets non-elevated and minimize Ritavo if its window overlaps a click coordinate.",
      },
    ],
    endHeading: "Ready when your workflow repeats.",
    endSub: "One 473 KB portable Windows executable. MIT licensed.",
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
        "Run Ritavo.exe from any folder without installation, tune exact millisecond intervals, and switch cleanly between following your cursor or cycling up to 256 fixed points.",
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
            "Target CPS is a pacing target—actual throughput depends on Windows timer precision and how quickly the target app handles mouse input. Select Left, Right, or Middle button and Single, Double, or Triple click mode.",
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
            "To target fixed coordinates, click + Add point, position your cursor on the desired spot, and press F8 to capture it (Esc cancels). You can queue up to 256 points; Ritavo cycles through them sequentially and increments Repeat once per point. Use the trash icon to undo the last point or clear all.",
          ],
          bullets: [
            "Before fixed-point playback starts, Ritavo checks that every point is on an active monitor.",
            "If Ritavo covers a fixed point during playback, the run stops and asks you to minimize Ritavo.",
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
          imgAlt:
            "Ritavo Settings tab showing Profile Open, Profile Save, and shortcut controls",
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
      h1: "SHA-256 verification, build provenance & SmartScreen transparency",
      lead:
        "Verify every byte of Ritavo.exe before running, inspect GitHub Actions build provenance, and understand what SmartScreen means for an unsigned open-source portable EXE.",
      heroImgBase: "en-2",
      heroImgAlt:
        "Ritavo 1.4.0 Settings screen showing version 1.4.0 and local profile management",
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
          heading: "3. Honest SmartScreen & Windows Authenticode status",
          paragraphs: [
            "Ritavo.exe is NOT signed with a Windows Authenticode publisher certificate. Windows Defender SmartScreen may therefore show an “Unknown publisher” warning on first run.",
            "Never disable SmartScreen, turn off Microsoft Defender, or import untrusted root certificates. Instead, inspect the MIT source code, verify the SHA-256 hash and GitHub provenance attestation, or compile from source locally.",
          ],
          bullets: [
            "Portable EXE status: unsigned (no Windows Authenticode certificate).",
            "Microsoft Store status: Ritavo is distributed on GitHub Releases; no Store button is enabled unless a Store listing is publicly live and downloadable.",
            "Windows UIPI boundary: Ritavo runs as a standard user process and cannot control Administrator windows.",
          ],
        },
        {
          heading: "4. Offline app storage & website privacy",
          paragraphs: [
            "The Windows app makes zero network requests. Preferences and your last recording remain locally in %LOCALAPPDATA%\\Ritavo, and keyboard typing is never recorded.",
            "On ritavo.haking.tr, language and light/dark theme choices stay in localStorage. Cloudflare handles hosting, security, and aggregate traffic analytics. The combined interaction counter (692 reported users + 11 past GitHub downloads + new download requests) stores only aggregate counts, 24-hour random deduplication event IDs, and rotating 10-minute hashed rate-limit buckets—never raw IP addresses, browser fingerprints, or persistent visitor IDs.",
          ],
          bullets: [
            "Download buttons link directly to GitHub Releases and work even with JavaScript disabled.",
            "The combined interaction counter is never presented as unique users, active users, or completed downloads.",
          ],
        },
      ],
    },
  },
  footer: {
    tag: "Open-source Windows auto clicker & mouse macro recorder. One 473 KB portable file, zero accounts.",
    meta: "Windows x64 · App v1.4.0 · Site v1.5.0",
    cols: [
      {
        heading: "Product",
        links: [
          { label: "Workflow", href: "/#workflow" },
          { label: "Demo", href: "/#demo" },
          { label: "Download", href: "/#download" },
          { label: "Architecture", href: "/#about" },
        ],
      },
      {
        heading: "Guides",
        links: [
          { label: "Auto Clicker", routeKey: "autoClicker" },
          { label: "Mouse Macro", routeKey: "mouseMacro" },
          { label: "Security & SHA-256", routeKey: "security" },
          { label: "FAQ", href: "/#faq" },
        ],
      },
      {
        heading: "Project",
        links: [
          { label: "Releases & SHA-256 ↗", external: "releases" },
          { label: "Version history ↗", external: "changelog" },
          { label: "Support & issues ↗", external: "issues" },
          { label: "Privacy", href: "/#privacy" },
          { label: "MIT license ↗", external: "license" },
        ],
      },
    ],
    copyright: "© 2026–2027 Ritavo · HaKING06",
    backToTop: "Top ↑",
  },
};
