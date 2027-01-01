<div align="center">

<img src="site/icon.svg" alt="Ritavo logo" width="76" height="76" />

# Ritavo — Free Open-Source Auto Clicker & Mouse Macro Recorder for Windows

**Automate clicks, cycle up to 256 fixed points, and record mouse movements in a single 473 KB portable Windows EXE.**  
No installer · No account · No telemetry · Native C++20 / Win32 · Dark & Light themes · English & Türkçe

<p>
  <a href="https://github.com/HaKING06/ritavo/releases/download/v1.4.0/Ritavo.exe">
    <img src="https://img.shields.io/badge/Download_v1.4.0-Windows_x64_(473_KB)-121211?style=for-the-badge&logo=windows&logoColor=f5f3ee" alt="Download Ritavo v1.4.0 for Windows x64" />
  </a>
  <a href="https://ritavo.haking.tr/">
    <img src="https://img.shields.io/badge/Website-ritavo.haking.tr-2a2a28?style=for-the-badge" alt="Ritavo Website" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-4b4a44?style=for-the-badge" alt="MIT License" />
  </a>
</p>

<p>
  <a href="https://ritavo.haking.tr/">English Site</a> ·
  <a href="https://ritavo.haking.tr/tr/">Türkçe Site</a> ·
  <a href="https://ritavo.haking.tr/guides/auto-clicker/">Auto Clicker Guide</a> ·
  <a href="https://ritavo.haking.tr/guides/mouse-macro-recorder/">Macro Guide</a> ·
  <a href="https://github.com/HaKING06/ritavo/releases/tag/v1.4.0">Checksums &amp; Releases</a>
</p>

<br />

<img src="site/og-en.png" alt="Ritavo 1.4.0 Auto Clicker and Mouse Macro Recorder for Windows" width="100%" />

</div>

---

## Why Ritavo?

Most Windows auto clickers either bundle adware installers, lock macro recording behind paywalls, or ship multi-hundred-megabyte runtimes. **Ritavo** is built directly in **C++20, Win32, and GDI+** as one auditable, offline **473 KB portable executable**—fast to launch, quiet on system resources, and transparent from source to release checksum.

| Capability | Details (Verified in `main.cpp`) |
| :--- | :--- |
| **Auto Clicker** | `1 ms – 60,000 ms` click interval · **Left / Right / Middle** button · **Single / Double / Triple** click · Repeat `1–999,999` or `0` (continuous) |
| **Multi-Point Clicking** | Follow cursor or capture up to **256 fixed screen coordinates** with `F8` · Off-screen monitor validation & self-click guard |
| **Mouse Macro Recorder** | Record cursor motion (`≥8 ms` sampling), clicks, drags, and vertical/horizontal scrolling with `F7` · Up to **15 min / 150,000 events** · **Zero keystroke logging** |
| **Playback & Timing** | `0.25×, 0.5×, 1×, 1.5×, 2×, 3×, 4×` speed · Loop delay (`0–60,000 ms`) · Start delay (`0–60 s`) · Time limit (`0–86,400 s`) |
| **Portable Profiles** | Auto-saved locally in `%LOCALAPPDATA%\Ritavo` · Export/import portable `.ritavo` routines (plus legacy `.vellune` support) |
| **Safe Controls** | Global rebindable `F9` start/stop (with optional `Ctrl`/`Alt`/`Shift`) · Instant `Esc` emergency stop that releases held mouse buttons |
| **Zero Bloat** | **473 KB** static-CRT x64 binary · Works 100% offline · No installer, background service, startup entry, or ads |

---

## Interface Gallery

<table>
  <tr>
    <td align="center" width="33%">
      <img src="site/en-0.png" alt="Ritavo Auto Clicker — Dark Theme" width="100%" /><br />
      <strong>Auto Clicker (Dark)</strong><br />
      <sub>1 ms–60 s interval, target CPS &amp; 256 fixed points</sub>
    </td>
    <td align="center" width="33%">
      <img src="site/en-1.png" alt="Ritavo Mouse Macro Recorder — Dark Theme" width="100%" /><br />
      <strong>Mouse Macro Recorder (Dark)</strong><br />
      <sub>F7 recording, waveform timeline &amp; 0.25–4× replay</sub>
    </td>
    <td align="center" width="33%">
      <img src="site/en-2.png" alt="Ritavo Settings & Portable Profiles — Dark Theme" width="100%" /><br />
      <strong>Settings &amp; Profiles (Dark)</strong><br />
      <sub>Custom shortcuts, timers &amp; .ritavo export</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="site/en-0-light.png" alt="Ritavo Auto Clicker — Light Theme" width="100%" /><br />
      <strong>Native Light Theme</strong><br />
      <sub>Warm ivory surface &amp; high-contrast controls</sub>
    </td>
    <td align="center" width="33%">
      <img src="site/tr-0.png" alt="Ritavo Otomatik Tıklayıcı — Türkçe Koyu Tema" width="100%" /><br />
      <strong>Türkçe Arayüz (Koyu)</strong><br />
      <sub>Otomatik dil algılama &amp; yerel ayarlar</sub>
    </td>
    <td align="center" width="33%">
      <img src="site/tr-1-light.png" alt="Ritavo Fare Makro Kaydedici — Türkçe Açık Tema" width="100%" /><br />
      <strong>Türkçe Makro (Açık)</strong><br />
      <sub>F7 fare kaydı, F9 oynatma &amp; Esc durdurma</sub>
    </td>
  </tr>
</table>

---

## Quick Start & Global Shortcuts

| Shortcut | Action | Notes |
| :---: | :--- | :--- |
| **`F9`** | Start / Stop Clicker or Macro | Default global hotkey — click `F9` in the app to rebind (`Ctrl`/`Alt`/`Shift` supported) |
| **`F7`** | Start / Finish Mouse Recording | Records mouse motion, clicks, drags &amp; scroll only — never keyboard typing |
| **`F8`** | Capture Fixed Click Point | Press `+ Add point`, hover over target, press `F8` (up to 256 points) |
| **`Esc`** | Emergency Stop | Immediately halts active runs, cancels point capture, and releases held mouse buttons |

1. **Download** [`Ritavo.exe` (v1.4.0 · 473 KB)](https://github.com/HaKING06/ritavo/releases/download/v1.4.0/Ritavo.exe) — no installation required.
2. **Test safely**: In **Clicker**, click **Repeat**, type `1`, press `Enter`, point at a harmless target, and press **`F9`**. (`0` = continuous).
3. **Record a macro**: Press **`F7`** to start and finish recording mouse movements, then press **`F9`** in **Macro** to replay. Minimize Ritavo if it covers your target.

> **Windows UIPI note:** Standard user processes cannot inject mouse input into elevated Administrator windows. Keep monitor layout and window positions consistent when replaying fixed coordinates or `.ritavo` profiles.

---

## Verify Your Download (SHA-256 & Provenance)

Official releases are compiled on GitHub Actions Windows runners (`.github/workflows/release.yml`) with a **signed GitHub build provenance attestation** and `SHA256SUMS.txt`.

> **SmartScreen transparency:** `Ritavo.exe` is **not** signed with a paid Windows Authenticode certificate, so Windows Defender SmartScreen may display an unknown publisher warning. Never disable SmartScreen or import untrusted root certificates—verify the hash and provenance below, or compile directly from source.

**PowerShell SHA-256 check (`v1.4.0`):**

```powershell
Get-FileHash .\Ritavo.exe -Algorithm SHA256
# Expected: 3350e5c2672f8215c9d3e81a4b6b709d8cb7697660520d37108b71b1fe4cb29b
```

**GitHub CLI build provenance verification:**

```sh
gh attestation verify Ritavo.exe --repo HaKING06/ritavo --signer-workflow HaKING06/ritavo/.github/workflows/release.yml
```

---

## Türkçe Özet — Windows Otomatik Tıklayıcı ve Fare Makro Kaydedici

**Ritavo**, Windows 10 ve 11 (x64) için C++20 / Win32 ile geliştirilmiş, **473 KB** boyutunda, kurulumsuz, ücretsiz ve MIT lisanslı açık kaynaklı bir **otomatik tıklayıcı (auto clicker)** ve **fare makro kaydedicidir**.

- **Otomatik tıklayıcı**: `1–60.000 ms` tıklama aralığı, Sol/Sağ/Orta tuş, Tek/Çift/Üçlü tıklama, imleci izleme veya **`F8`** ile 256 sabit noktaya kadar sırayla tıklama.
- **Fare makro kaydedici**: **`F7`** ile fare hareketi, tıklama, sürükleme ve kaydırma kaydı (klavye asla kaydedilmez; en fazla 15 dk / 150.000 olay), **`F9`** ile `0,25×–4×` oynatma, **`Esc`** ile güvenli acil durdurma.
- **Çevrimdışı ve taşınabilir**: Tercihler ve son kayıt yalnızca `%LOCALAPPDATA%\Ritavo` içinde tutulur; ayarlarını `.ritavo` profili olarak dışa aktarabilirsin.
- **Türkçe rehberler**: [Otomatik Tıklayıcı Rehberi](https://ritavo.haking.tr/tr/rehber/otomatik-tiklayici/) · [Fare Makro Rehberi](https://ritavo.haking.tr/tr/rehber/fare-makro-kaydedici/) · [Güvenlik ve SHA-256](https://ritavo.haking.tr/tr/rehber/guvenlik-ve-dogrulama/)

---

## Building from Source & Maintainer Docs

- **Windows Desktop Binary**: Open a Visual Studio 2022 x64 Developer Command Prompt and run `build.cmd` (or `build.cmd test` in a disposable copy for `--self-test` / `--window-test`).
- **Website, Cloudflare D1 Counter, Migrations & Rollback**: See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) and [`CHANGELOG.md`](CHANGELOG.md).
- **License**: Released under the [MIT License](LICENSE).
