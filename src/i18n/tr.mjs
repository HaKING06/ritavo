export const tr = {
  code: "tr",
  ogLocale: "tr_TR",
  name: "Türkçe",
  shortName: "TR",
  ogImage: "/og-tr.png",
  ogImageAlt: "Ritavo 1.4.0 Windows için ücretsiz açık kaynaklı otomatik tıklayıcı ve fare makro kaydedici",
  skipToContent: "Ana içeriğe geç",
  langMenuLabel: "Dil",
  navMenuLabel: "Menü",
  primaryNavLabel: "Ana gezinme",
  specsLabel: "Teknik özellikler",
  breadcrumbLabel: "Konum",
  themeLabel: "Renk temasını değiştir",
  homeLinkLabel: "Ritavo ana sayfa",
  nav: {
    workflow: "Nasıl çalışır",
    guides: "Rehberler",
    about: "Mimari",
    security: "Güvenlik",
    faq: "SSS",
  },
  counter: {
    unit: "etkileşim",
    ariaPrefix: "Birleşik etkileşim toplamı:",
    infoLabel: "703 nasıl hesaplanır?",
    tooltip: "692 bildirilen kullanıcı + 11 geçmiş GitHub indirmesi + yeni indirme istekleri.",
  },
  common: {
    eyebrow: "v1.4.0 · Windows x64 · MIT Açık Kaynak",
    downloadWindows: "Windows için indir",
    tryDemo: "Etkileşimli demo",
    metaLine: "v1.4.0 · 473 KB taşınabilir EXE · Windows 10 / 11 · Kurulumsuz",
    hashLink: "Sürüm notları ve SHA-256 ↗",
    shaSumsLink: "SHA256SUMS.txt ↗",
    copyCommand: "Komutu kopyala",
    copied: "Kopyalandı ✓",
    powershellLabel: "PowerShell · SHA-256 doğrulama",
    ghVerifyLabel: "GitHub CLI · Derleme kanıtı",
    backToHome: "Ritavo ana sayfa",
    readGuide: "Rehberi oku",
    relatedGuides: "Diğer rehberler",
  },
  home: {
    title: "Otomatik Tıklayıcı ve Fare Makro Kaydedici (Windows) — Ritavo (Ücretsiz, Açık Kaynak)",
    description:
      "Windows için 473 KB tek taşınabilir EXE ile ücretsiz açık kaynak otomatik tıklayıcı ve fare makro kaydedici. 1 ms–60 sn tıklama aralığı, 256 sabit nokta (F8), F7 kayıt, F9 oynatma ve Esc durdurma.",
    keywords:
      "otomatik tıklayıcı, oto tıklayıcı, fare makro kaydedici, Windows otomatik tıklayıcı, kurulumsuz oto tıklayıcı, açık kaynak makro kaydedici, Ritavo",
    h1Main: "Otomatik tıklayıcı ve fare makro.",
    h1Sub: "Hassas ve kurulumsuz.",
    lead:
      "Tıklamaları otomatikleştir, 256 sabit noktaya kadar sırayla tıkla ve fare hareketlerini 473 KB tek taşınabilir Windows uygulamasıyla tekrarla.",
    heroStageLabel: "Ritavo 1.4.0 Tıklayıcı arayüzü",
    heroImgBase: "tr-0",
    heroImgAlt:
      "Ritavo 1.4.0 Windows otomatik tıklayıcı penceresi: 100 ms aralık, 10 CPS hedefi, Sol tek tıklama, Tekrar, İmleci izle, Nokta ekle ve F9 Başlat",
    heroPills: [
      { key: "F7", label: "Fare kaydet" },
      { key: "F9", label: "Başlat / oynat" },
      { key: "Esc", label: "Anında durdur" },
    ],
    ledger: [
      { value: "1 ms", label: "En kısa aralık" },
      { value: "256", label: "Sabit tıklama noktası" },
      { value: "0,25–4×", label: "Oynatma hızı" },
      { value: "473 KB", label: "Tek taşınabilir EXE" },
      { value: "MIT", label: "Denetlenebilir C++20" },
    ],
    workflowLabel: "NASIL ÇALIŞIR",
    workflowHeading: "Üç hareket. Tek sakin ritim.",
    workflowLead:
      "Adımlar arasında kaydırarak ilerle veya aşağıdaki sınırlı önizleme alanında kendin dene; gerçek sistem girdisi veya indirme üretilmez.",
    sandbox: {
      badge: "SINIRLI ÖNİZLEME · SİSTEM GİRDİSİ YOK",
      playBtn: "Oynat",
      recBtn: "Kaydet",
      stopBtn: "Durdur",
      resetBtn: "Sıfırla",
      cadenceLabel: "Demo aralığı",
      stateReady: "Hazır · Bir adım seç veya Oynat’a bas",
      stateClicking: "Sabit nokta tıklama ritmi simüle ediliyor",
      stateRecording: "Örnek fare yolu izleniyor (F7)",
      stateReplaying: "Kayıtlı yol oynatılıyor (F9)",
      stateStopped: "Güvenle durdu (Esc) · Tuşlar bırakıldı",
      reticleLabel: "Demo izleme işaretçisi",
    },
    chapters: [
      {
        num: "01",
        tabLabel: "Tıklayıcı",
        keyHint: "1–60.000 ms · F8",
        title: "Tıklama aralığını seç ve sabit noktaları kilitle",
        body:
          "1 ms ile 60.000 ms (60 sn) arasında aralık belirle; Sol, Sağ veya Orta tuşta Tek, Çift ya da Üçlü tıklama seç. İmleci izle veya F8 ile yakaladığın 256 sabit koordinata sırayla tıkla. Tekrar = 1 güvenli deneme, 0 sürekli çalışmadır.",
        imgBase: "tr-0",
        imgAlt:
          "Ritavo Tıklayıcı ekranı: 100 ms tıklama aralığı, Sol tuş, Tek tıklama, Tekrar ve Nokta ekle kontrolleri",
      },
      {
        num: "02",
        tabLabel: "Makro",
        keyHint: "F7 Kayıt · Klavye yok",
        title: "F7 ile fare yolunu kaydet—klavyeyi asla kaydetme",
        body:
          "Herhangi bir pencereden F7’ye basarak imleç hareketini (≥8 ms örnekleme), tıklamaları, sürüklemeleri ve dikey/yatay kaydırmaları en fazla 15 dakika veya 150.000 olaya kadar yakala. Klavye tuşları kaydedilmez, ilk hareket öncesi boş bekleme kırpılır.",
        imgBase: "tr-1",
        imgAlt:
          "Ritavo Makro ekranı: kayıt süresi, dalga zaman çizelgesi, Kayıt başlat düğmesi, 1x hız ve 500 ms döngü arası",
      },
      {
        num: "03",
        tabLabel: "Oynat & Durdur",
        keyHint: "F9 Oynat · Esc Durdur",
        title: "F9 ile 0,25–4× oynat, Esc ile güvenle durdur",
        body:
          "F9 ile kaydını 0,25×–4× hızda, döngü arası, başlangıç gecikmesi (0–60 sn) ve çalışma sınırı (0–86.400 sn) ile oynat. İstediğin anda Esc ile durdur; basılı fare tuşları otomatik bırakılır. Ayarlar’dan F9 kısayolunu değiştir veya .ritavo profilini dışa aktar.",
        imgBase: "tr-2",
        imgAlt:
          "Ritavo Ayarlar ekranı: Türkçe/İngilizce dil, Koyu/Açık görünüm, F9 başlat/durdur kısayolu, gecikme, süre sınırı ve Profil Aç/Kaydet",
      },
    ],
    guidesLabel: "REHBERLER",
    guidesHeading: "Kaynak kodla doğrulanmış adım adım rehberler.",
    guidesIntro:
      "Aşağıdaki her kısayol, sayısal sınır ve Windows güvenlik ayrıntısı doğrudan main.cpp ve lang.h dosyasından doğrulanmıştır.",
    guideRows: [
      {
        num: "01",
        routeKey: "autoClicker",
        tag: "Otomatik Tıklayıcı",
        title: "Kurulumsuz başlangıç, 1–60.000 ms aralığı ve 256 sabit nokta",
        summary:
          "Kurulumsuz çalıştır, Tekrar = 1 ile güvenle dene, tıklama türlerini ayarla ve F8 ile çoklu sabit nokta dizisi kur.",
      },
      {
        num: "02",
        routeKey: "mouseMacro",
        tag: "Makro Kaydedici",
        title: "F7 ile fare kaydı, F9 ile 0,25–4× oynatma ve Esc durdurma",
        summary:
          "Klavye kaydetmeden hareket, sürükleme ve kaydırma yakala; döngü arasını ayarla ve taşınabilir .ritavo profilleri taşı.",
      },
      {
        num: "03",
        routeKey: "security",
        tag: "Güvenlik ve SHA-256",
        title: "SHA-256 doğrulama, GitHub kanıtı ve şeffaf SmartScreen rehberi",
        summary:
          "Ritavo.exe dosyasını PowerShell veya GitHub CLI ile bayt bayt doğrula, imzasız EXE uyarısını ve gizlilik sınırlarını incele.",
      },
    ],
    aboutLabel: "MİMARİ",
    aboutHeading: "Doğal Win32 hızı. Sıfır ekstra yük.",
    aboutBody:
      "HaKING06 tarafından doğrudan C++20, Win32 ve GDI+ ile yazılan Ritavo; Electron paketleri, arka plan güncelleyicileri, hesap zorunluluğu ve telemetri barındırmaz. 473 KB dosyayı istediğin klasöre bırakıp çevrimdışı çalıştır.",
    aboutMore:
      "Kaynak kodun tamamı MIT lisansı altında açıktır. Her satırı inceleyebilir, Visual Studio ve build.cmd ile kendin derleyebilir veya GitHub’da sorun bildirebilirsin.",
    specsTable: [
      { k: "İkili dosya", v: "Ritavo.exe · 473 KB · Windows 10/11 x64" },
      { k: "Altyapı", v: "C++20, Win32, GDI+, statik CRT (kurulumsuz)" },
      { k: "Yerel depolama", v: "%LOCALAPPDATA%\\Ritavo (prefs.txt, last.ritavo)" },
      { k: "Profiller", v: "Taşınabilir .ritavo aç/kaydet (+ eski .vellune)" },
      { k: "Sınırlar", v: "1–60.000 ms · 256 nokta · 15 dk / 150 bin olay" },
      { k: "Lisans", v: "MIT Açık Kaynak · Çevrimdışı · Sıfır ağ çağrısı" },
    ],
    aboutLinks: {
      source: "GitHub kaynak kodu ↗",
      changelog: "Sürüm geçmişi ↗",
      license: "MIT lisansı ↗",
      issues: "Destek ve sorun bildir ↗",
    },
    securityLabel: "GÜVENLİK VE GİZLİLİK",
    securityHeading: "Şeffaf derleme ve doğrulama.",
    securityAdvice:
      "PowerShell’de Get-FileHash çalıştır ve çıkan tüm karakterleri GitHub v1.4.0 sürüm özetiyle karşılaştır. SHA-256 uyuşmuyorsa dosyayı çalıştırma.",
    signingHeading: "Kod imzalama ve SmartScreen gerçeği",
    signingBody:
      "GitHub Actions, Ritavo.exe dosyasını açık kaynak kodundan derleyip imzalı GitHub derleme kanıtı (provenance attestation) ve SHA256SUMS.txt yayımlar. Taşınabilir EXE’de Windows Authenticode yayıncı sertifikası YOKTUR; Windows Defender SmartScreen bilinmeyen yayıncı uyarısı gösterebilir. SmartScreen veya antivirüs korumalarını asla kapatma, güvenilmeyen kök sertifika yükleme; SHA-256 ve derleme kanıtını doğrula ya da kaynak koddan kendin derle.",
    privacyHeading: "Gizlilik ve veri sınırları",
    privacyApp:
      "Masaüstü uygulaması: Ritavo tamamen çevrimdışı çalışır. Tercihler ve son kayıt bilgisayarında %LOCALAPPDATA%\\Ritavo içinde saklanır. Kayıtlar fare koordinatları, tuş olayları, kaydırma ve zamanlama içerir; klavye girdisi kaydedilmez ve dışarı gönderilmez. Yalnızca güvendiğin .ritavo dosyalarını oynat.",
    privacySite:
      "Web sitesi: Dil ve tema tercihin tarayıcının localStorage alanında kalır. Barındırma, güvenlik ve toplu trafik analizi için Cloudflare kullanılır. Birleşik etkileşim sayacı (692 bildirilen kullanıcı + 11 geçmiş GitHub indirmesi + yeni indirme istekleri) Cloudflare D1 üzerinde yalnızca toplu sayacı, atomik tekilleştirme için kısa ömürlü rastgele olay kimliklerini ve 10 dakikalık dönen karma hız sınırı kovalarını tutar; ham IP, tarayıcı parmak izi veya kalıcı ziyaretçi kimliği saklanmaz. İndirme düğmeleri doğrudan GitHub Releases’e bağlanır.",
    cfLink: "Cloudflare gizlilik politikası ↗",
    faqLabel: "SSS",
    faqHeading: "Çalıştırmadan önce merak edilenler.",
    qa: [
      {
        q: "Kurulum yapmadan ilk kez nasıl başlarım?",
        a: "Ritavo.exe dosyasını GitHub Releases üzerinden indir, SHA-256 özetini doğrula ve doğrudan aç. Güvenli ilk deneme için Tıklayıcı sekmesinde Tekrar değerini 1 yap, zararsız bir alana gel ve F9’a bas. İstediğin anda Esc ile durdurabilirsin.",
      },
      {
        q: "Ritavo gerçekten ücretsiz ve açık kaynak mı?",
        a: "Evet. Windows uygulaması ve tüm C++20 kaynak kodu MIT lisansı altında ücretsizdir; masaüstü uygulamasında reklam, hesap veya telemetri yoktur.",
      },
      {
        q: "703 etkileşim sayısı nasıl hesaplanıyor?",
        a: "Tek birleşik etkileşim toplamını gösterir: 692 bildirilen kullanıcı + 11 geçmiş GitHub indirmesi (sabit anlık görüntü) + geçişten sonraki yeni geçerli indirme istekleri. Benzersiz kullanıcı, aktif kullanıcı veya tamamlanmış indirme sayısı olarak sunulmaz.",
      },
      {
        q: "Windows SmartScreen neden bilinmeyen yayıncı uyarısı gösterebilir?",
        a: "Ritavo.exe ücretli bir Windows Authenticode sertifikası içermez. GitHub Actions ayrı bir imzalı derleme kanıtı ve SHA256SUMS.txt yayımlar. SmartScreen’i kapatmak yerine SHA-256 özetini doğrula veya uygulamayı kaynak koddan kendin derle.",
      },
      {
        q: "Yönetici yetkili pencerelerde tıklama neden çalışmayabilir?",
        a: "Windows Kullanıcı Arayüzü Ayrıcalık Yalıtımı (UIPI), normal yetkili uygulamaların yönetici yetkili pencerelere fare girdisi göndermesini engeller. Ayrıca Ritavo hedefi örtüyorsa çalıştırmadan önce küçült.",
      },
    ],
    endHeading: "Tekrarlayan işlerde hazır.",
    endSub: "473 KB tek taşınabilir Windows uygulaması. MIT lisanslı.",
    softwareFeatures: [
      "Kurulum gerektirmeyen 473 KB taşınabilir Windows 10/11 x64 çalıştırılabilir dosya",
      "1 ms–60.000 ms tıklama aralığı; Sol, Sağ, Orta tuş ve Tek, Çift, Üçlü tıklama",
      "İmleci izleme veya F8 ile yakalanan 256 sabit noktaya sırayla tıklama",
      "Klavye kaydetmeden hareket, tıklama, sürükleme ve kaydırma yakalayan F7 fare makro kaydedici",
      "0,25×–4× oynatma hızı, döngü arası, başlangıç gecikmesi ve çalışma sınırı",
      "Özelleştirilebilir genel F9 başlat/durdur kısayolu ve tuş bırakan Esc acil durdurma",
      "Taşınabilir .ritavo profil aç/kaydet ve %LOCALAPPDATA%\\Ritavo çevrimdışı depolama",
    ],
  },
  guides: {
    autoClicker: {
      title: "Windows Otomatik Tıklayıcı Rehberi — Tıklama Aralığı ve 256 Sabit Nokta | Ritavo",
      description:
        "Ritavo 1.4.0 taşınabilir otomatik tıklayıcı rehberi: kurulumsuz başlangıç, 1–60.000 ms tıklama aralığı, Sol/Sağ/Orta tıklama, F8 ile 256 sabit nokta, F9 başlatma ve Esc acil durdurma.",
      keywords:
        "otomatik tıklayıcı rehberi, kurulumsuz oto tıklayıcı Windows, tıklama aralığı ms, çoklu sabit nokta tıklama, F8 nokta ekle, F9 kısayol",
      crumb: "Otomatik Tıklayıcı Rehberi",
      eyebrow: "REHBER 01 · OTOMATİK TIKLAYICI",
      h1: "Kurulumsuz otomatik tıklayıcı, tıklama aralığı ve sabit noktalar",
      lead:
        "Ritavo.exe dosyasını kurulum yapmadan istediğin klasörden çalıştır, milisaniye bazında aralık ayarla ve imleci izleme ya da 256 sabit nokta arasında seç.",
      heroImgBase: "tr-0",
      heroImgAlt:
        "Ritavo 1.4.0 Tıklayıcı sekmesi: 100 ms aralık, Sol tek tıklama, Tekrar, İmleci izle, Nokta ekle ve F9 Başlat",
      sections: [
        {
          heading: "1. Kurulum gerektirmeyen ilk çalıştırma",
          paragraphs: [
            "Ritavo 1.4.0, 473 KB boyutunda tek bir Windows x64 çalıştırılabilir dosyasıdır (Ritavo.exe). Kurulum sihirbazı, arka plan servisi veya başlangıç kaydı eklemez. Dosyayı istediğin klasöre kaydet, GitHub v1.4.0 sürümündeki SHA-256 değeriyle doğrula ve doğrudan aç.",
            "Güvenli ilk deneme için Tıklayıcı sekmesinde Tekrar alanına tıklayıp 1 yaz ve Enter’a bas. İmleci zararsız bir test hedefine getirip F9’a bas; Ritavo tek döngü çalıştırır ve durur. 0 değeri sürekli çalışma anlamına gelir.",
          ],
          bullets: [
            "Herhangi bir sayıya tıklayıp yeni değeri yazabilir ve Enter ile onaylayabilirsin (Esc iptal eder).",
            "Tekrar sayısı (0–999.999) Tıklayıcı ve Makro sekmelerinde ortaktır.",
            "Ritavo hedef pencereyi örtüyorsa sağ üstteki küçültme düğmesiyle görev çubuğuna indir.",
          ],
        },
        {
          heading: "2. Tıklama aralığı, fare tuşu ve tıklama türü",
          paragraphs: [
            "Tıklama aralığını 1 ms ile 60.000 ms (60 saniye) arasında belirle; büyük milisaniye sayısına tıklayıp doğrudan yazabilir ya da − / + düğmelerini kullanabilirsin. Alt satırdaki Hedef CPS değeri bir tempo hedefidir.",
            "Gerçek hız Windows zamanlayıcı hassasiyetine ve hedef uygulamanın girdi işleme hızına bağlıdır. Sol, Sağ veya Orta tuş ile Tek, Çift veya Üçlü tıklama modunu seç.",
          ],
          bullets: [
            "Aralık sınırı: 1 ms – 60.000 ms (varsayılan 100 ms = hedef 10 CPS).",
            "Fare tuşları: Sol, Sağ veya Orta.",
            "Tıklama türleri: Tek (1), Çift (2) veya Üçlü (3).",
          ],
        },
        {
          heading: "3. İmleci izleme ve 256 sabit nokta (F8)",
          paragraphs: [
            "Varsayılan Konum seçeneği İmleci izle modudur: Ritavo imlecin bulunduğu noktaya tıklar ve imleç kendi penceresinin üstüne gelirse takibi otomatik duraklatır.",
            "Sabit koordinatlara tıklamak için + Nokta ekle düğmesine bas, imleci hedefin üzerine götür ve F8’e bas (Esc iptal eder). En fazla 256 nokta kaydedilebilir; noktalar sırayla işlenir ve Tekrar sayısı nokta başına artar. Çöp kutusu son noktayı siler veya tümünü temizler.",
          ],
          bullets: [
            "Başlamadan önce tüm sabit noktaların etkin ekran sınırları içinde olduğu kontrol edilir.",
            "Ritavo penceresi sabit bir noktayı örtüyorsa işlem durur ve küçültmeni ister.",
            "Koordinatlar sanal masaüstüne sabit olduğundan pencere düzenini ve ölçeği koru.",
          ],
        },
        {
          heading: "4. Genel F9 kısayolu, Esc acil durdurma ve zamanlayıcılar",
          paragraphs: [
            "F9 tuşu başka bir pencere odaktayken bile seçili aracı başlatır veya durdurur. Esc tuşu çalışan işlemi ya da nokta seçme modunu anında keser.",
            "Ayarlar sekmesinden Başlangıç gecikmesi (0–60 sn) ve Çalışma sınırı (0–86.400 sn; 0 = sınırsız) ekle veya F9 etiketine tıklayarak (isteğe bağlı Ctrl, Alt, Shift ile) yeni kısayol ata. Yönetici yetkili pencereler Windows UIPI nedeniyle standart fare girdisini kabul etmeyebilir.",
          ],
          bullets: [
            "Varsayılan Başlat / durdur: F9 (F7, F8, F12, Esc, Win, Alt+Tab, Alt+F4 ayrılmıştır).",
            "Acil durdurma: Esc (çalışma veya nokta yakalama sırasında daima etkin).",
            "Uygulama kapandığında tüm genel kısayollar temiz biçimde serbest bırakılır.",
          ],
          imgBase: "tr-2",
          imgAlt:
            "Ritavo Ayarlar sekmesi: F9 başlat/durdur kısayolu, F7 kayıt tuşu, başlangıç gecikmesi, süre sınırı ve Profil Aç/Kaydet",
        },
      ],
    },
    mouseMacro: {
      title: "Windows Fare Makro Kaydedici Rehberi — F7 Kayıt, F9 Oynatma, Esc Durdurma | Ritavo",
      description:
        "Ritavo 1.4.0 ile Windows fare hareketlerini, tıklamaları, sürüklemeleri ve kaydırmayı kaydet ve oynat. Klavyesiz F7 kayıt, 0,25–4× hız, döngü arası, Esc durdurma ve .ritavo profil rehberi.",
      keywords:
        "fare makro kaydedici, fare hareketi kaydetme Windows, F7 fare kaydı, F9 makro oynatma, taşınabilir makro kaydedici, .ritavo profil",
      crumb: "Fare Makro Kaydedici Rehberi",
      eyebrow: "REHBER 02 · FARE MAKRO KAYDEDİCİ",
      h1: "F7 ile fare kaydı, F9 ile oynatma ve Esc ile durdurma",
      lead:
        "Klavye tuşlarını kaydetmeden imleç yollarını, tıklamaları, sürüklemeleri ve kaydırmayı yakala; 0,25×–4× hızda oynat ve taşınabilir .ritavo dosyası olarak sakla.",
      heroImgBase: "tr-1",
      heroImgAlt:
        "Ritavo 1.4.0 Makro sekmesi: kayıt süresi, dalga önizlemesi, Kayıt başlat, 1x hız, Tekrar, 500 ms döngü arası ve F9 Oynat",
      sections: [
        {
          heading: "1. F7 ile fare hareketlerini kaydetme",
          paragraphs: [
            "Herhangi bir penceredeyken F7 tuşuna bas (veya Makro sekmesinde Kayıt başlat’a tıkla). Hareket, tıklama, sürükleme ve dikey/yatay kaydırma adımlarını yap; bitirmek için yeniden F7’ye bas (veya Kaydı bitir / Esc kullan).",
            "Ritavo yalnızca düşük seviye fare olaylarını dinler (hareket ≥8 ms aralıkla örneklenir) ve klavye girdisini asla kaydetmez. İlk fare hareketinden önceki boş bekleme otomatik kırpılır.",
          ],
          bullets: [
            "Kaydedilenler: imleç hareketi, Sol/Sağ/Orta/X1/X2 tıklama ve sürükleme, dikey ve yatay kaydırma.",
            "Kaydedilmeyenler: klavye tuşları ve metin girdileri.",
            "Kayıt sınırı: en fazla 15 dakika (900.000 ms) veya 150.000 olay.",
          ],
        },
        {
          heading: "2. F9 ile oynatma ve Esc ile güvenli durdurma",
          paragraphs: [
            "Makro sekmesinde F9’a bas (veya Oynat’a tıkla) ve kaydı oynat. Ayarlar sekmesindeyken F9’a basarsan son etkin araç sekmesi çalıştırılır.",
            "İstediğin anda Esc ile anında durdur; sürükleme sırasında basılı kalmış fare tuşları otomatik serbest bırakılır.",
          ],
          bullets: [
            "Oynatma hızları: 0,25×, 0,5×, 1×, 1,5×, 2×, 3× ve 4×.",
            "Döngü arası: tekrarlar arasında 0–60.000 ms bekleme (varsayılan 500 ms).",
            "Tekrar: tek seferlik kontrol için 1, sürekli döngü için 0 seç.",
          ],
        },
        {
          heading: "3. Taşınabilir .ritavo profilleri ve ekran düzeni",
          paragraphs: [
            "Normal kapanışta tercihlerin ve son kaydın yerel olarak %LOCALAPPDATA%\\Ritavo\\last.ritavo dosyasına yazılır. Birden fazla rutin saklamak veya başka PC’ye taşımak için Ayarlar → Profil · Kaydet ve Profil · Aç kullan.",
            "Dışa aktarılan .ritavo dosyaları yalnızca sayısal ayarları, sabit koordinatları ve fare zamanlamalarını saklar (eski .vellune dosyaları da açılır). Yüklemede başlık, değer aralıkları, boyut (≤12 MB) ve bozuk ek veriler doğrulanır.",
          ],
          bullets: [
            "Koordinatlar sanal ekrana sabittir; pencereleri ve ekran ölçeğini aynı tut.",
            "Ritavo hedef noktayı örtüyorsa oynatmadan önce küçült.",
            "Yalnızca kendi oluşturduğun veya güvendiğin .ritavo dosyalarını oynat.",
          ],
          imgBase: "tr-2",
          imgAlt: "Ritavo Ayarlar sekmesi: Profil Aç, Profil Kaydet ve kısayol ayarları",
        },
      ],
    },
    security: {
      title: "Güvenlik, SHA-256 Doğrulama ve SmartScreen Politikası | Ritavo",
      description:
        "Ritavo 1.4.0 dosyasını PowerShell SHA-256 ve GitHub derleme kanıtı ile doğrula, imzasız taşınabilir Windows EXE’lerde SmartScreen uyarısının nedenini ve gizlilik ilkelerini incele.",
      keywords:
        "Ritavo SHA-256 doğrulama, açık kaynak otomatik tıklayıcı güvenli mi, Windows SmartScreen imzasız EXE, GitHub derleme kanıtı",
      crumb: "Güvenlik ve Doğrulama",
      eyebrow: "REHBER 03 · GÜVENLİK VE GİZLİLİK",
      h1: "SHA-256 doğrulama, derleme kanıtı ve şeffaf SmartScreen rehberi",
      lead:
        "Çalıştırmadan önce Ritavo.exe dosyasını bayt bayt doğrula, GitHub Actions derleme kanıtını kontrol et ve imzasız açık kaynak bir EXE için SmartScreen uyarısının ne anlama geldiğini incele.",
      heroImgBase: "tr-2",
      heroImgAlt: "Ritavo 1.4.0 Ayarlar ekranı: 1.4.0 sürüm bilgisi ve yerel profil kontrolleri",
      sections: [
        {
          heading: "1. Ritavo.exe dosyasını SHA-256 ile doğrula",
          paragraphs: [
            "Her resmi masaüstü derlemesi GitHub Releases üzerinde SHA256SUMS.txt ile birlikte yayımlanır. Ritavo v1.4.0 (483.840 bayt) için doğrulanmış SHA-256 özeti:",
          ],
          hashBox: true,
          bullets: [
            "Ritavo.exe klasöründe PowerShell’i aç ve aşağıdaki Get-FileHash komutunu çalıştır.",
            "64 karakterlik özetin tamamını GitHub Releases üzerindeki değerle karşılaştır.",
            "Tek bir karakter bile farklıysa dosyayı sil ve çalıştırma.",
          ],
        },
        {
          heading: "2. GitHub Actions derleme kanıtını doğrula",
          paragraphs: [
            "Sürüm etiketleri GitHub barındırmalı Windows sunucularında .github/workflows/release.yml iş akışını çalıştırır; testleri geçirir, yayın EXE dosyasını derler, gömülü sürümü doğrular ve imzalı GitHub derleme kanıtı oluşturur.",
            "GitHub CLI (gh) ile yerel Ritavo.exe dosyasının resmi yayın iş akışından üretildiğini kriptografik olarak doğrula:",
          ],
          attestationBox: true,
          bullets: [
            "Resmi iş akışı: HaKING06/ritavo/.github/workflows/release.yml.",
            "Dilersen main.cpp kaynak kodunu inceleyip Visual Studio 2022 ve build.cmd ile kendi dosyanı derleyebilirsin.",
          ],
        },
        {
          heading: "3. Şeffaf SmartScreen ve Windows Authenticode durumu",
          paragraphs: [
            "Ritavo.exe dosyası Windows Authenticode yayıncı sertifikasıyla imzalanmamıştır. Bu nedenle Windows Defender SmartScreen ilk çalıştırmada “Bilinmeyen yayıncı” uyarısı gösterebilir.",
            "SmartScreen’i veya Microsoft Defender’ı kapatmanı ya da güvenilmeyen kök sertifika yüklemeni asla önermiyoruz. MIT kaynak kodunu incele, SHA-256 özetini ve GitHub derleme kanıtını doğrula veya kaynak koddan kendin derle.",
          ],
          bullets: [
            "Taşınabilir EXE durumu: imzasız (Windows Authenticode sertifikası yok).",
            "Microsoft Store durumu: Ritavo GitHub Releases üzerinden dağıtılır; Store kaydı halka açık ve indirilebilir olmadığı sürece mağaza düğmesi açılmaz.",
            "Windows UIPI sınırı: Ritavo standart kullanıcı haklarıyla çalışır ve yönetici yetkili pencereleri kontrol edemez.",
          ],
        },
        {
          heading: "4. Çevrimdışı uygulama depolaması ve web sitesi gizliliği",
          paragraphs: [
            "Windows masaüstü uygulaması hiçbir ağ isteği yapmaz. Tercihler ve son kayıt yerel olarak %LOCALAPPDATA%\\Ritavo içinde kalır; klavye girdisi kaydedilmez.",
            "ritavo.haking.tr sitesinde dil ve açık/koyu tema seçimin localStorage içinde saklanır. Barındırma, güvenlik ve toplu trafik analizi Cloudflare üzerinden yürütülür. Birleşik etkileşim sayacı (692 bildirilen kullanıcı + 11 geçmiş GitHub indirmesi + yeni indirme istekleri) yalnızca toplu sayacı, 24 saatlik rastgele tekilleştirme olay kimliklerini ve 10 dakikalık dönen karma hız sınırı kovalarını tutar; ham IP, tarayıcı parmak izi veya kalıcı ziyaretçi kimliği saklanmaz.",
          ],
          bullets: [
            "İndirme düğmeleri doğrudan GitHub Releases’e bağlanır ve JavaScript kapalıyken de çalışır.",
            "Birleşik etkileşim sayacı benzersiz kullanıcı, aktif kullanıcı veya tamamlanmış indirme olarak sunulmaz.",
          ],
        },
      ],
    },
  },
  footer: {
    tag: "Windows için açık kaynaklı otomatik tıklayıcı ve fare makro kaydedici. 473 KB tek dosya, hesap yok.",
    meta: "Windows x64 · Uygulama v1.4.0 · Site v1.5.0",
    cols: [
      {
        heading: "Ürün",
        links: [
          { label: "Nasıl çalışır", href: "/tr/#workflow" },
          { label: "Demo", href: "/tr/#demo" },
          { label: "İndir", href: "/tr/#download" },
          { label: "Mimari", href: "/tr/#about" },
        ],
      },
      {
        heading: "Rehberler",
        links: [
          { label: "Otomatik Tıklayıcı", routeKey: "autoClicker" },
          { label: "Fare Makro", routeKey: "mouseMacro" },
          { label: "Güvenlik ve SHA-256", routeKey: "security" },
          { label: "SSS", href: "/tr/#faq" },
        ],
      },
      {
        heading: "Proje",
        links: [
          { label: "Sürümler ve SHA-256 ↗", external: "releases" },
          { label: "Sürüm geçmişi ↗", external: "changelog" },
          { label: "Destek ve sorun ↗", external: "issues" },
          { label: "Gizlilik", href: "/tr/#privacy" },
          { label: "MIT lisansı ↗", external: "license" },
        ],
      },
    ],
    copyright: "© 2026–2027 Ritavo · HaKING06",
    backToTop: "Yukarı ↑",
  },
};
