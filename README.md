# Ritavo 1.3.0

A free, open-source Windows mouse auto clicker and macro recorder. One portable x64 executable built with C++20, Win32 and GDI+. No sign-in, network connection or installer required.

[Website](https://ritavo.haking.tr) · [Download for Windows](https://github.com/HaKING06/ritavo/releases/download/v1.3.0/Ritavo.exe) · [Checksums and releases](https://github.com/HaKING06/ritavo/releases) · [MIT](LICENSE)

## First run

1. Download Ritavo.exe and compare Get-FileHash Ritavo.exe with the release SHA-256. The binary is unsigned.
2. Select Clicker, set Repeat to 1, point at a harmless test target and press F9. Esc stops an active run. Zero repeats means continuous.
3. Press F7 to start and finish a mouse recording. Play it with F9 in Macro. Minimize Ritavo if it covers the target. Keep the original monitor layout. Never replay untrusted files.
4. Click the F9 label to rebind the shortcut. While running, Ritavo reserves it globally. Close the app to release it.

Settings and the last mouse profile are stored under %LOCALAPPDATA%\Ritavo. Export .ritavo profiles to carry them between machines. No keyboard content is recorded. Elevated apps may block input.

## Languages and website

English is the fallback. Turkish is selected on first use when the Windows UI or browser language is Turkish. Manual choices persist. Add translations to lang.h including languageIds and languages, and append a locale to site/app.js with its three preview images. Serve site/ locally with python -m http.server 8173 --directory site.

## Publishing

Build and test as below. Publish the matching executable and checksum on GitHub Releases. Run ./publish.ps1 with an authenticated GitHub remote, Node.js and Cloudflare Workers CLI session. It pushes main and deploys only the committed site directory after checking the GitHub revision. The custom domain is configured separately. Use a separate Worker name and domain for forks.
Windows 10/11 x64 • C++20 • Win32 / GDI+ • Türkçe / English

## Başlangıç
Ritavo.exe tek başına çalışır. Sayıya tıklayıp yeni değeri yazın ve Enter'a basın. İlk denemede Tekrar alanını 1 yapın. 0 sürekli çalıştırır. Tekrar sayısı iki sekmede ortaktır. F9 seçili Tıklayıcı veya Makro sekmesini çalıştırır. Esc durdurur. Küçültme düğmesi bildirim alanına gönderir. Simgeye tıklayarak geri açın.

- Tıklayıcı aralığı 1–60000 ms. CPS bir hedeftir. Gerçek hız Windows ve hedef uygulamaya bağlıdır. İmleç uygulama üstündeyken takibi duraklatır.
- Nokta ekle düğmesine basın ve hedefte F8 kullanın. En çok 256 nokta sırayla işlenir. Tekrar sayısı nokta başına bir artar. Çöp kutusu son noktayı veya tümünü kaldırır.
- F7 ile fare kaydını başlatın ve bitirin. Klavye kaydedilmez. İlk hareket öncesi bekleme kırpılır. Kayıt en fazla 15 dakika veya 150.000 olay sürer. Oynatma hızı 0,25–4×. Ekran koordinatları sabittir. Pencereleri aynı konuma getirin. Ritavo hedefi örtüyorsa küçültün. Yönetici olarak çalışan hedefler girişi engelleyebilir.
- Ayarlar bölümünde gecikme 0–60 saniye, çalışma sınırı 0–86400 saniyedir. 0 sınırı kaldırır. F7 ve F8 ayrılmıştır. Bir tuş doluysa diğer uygulamadan serbest bırakın ve yeniden açın.
- Normal kapanışta tercihler ve son kayıt %LOCALAPPDATA%\Ritavo içine yazılır. Başka PC'ye aktarmak için Ayarlar üzerinden .ritavo profilini kaydedin. Profil fare koordinatları ve zamanlamaları içerir. Yalnızca güvendiğiniz profilleri oynatın. İnternet, servis veya başlangıç kaydı gerekmez.

## Build and release
Use Visual Studio 2022 Desktop development with C++ and Windows SDK. Run build.cmd for a static CRT x64 release. logo.ico is included. Regenerating it with logo.py optionally requires Python and Pillow.
Run build.cmd test in a disposable source copy. Run Ritavo.exe --self-test and --window-test separately and wait for exit 0. The former writes numbered PNGs and test profiles in the working directory. The latter registers shortcuts, installs then releases the mouse hook and simulates shortcut messages. Both simulate outgoing mouse input. Close other Ritavo instances first. Rebuild with build.cmd before distribution. Check app.rc and the Settings version, sign with your own certificate and verify on target systems before public release.
To add a language, append its native name to languages and languageIds in lang.h and append one translation per row in words, preserving order. Rebuild and inspect all tabs. Keep Windows headers before dependent headers.

## 1.2.0 migration
The first run copies preferences and the last profile from Vellune if available. Open legacy .vellune files via Settings. New files use .ritavo. Close Vellune before launching Ritavo to release keyboard shortcuts.
