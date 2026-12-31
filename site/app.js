const locales = {
  en: {
    name: "English",
    features: "Features",
    demo: "Try it",
    open: "OPEN SOURCE",
    title: "Click once.",
    subtitle: "Repeat at will.",
    lead: "Automate clicks and replay mouse movements with a single shortcut. One portable Windows app, free and open source.",
    dl: "Download for Windows",
    meta: "Windows 10 / 11 · x64 · 473 KB · No installation",
    stop: "Stop",
    rec: "Record",
    play: "Replay",
    min: "Minimum interval",
    points: "Click positions",
    rate: "Playback speed",
    license: "Open-source license",
    inside: "INSIDE RITAVO",
    heading: "Your routine, on repeat.",
    faq: "Good to know.",
    end: "Take the shortcut.",
    hash: "Release notes & SHA-256 ↗",
    issues: "Issues ↗",
    idle: "Try the keys above",
    playing: "Simulated clicks",
    recording: "Recording demo · F9 to play",
    stopped: "Stopped · F9 to replay",
    theme: "Switch theme",
    tabs: [
      [
        "Auto clicker",
        "Set an interval from 1 ms to 60 seconds. Follow your cursor or cycle through up to 256 positions. Actual speed depends on your PC and the target app.",
      ],
      [
        "Mouse recorder",
        "Press F7 to capture movement, scrolling, clicks and drags. Press F7 again to finish, then F9 to replay. Keyboard input stays out of the recording.",
      ],
      [
        "Profiles & shortcuts",
        "Choose a start delay and time limit. Click F9 in the app to set a custom shortcut. Save your routine as a portable .ritavo file.",
      ],
    ],
    qa: [
      [
        "How do I start?",
        "Run Ritavo.exe, set Repeat to 1 for a first test and point at your target. F9 starts or stops the selected tool. Esc stops an active run. The keys above only run a browser simulation.",
      ],
      [
        "Is it free?",
        "Yes. The premium desktop interface and all tools are free under the MIT license. No accounts, subscriptions or ads.",
      ],
      [
        "Where are recordings stored?",
        "Ritavo saves your last profile and preferences locally in %LOCALAPPDATA%\\Ritavo. Exported profiles contain mouse coordinates and timing. Only replay trusted files on the same screen layout.",
      ],
      [
        "Why might Windows show a warning?",
        "GitHub signs a separate build attestation. The EXE has no Windows publisher certificate. Check the SHA-256 and verification instructions on GitHub. Regular apps may not control elevated windows.",
      ],
    ],
  },
  tr: {
    name: "Türkçe",
    features: "Özellikler",
    demo: "Dene",
    open: "AÇIK KAYNAK",
    title: "Bir kez tıkla.",
    subtitle: "Dilediğince tekrarla.",
    lead: "Tıklamaları otomatikleştir, fare hareketlerini tek tuşla tekrarla. Windows için ücretsiz, açık kaynaklı ve taşınabilir.",
    dl: "Windows için indir",
    meta: "Windows 10 / 11 · x64 · 473 KB · Kurulum gerektirmez",
    stop: "Durdur",
    rec: "Kaydet",
    play: "Oynat",
    min: "En kısa aralık",
    points: "Tıklama noktası",
    rate: "Oynatma hızı",
    license: "Açık kaynak lisansı",
    inside: "RITAVO’YU KEŞFET",
    heading: "Tekrarlanan işler sende kalmasın.",
    faq: "Merak edilenler",
    end: "Kısayolunu seç.",
    hash: "Sürüm notları ve SHA-256 ↗",
    issues: "Sorun bildir ↗",
    idle: "Yukarıdaki tuşları dene",
    playing: "Simüle edilen tıklama",
    recording: "Kayıt demosu · F9 ile oynat",
    stopped: "Durdu · F9 ile tekrar oynat",
    theme: "Temayı değiştir",
    tabs: [
      [
        "Otomatik tıklayıcı",
        "1 ms ile 60 saniye arasında bir aralık seç. İmleci takip et veya 256 noktaya kadar sırayla tıkla. Gerçek hız bilgisayara ve hedef uygulamaya bağlıdır.",
      ],
      [
        "Fare kaydı",
        "F7 ile hareket, kaydırma, tıklama ve sürükleme kaydını başlat. F7 ile bitir, F9 ile oynat. Klavye girdileri kayda alınmaz.",
      ],
      [
        "Profiller ve kısayollar",
        "Gecikme ve çalışma sınırı belirle. Kısayolu değiştirmek için uygulamadaki F9’a tıkla. Ayarlarını ve kaydını .ritavo dosyası olarak taşı.",
      ],
    ],
    qa: [
      [
        "Nasıl başlarım?",
        "Ritavo.exe’yi aç. İlk denemede Tekrar değerini 1 yap ve imleci hedefe getir. F9 başlatır veya durdurur. Esc çalışan işlemi durdurur. Yukarıdaki tuşlar yalnızca tarayıcıda simülasyon yapar.",
      ],
      [
        "Ücretsiz mi?",
        "Evet. Premium masaüstü arayüzü ve tüm araçlar MIT lisansıyla ücretsizdir. Hesap, abonelik veya reklam yok.",
      ],
      [
        "Kayıtlar nerede saklanıyor?",
        "Son profil ve tercihler bilgisayarında %LOCALAPPDATA%\\Ritavo klasöründe saklanır. Dışa aktarılan profiller fare koordinatları ve zamanlama içerir. Yalnızca güvendiğin profilleri aynı ekran düzeninde çalıştır.",
      ],
      [
        "Windows neden uyarı gösterebilir?",
        "GitHub derleme kaydını ayrıca imzalar. EXE’de Windows yayıncı sertifikası yoktur. SHA-256 değerini ve doğrulama adımlarını GitHub’da bulabilirsin. Yönetici yetkisiyle çalışan pencereler fare girdisini kabul etmeyebilir.",
      ],
    ],
  },
};
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)],
  root = document.documentElement;
function pref(k, v) {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch {}
}
const preferred =
  pref("language") || navigator.language.split("-")[0].toLowerCase();
let lang = Object.hasOwn(locales, preferred) ? preferred : "en",
  t,
  index = 0,
  timer,
  clicks = 0;
for (const [code, l] of Object.entries(locales))
  $("#lang").add(new Option(l.name, code));
function choose(i) {
  index = i;
  all("#tabs button").forEach((b, n) => {
    b.setAttribute("aria-pressed", n === i);
    b.nextElementSibling.hidden = n !== i;
  });
  $("#shot").src = lang + "-" + i + ".png";
  $("#shot").alt = "Ritavo · " + t.tabs[i][0];
}
function render() {
  clearInterval(timer);
  timer = null;
  $(".stage").classList.remove("active");
  t = locales[lang];
  root.lang = lang;
  $("#lang").value = lang;
  document.title =
    lang === "tr"
      ? "Ritavo — Windows için otomatik tıklayıcı ve fare kaydı"
      : "Ritavo — Auto clicker & mouse macro recorder for Windows";
  all("[data-t]").forEach((e) => (e.textContent = t[e.dataset.t]));
  $("#theme").title = t.theme;
  $("#theme").setAttribute("aria-label", t.theme);
  $("#status").textContent = t.idle;
  $("#tabs").innerHTML = t.tabs
    .map(
      ([a, b], i) =>
        '<button data-index="0' +
        (i + 1) +
        '">' +
        a +
        "</button><p>" +
        b +
        "</p>",
    )
    .join("");
  all("#tabs button").forEach((b, i) => (b.onclick = () => choose(i)));
  choose(index);
  $("#questions").innerHTML = t.qa
    .map(
      ([a, b]) =>
        "<details><summary>" + a + "</summary><p>" + b + "</p></details>",
    )
    .join("");
}
$("#lang").onchange = (e) => {
  lang = e.target.value;
  pref("language", lang);
  render();
};
root.classList.toggle(
  "dark",
  (pref("theme") ||
    (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light")) ===
    "dark",
);
$("#theme").onclick = () =>
  pref("theme", root.classList.toggle("dark") ? "dark" : "light");
render();
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function demo(k) {
  const btn = $('[data-key="' + k + '"]');
  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 180);
  if (k === "logo") k = "play";
  if (k === "play" && timer) k = "esc";
  clearInterval(timer);
  timer = null;
  $(".stage").classList.toggle("active", k !== "esc");
  if (k === "play") {
    clicks = 0;
    const tick = () => {
      $("#status").textContent = t.playing + " · " + ++clicks;
      if (clicks >= 20) demo("esc");
    };
    timer = setInterval(tick, 250);
    tick();
  } else $("#status").textContent = k === "rec" ? t.recording : t.stopped;
}
all(".key").forEach((b) => (b.onclick = () => demo(b.dataset.key)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") demo("esc");
});
let pending = false;
function move() {
  pending = false;
  if (reduced.matches) return;
  const y = Math.min(scrollY / innerHeight, 1);
  $(".cluster").style.setProperty("--spin", y * 19 + "deg");
  $(".waves").style.setProperty("--zoom", 1 + y * 0.12);
  const r = $(".screen").getBoundingClientRect();
  $("#shot").style.transform =
    "translateY(" +
    Math.max(
      -18,
      Math.min(18, (r.top + r.height / 2 - innerHeight / 2) * 0.05),
    ) +
    "px)";
}
addEventListener(
  "scroll",
  () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(move);
    }
  },
  { passive: true },
);
if (!reduced.matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.animate(
          [
            { opacity: 0.2, transform: "translateY(24px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 570, easing: "ease-out" },
        );
        io.unobserve(e.target);
      }
    }),
  );
  all(".ribbon>div,.copy,.screen,.faq,.end").forEach((e) => io.observe(e));
}
