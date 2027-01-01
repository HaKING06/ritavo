export const en = {
  code: "en",
  ogLocale: "en_US",
  name: "English",
  shortName: "EN",
  ogImage: "/og-en.png",
  ogImageAlt: "Ritavo 1.4.0 open-source portable auto clicker and mouse macro recorder for Windows",
  skipToContent: "Skip to main content",
  langMenuLabel: "Language",
  navMenuLabel: "Menu",
  primaryNavLabel: "Primary navigation",
  specsLabel: "Specifications",
  breadcrumbLabel: "Breadcrumb",
  themeLabel: "Switch theme",
  homeLinkLabel: "Ritavo home",
  nav: {
    features: "Features",
    guides: "Guides",
    demo: "Try it",
    about: "About",
    security: "Security",
    faq: "FAQ",
  },
  counter: {
    baselineUnit: "users",
    requestSingular: "new download request",
    requestPlural: "new download requests",
    infoLabel: "About this counter",
    notePrefix:
      "692 is the baseline figure reported by the project owner. New download requests are counted from",
    noteSuffix:
      "onward. This counter may include repeat clicks and does not confirm a completed file download. No raw IP addresses, browser fingerprints, or persistent visitor IDs are stored.",
    fallbackNote:
      "692 is the baseline figure reported by the project owner. Live request counts are temporarily unavailable.",
    defaultDate: "2027-01-01",
  },
  common: {
    openSource: "OPEN SOURCE",
    downloadWindows: "Download for Windows",
    tryDemo: "Try it",
    metaLine: "Windows 10 / 11 · x64 · 473 KB · Portable EXE · No installation",
    hashLink: "Release notes & SHA-256 ↗",
    shaSumsLink: "SHA256SUMS.txt ↗",
    copyCommand: "Copy command",
    copied: "Copied ✓",
    powershellLabel: "PowerShell · Windows",
    ghVerifyLabel: "GitHub CLI · Build provenance",
    backToHome: "Back to Ritavo home",
    readGuide: "Read guide →",
    allGuides: "Guides & walkthroughs",
    relatedGuides: "More Ritavo guides",
  },
  home: {
    title: "Ritavo — Free Open-Source Auto Clicker & Mouse Macro Recorder for Windows",
    description:
      "Automate clicks, cycle up to 256 fixed points, and record mouse movements in one 473 KB portable Windows EXE. Free, offline, and MIT open source.",
    h1Main: "Click once.",
    h1Sub: "Repeat at will.",
    lead:
      "Automate clicks and replay mouse movements with a single shortcut. One 473 KB portable Windows app, free and open source under the MIT license.",
    demoStop: "Stop",
    demoRec: "Record",
    demoPlay: "Replay",
    demoIdle: "Try the keys above",
    demoPlaying: "Simulated clicks",
    demoRecording: "Recording demo · F9 to play",
    demoStopped: "Stopped · F9 to replay",
    ribbon: [
      { value: "1 ms", label: "Minimum interval" },
      { value: "256", label: "Fixed click points" },
      { value: "0.25–4×", label: "Playback speed" },
      { value: "MIT", label: "Open-source license" },
    ],
    insideLabel: "INSIDE RITAVO",
    insideHeading: "Your routine, on repeat.",
    tabs: [
      {
        title: "Auto clicker",
        body:
          "Set an interval from 1 ms to 60,000 ms (60 seconds), choose Left, Right, or Middle click in Single, Double, or Triple mode, and either follow your cursor or cycle through up to 256 fixed screen points captured with F8. Actual rate depends on Windows and the target app.",
        imgBase: "en-0",
        imgAlt: "Ritavo Clicker tab showing 100 ms interval, Left single click, Repeat count, Follow cursor, Add point, and F9 Start button",
      },
      {
        title: "Mouse macro recorder",
        body:
          "Press F7 to start and stop capturing cursor movement, clicks, drags, and vertical or horizontal scrolling (up to 15 minutes or 150,000 events). Press F9 to replay at 0.25× to 4× speed, or Esc to stop immediately. Keyboard typing is never recorded.",
        imgBase: "en-1",
        imgAlt: "Ritavo Macro tab showing mouse recording timer, Record button, 1x playback speed, loop delay, and F9 Play button",
      },
      {
        title: "Profiles & shortcuts",
        body:
          "Switch between English and Turkish or Dark and Light themes, set a 0–60 sec start delay or 0–86,400 sec time limit, click F9 to bind a custom global shortcut (with optional Ctrl, Alt, or Shift), and export portable .ritavo profiles.",
        imgBase: "en-2",
        imgAlt: "Ritavo Settings tab showing language selector, dark and light themes, F9 start/stop hotkey, F7 record shortcut, start delay, time limit, and profile open/save",
      },
    ],
    guidesLabel: "GUIDES",
    guidesHeading: "Clear setup, verified against the source.",
    guidesIntro:
      "Every shortcut, range, and limit below matches Ritavo 1.4.0’s C++ source code directly—no guesswork, no installer steps, and no hidden settings.",
    guideCards: [
      {
        routeKey: "autoClicker",
        tag: "AUTO CLICKER",
        title: "Portable setup, click intervals & 256 fixed points",
        summary:
          "Run Ritavo.exe without installation, test safely with Repeat = 1, configure 1–60,000 ms intervals, and capture multi-point sequences with F8.",
      },
      {
        routeKey: "mouseMacro",
        tag: "MACRO RECORDER",
        title: "Record with F7, replay with F9, stop with Esc",
        summary:
          "Capture mouse movement, drags, and scrolls without recording keystrokes, adjust 0.25–4× speed and loop delay, and save portable .ritavo profiles.",
      },
      {
        routeKey: "security",
        tag: "SECURITY & PRIVACY",
        title: "SHA-256 verification, GitHub provenance & SmartScreen",
        summary:
          "Verify Ritavo.exe with PowerShell or GitHub CLI, understand why unsigned portable EXEs trigger SmartScreen, and inspect what data stays local.",
      },
    ],
    aboutLabel: "ABOUT",
    aboutHeading: "Built for the tasks you repeat.",
    aboutBody:
      "Ritavo is a free Windows utility by HaKING06, written in C++20 with Win32 and GDI+. Set up a timed clicking sequence, replay a canvas drag, or repeat UI test steps across a desktop window without scripts or subscriptions.",
    aboutMore:
      "The entire app ships as a single 473 KB portable x64 executable that runs offline with no installer, background service, or account. Its source code is public under the MIT license so you can audit every line, compile it yourself with Visual Studio, or open an issue on GitHub.",
    aboutLinks: {
      source: "Explore the source code ↗",
      changelog: "Version history ↗",
      license: "MIT license ↗",
      issues: "Support & issues ↗",
    },
    securityLabel: "SECURITY",
    securityHeading: "Verify before you run.",
    securityAdvice:
      "Open PowerShell in your download folder, compute the SHA-256 hash, and compare every character with the v1.4.0 GitHub release record. If the digest does not match, delete the file and do not run it.",
    signingHeading: "Code signing & SmartScreen policy",
    signingBody:
      "GitHub Actions builds Ritavo.exe from public source and publishes a signed GitHub build provenance attestation plus SHA256SUMS.txt. The portable EXE is NOT signed with a Windows Authenticode publisher certificate, so Windows Defender SmartScreen may display an unknown publisher warning. Never disable SmartScreen or antivirus protections, and never import untrusted root certificates—verify the hash and provenance instead, or compile from source.",
    privacyHeading: "Privacy policy",
    privacyApp:
      "Desktop app: Ritavo runs offline and stores preferences (prefs.txt) and your last profile (last.ritavo) locally in %LOCALAPPDATA%\\Ritavo. Mouse recordings capture cursor coordinates, mouse buttons, scroll deltas, and timing—never keyboard input—and are never uploaded. Only replay .ritavo files you created or trust.",
    privacySite:
      "Website: Theme and language choices stay in your browser’s localStorage. Cloudflare provides hosting, security, and aggregate traffic analytics. The download counter records only anonymous aggregate counts plus short-lived random event IDs and rotating 10-minute hashed rate-limit buckets in Cloudflare D1—no raw IP addresses, browser fingerprints, or persistent visitor IDs are saved. Downloads link directly to GitHub Releases.",
    cfLink: "Cloudflare privacy policy ↗",
    faqLabel: "FAQ",
    faqHeading: "Good to know.",
    qa: [
      {
        q: "How do I run Ritavo for the first time without installing?",
        a: "Download Ritavo.exe from GitHub Releases, verify its SHA-256 checksum, and double-click the executable—there is no installer or startup service. For a safe first check, keep the Clicker tab selected, set Repeat to 1, point at a harmless area, and press F9. Press Esc at any time to stop.",
      },
      {
        q: "Is Ritavo completely free and open source?",
        a: "Yes. Both the Windows desktop app and its full C++20 source code are free under the MIT license, with no accounts, ads, telemetry, or paid tiers.",
      },
      {
        q: "How do fixed click points and F7 mouse recording work?",
        a: "In Clicker, click + Add point, hover over a target, and press F8 to store up to 256 fixed coordinates. In Macro, press F7 to start recording mouse movement, clicks, drags, and scroll events, press F7 again to stop, and press F9 to replay. Keyboard input is never captured.",
      },
      {
        q: "Why does Windows SmartScreen warn about Ritavo.exe?",
        a: "Ritavo.exe does not carry a paid Windows Authenticode certificate. GitHub Actions signs a separate build provenance attestation and publishes SHA256SUMS.txt so you can verify the exact binary built from source. Do not turn off Windows security settings; verify the SHA-256 hash or build the binary yourself.",
      },
      {
        q: "Why won’t clicks work inside an Administrator window?",
        a: "Windows User Interface Privilege Isolation (UIPI) blocks standard desktop apps from sending synthetic mouse input into elevated windows. Keep targets non-elevated and minimize Ritavo if its window covers a click target.",
      },
    ],
    endHeading: "Take the shortcut.",
    softwareFeatures: [
      "Portable 473 KB Windows x64 executable with no installer",
      "1 ms to 60,000 ms click interval with Left, Right, Middle and Single, Double, Triple modes",
      "Follow cursor or cycle up to 256 fixed screen coordinates captured with F8",
      "Mouse macro recorder (F7) capturing movement, clicks, drags, and scrolling without keystrokes",
      "0.25x to 4x playback speed, loop delay, start delay, and time limits",
      "Global F9 start/stop shortcut (rebindable) and Esc emergency stop",
      "Portable .ritavo profile export and local storage in %LOCALAPPDATA%\\Ritavo",
    ],
  },
  guides: {
    autoClicker: {
      title: "Portable Auto Clicker Guide for Windows — Intervals & Fixed Points | Ritavo",
      description:
        "Learn how to use Ritavo 1.4.0 without installation: set 1–60,000 ms click intervals, choose button & click type, add up to 256 fixed points with F8, and control runs with F9 and Esc.",
      crumb: "Auto Clicker Guide",
      eyebrow: "GUIDE · AUTO CLICKER",
      h1: "Portable auto clicker setup, intervals & fixed points",
      lead:
        "Run Ritavo.exe from any folder with zero installation, configure exact millisecond intervals, and choose between following your cursor or cycling up to 256 fixed screen points.",
      heroImgBase: "en-0",
      heroImgAlt: "Ritavo 1.4.0 Clicker tab showing 100 ms interval, mouse button options, click type, repeat count, and Add point button",
      sections: [
        {
          heading: "1. Zero-installation first run",
          paragraphs: [
            "Ritavo 1.4.0 ships as a single 473 KB Windows x64 executable (Ritavo.exe). It does not run an installer, register a Windows service, or add startup entries. Save it in any folder, verify its SHA-256 digest against the GitHub v1.4.0 release, and launch it directly.",
            "For a safe first test, open the Clicker tab, click the Repeat field, type 1, and press Enter. Point at a harmless target window and press F9. Ritavo runs one click cycle and stops cleanly. Setting Repeat to 0 runs continuously until you press F9 again or Esc.",
          ],
          bullets: [
            "Click any numeric value in Ritavo to type a new number and press Enter (Esc cancels editing).",
            "The Repeat limit (0–999,999) is shared between the Clicker and Macro tabs.",
            "Use the minimize button in the top-right bar whenever Ritavo overlaps your target area.",
          ],
        },
        {
          heading: "2. Click interval, mouse buttons & click types",
          paragraphs: [
            "Set Click interval anywhere from 1 ms to 60,000 ms (60 seconds) by clicking the large millisecond readout or tapping the − and + buttons. Beneath the interval, Ritavo displays the target CPS (clicks per second).",
            "Target CPS is a pacing goal—real throughput depends on Windows timer resolution and how fast the target application processes input events. Choose Left, Right, or Middle mouse button, and Single, Double, or Triple click mode.",
          ],
          bullets: [
            "Interval range: 1 ms – 60,000 ms (default 100 ms = 10 CPS target).",
            "Mouse buttons: Left, Right, or Middle.",
            "Click types: Single (1), Double (2), or Triple (3) clicks per cycle.",
          ],
        },
        {
          heading: "3. Follow cursor vs. up to 256 fixed points (F8)",
          paragraphs: [
            "By default, Position is set to Follow cursor: Ritavo clicks wherever your mouse pointer is located and automatically pauses if the cursor hovers over Ritavo’s own window.",
            "To automate fixed coordinates instead, click + Add point, move your cursor to the target spot on screen, and press F8 to capture it (Esc cancels). You can store up to 256 points; Ritavo cycles through them in order and counts one repeat per point. Click the trash icon to undo the last point or clear all points.",
          ],
          bullets: [
            "Before starting fixed-point playback, Ritavo checks that every point falls on an active monitor.",
            "If Ritavo’s own window covers a fixed point during a run, playback stops and prompts you to minimize Ritavo.",
            "Because coordinates map to your virtual screen layout, keep window positions and monitor scaling consistent.",
          ],
        },
        {
          heading: "4. F9 start/stop, Esc emergency stop & timers",
          paragraphs: [
            "F9 starts or stops the active tool globally—even while another desktop window is focused. Pressing Esc immediately stops any active run or point-capture mode.",
            "Open the Settings tab to configure a Start delay (0–60 sec) before clicking begins, a Time limit (0–86,400 sec; 0 = unlimited), or click F9 to bind another shortcut with optional Ctrl, Alt, or Shift modifiers. Remember that Windows blocks non-elevated apps from sending clicks into Administrator windows.",
          ],
          bullets: [
            "Default Start / Stop: F9 (click the F9 pill to rebind; F7, F8, F12, Esc, and system combos are reserved).",
            "Emergency stop: Esc (always active while running or capturing points).",
            "Hotkeys are released cleanly when you close Ritavo.",
          ],
          imgBase: "en-2",
          imgAlt: "Ritavo Settings tab showing F9 start/stop binding, 0 sec start delay, unlimited time limit, and profile save/open",
        },
      ],
    },
    mouseMacro: {
      title: "Mouse Macro Recorder Guide for Windows — F7 Record, F9 Replay, Esc Stop | Ritavo",
      description:
        "Record and replay Windows mouse movements, clicks, drags, and scrolling with Ritavo 1.4.0. Step-by-step guide to F7 recording, 0.25–4× playback speed, loop delay, Esc stop, and .ritavo profiles.",
      crumb: "Mouse Macro Recorder Guide",
      eyebrow: "GUIDE · MOUSE MACRO RECORDER",
      h1: "Record mouse movements with F7, replay with F9, stop with Esc",
      lead:
        "Capture exact mouse paths, clicks, drags, and scrolling without recording keyboard input, adjust playback speed from 0.25× to 4×, and carry routines as portable .ritavo files.",
      heroImgBase: "en-1",
      heroImgAlt: "Ritavo 1.4.0 Macro tab showing recording duration, waveform preview, Record button, 1x speed, repeat setting, 500 ms loop delay, and F9 Play",
      sections: [
        {
          heading: "1. Recording a mouse routine with F7",
          paragraphs: [
            "Press F7 from anywhere—or click Record on the Macro tab—to begin recording. Perform your mouse movements, clicks, drags, or vertical and horizontal wheel scrolls, then press F7 again (or click Finish recording / press Esc) to stop.",
            "Ritavo only listens to low-level mouse events (sampled at least every 8 ms for smooth cursor paths) and never records keyboard typing. Any idle pause before your first mouse action is trimmed automatically so playback starts immediately.",
          ],
          bullets: [
            "Captured actions: cursor movement, Left/Right/Middle/X1/X2 clicks and drags, vertical & horizontal scroll.",
            "Not captured: keyboard keystrokes or text input.",
            "Safety cap: up to 15 minutes (900,000 ms) or 150,000 events per recording.",
          ],
        },
        {
          heading: "2. Replaying with F9 & stopping safely with Esc",
          paragraphs: [
            "Switch to the Macro tab and press F9 (or click Play) to replay your recorded routine. If you start from Settings via F9, Ritavo remembers the last active tool tab.",
            "Press Esc at any moment for an immediate emergency stop. Ritavo explicitly releases any mouse buttons that were held down mid-drag so your cursor never gets stuck holding a button.",
          ],
          bullets: [
            "Playback speed options: 0.25×, 0.5×, 1×, 1.5×, 2×, 3×, and 4×.",
            "Loop delay: 0–60,000 ms pause between macro cycles (default 500 ms).",
            "Repeat: set 1 to preview once, or 0 for continuous looping.",
          ],
        },
        {
          heading: "3. Portable .ritavo profiles & screen layout tips",
          paragraphs: [
            "When closed normally, Ritavo saves your preferences and last recording locally under %LOCALAPPDATA%\\Ritavo\\last.ritavo. To keep multiple routines or move one to another PC, open Settings and use Profile · Save and Profile · Open.",
            "Exported .ritavo files store plain numeric settings, fixed coordinates, and mouse event timings (legacy .vellune files can also be opened). On load, Ritavo validates the header, value ranges, file size (up to 12 MB), and rejects trailing malformed data.",
          ],
          bullets: [
            "Recorded coordinates are fixed to your virtual desktop; keep target windows and monitor scaling in the same layout.",
            "Minimize Ritavo if its window overlaps any recorded click target.",
            "Only replay .ritavo profiles that you created yourself or received from a source you trust.",
          ],
          imgBase: "en-2",
          imgAlt: "Ritavo Settings tab showing Profile Open and Profile Save buttons and shortcut settings",
        },
      ],
    },
    security: {
      title: "Security, SHA-256 Verification & SmartScreen Policy | Ritavo",
      description:
        "How to verify Ritavo 1.4.0 with SHA-256 and GitHub build provenance, why unsigned portable Windows EXEs show SmartScreen warnings, and Ritavo’s offline & website privacy policy.",
      crumb: "Security & Verification",
      eyebrow: "GUIDE · SECURITY & PRIVACY",
      h1: "SHA-256 verification, build provenance & honest SmartScreen guidance",
      lead:
        "Ritavo is transparent about how binaries are built, how to verify every download byte-for-byte, and what Windows SmartScreen means for an unsigned open-source EXE.",
      heroImgBase: "en-2",
      heroImgAlt: "Ritavo 1.4.0 Settings screen showing version 1.4.0 and local profile controls",
      sections: [
        {
          heading: "1. Verify Ritavo.exe with SHA-256",
          paragraphs: [
            "Every official desktop binary is published on GitHub Releases alongside SHA256SUMS.txt. For Ritavo v1.4.0 (483,840 bytes), the published SHA-256 digest is:",
          ],
          hashBox: true,
          bullets: [
            "Open PowerShell in the folder containing Ritavo.exe and run the Get-FileHash command below.",
            "Compare the entire 64-character hex digest with the value on GitHub Releases.",
            "If even one character differs, delete the file immediately and do not run it.",
          ],
        },
        {
          heading: "2. Verify GitHub Actions build provenance",
          paragraphs: [
            "Version tags trigger .github/workflows/release.yml on GitHub-hosted Windows runners. The workflow builds the test binary, executes self-tests, compiles the release executable, checks that the embedded version matches the git tag, and creates a signed GitHub artifact attestation.",
            "If you have GitHub CLI (gh) installed, you can cryptographically confirm that your local Ritavo.exe was produced by the repository’s official release workflow:",
          ],
          attestationBox: true,
          bullets: [
            "Release workflow: .github/workflows/release.yml in HaKING06/ritavo.",
            "You can also audit main.cpp and compile your own binary locally using Visual Studio 2022 and build.cmd.",
          ],
        },
        {
          heading: "3. SmartScreen & Windows Authenticode status",
          paragraphs: [
            "Ritavo.exe is NOT signed with a Windows Authenticode code-signing certificate. Because of that, Windows Defender SmartScreen may display an “Unknown publisher” prompt on first launch.",
            "We never recommend turning off SmartScreen, disabling Microsoft Defender, or importing third-party root certificates. Instead, inspect the open-source code, verify the SHA-256 checksum and GitHub provenance attestation, or build the executable yourself from source.",
          ],
          bullets: [
            "Portable EXE status: unsigned (no Windows Authenticode certificate).",
            "Microsoft Store status: Ritavo is distributed via GitHub Releases; no public Store download button is enabled unless a listing is publicly live and downloadable.",
            "Desktop privilege boundary: Ritavo runs as a normal user process and cannot control elevated Administrator windows.",
          ],
        },
        {
          heading: "4. Local app storage & website privacy",
          paragraphs: [
            "The Windows app makes zero network requests. Preferences and your last recording are saved only on your PC in %LOCALAPPDATA%\\Ritavo, and keyboard input is never recorded.",
            "On ritavo.haking.tr, your language and light/dark theme choices remain in your browser’s localStorage. Cloudflare handles hosting, security, and aggregate traffic analytics. The download counter stores only the aggregate count, short-lived random event IDs (pruned after 24 hours) for atomic retry deduplication, and rotating 10-minute hashed rate-limit buckets—never raw IP addresses, browser fingerprints, or persistent visitor IDs.",
          ],
          bullets: [
            "Download buttons link directly to GitHub Releases and still work with JavaScript disabled.",
            "Counter baseline 692 reflects the owner’s pre-tracking baseline and is never combined with click requests into an inflated user total.",
          ],
        },
      ],
    },
  },
  footer: {
    tag: "Open-source mouse automation for Windows. One portable download, no account required.",
    meta: "Windows x64 · App v1.4.0 · Site v1.4.1",
    cols: [
      {
        heading: "Product",
        links: [
          { label: "Features", href: "/#inside" },
          { label: "Try it", href: "/#demo" },
          { label: "Download", href: "/#download" },
          { label: "About", href: "/#about" },
        ],
      },
      {
        heading: "Guides",
        links: [
          { label: "Auto Clicker Guide", routeKey: "autoClicker" },
          { label: "Mouse Macro Guide", routeKey: "mouseMacro" },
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
          { label: "Privacy policy", href: "/#privacy" },
          { label: "MIT license ↗", external: "license" },
        ],
      },
    ],
    copyright: "© 2026–2027 Ritavo · HaKING06",
    backToTop: "Back to top ↑",
  },
};
