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
    workflow: "Özellikler",
    guides: "Rehberler",
    security: "Güvenlik",
    faq: "SSS",
  },
  counter: {
    unit: "etkileşim",
  },
  common: {
    downloadWindows: "Windows için indir",
    howItWorks: "Nasıl çalışır?",
    metaLine: "v1.4.0 · 473 KB · Kurulum gerektirmez",
    hashLink: "Sürüm notları ve SHA-256 ↗",
    shaSumsLink: "SHA256SUMS.txt ↗",
    copyCommand: "Kopyala",
    copied: "Kopyalandı ✓",
    powershellLabel: "PowerShell · SHA-256",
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
    h1Main: "Bir kez tıkla.",
    h1Sub: "Ritavo tekrarlasın.",
    lead: "Tıklamalarını otomatikleştir. Fare hareketlerini kaydet ve tekrarla.",
    deckLabel: "Etkileşimli Ritavo kısayol tuşları",
    deckKeys: {
      esc: { code: "ESC", label: "Durdur" },
      f7: { code: "F7", label: "Kaydet" },
      f8: { code: "F8", label: "Nokta" },
      f9: { code: "F9", label: "Oynat" },
    },
    deckStates: {
      idle: "Denemek için bir tuşa bas",
      f7: "F7 · Fare yolu kaydediliyor",
      f8: "F8 · Sabit nokta kilitlendi",
      f9: "F9 · Tıklamalar oynatılıyor",
      esc: "ESC · Durduruldu",
    },
    ledger: [
      { value: "1 ms", label: "En kısa aralık" },
      { value: "256", label: "Sabit nokta" },
      { value: "0,25–4×", label: "Oynatma hızı" },
      { value: "473 KB", label: "Taşınabilir EXE" },
      { value: "MIT", label: "Açık kaynak" },
    ],
    workflowLabel: "RITAVO’NUN İÇİ",
    workflowHeading: "Sade arayüz. Net kontrol.",
    workflowLead: "Solda gerçek Windows uygulaması. Sağda etkileşimli önizleme.",
    sandbox: {
      playBtn: "Oynat",
      recBtn: "Kaydet",
      stopBtn: "Durdur",
      resetBtn: "Sıfırla",
      stateReady: "Hazır",
      stateClicking: "Noktalara tıklanıyor",
      stateRecording: "Yol kaydediliyor",
      stateReplaying: "Yol oynatılıyor",
      stateStopped: "Durduruldu",
      reticleLabel: "Demo izleme işaretçisi",
    },
    chapters: [
      {
        num: "01",
        tabLabel: "Tıklayıcı",
        keyHint: "1 ms–60 sn · F8",
        title: "Tıklama aralığı ve sabit noktalar",
        body:
          "1 ms ile 60 saniye arasında aralık seç. İmleci izle veya F8 ile 256 sabit noktaya kadar sırayla tıkla.",
        imgBase: "tr-0",
        imgAlt:
          "Ritavo Tıklayıcı arayüzü: 100 ms aralık, Sol tek tıklama, Tekrar ve Nokta ekle",
      },
      {
        num: "02",
        tabLabel: "Makro",
        keyHint: "F7 Kayıt",
        title: "Klavye kaydetmeden fare kaydı",
        body:
          "F7’ye bas; hareket, tıklama, sürükleme ve kaydırmayı kaydet. Klavye girdileri asla kaydedilmez.",
        imgBase: "tr-1",
        imgAlt:
          "Ritavo Makro arayüzü: kayıt süresi, dalga çizelgesi, Kayıt başlat ve 1x oynatma hızı",
      },
      {
        num: "03",
        tabLabel: "Ayarlar",
        keyHint: "F9 · Esc · .ritavo",
        title: "Özel kısayol ve taşınabilir profil",
        body:
          "F9 ile 0,25–4× hızda oynat, Esc ile anında durdur, kısayolunu değiştir ve .ritavo profili kaydet.",
        imgBase: "tr-2",
        imgAlt:
          "Ritavo Ayarlar arayüzü: Türkçe/İngilizce dil, Koyu/Açık görünüm, F9 kısayolu ve Profil Aç/Kaydet",
      },
    ],
    guidesLabel: "REHBERLER",
    guidesHeading: "Adım adım kullanım rehberleri.",
    guideRows: [
      {
        num: "01",
        routeKey: "autoClicker",
        tag: "Otomatik Tıklayıcı",
        title: "Kurulumsuz başlangıç, aralık ve 256 sabit nokta",
        summary: "İlk çalıştırma, tıklama türleri ve F8 ile çoklu nokta ekleme.",
      },
      {
        num: "02",
        routeKey: "mouseMacro",
        tag: "Fare Makro",
        title: "F7 ile kaydet, F9 ile oynat, Esc ile durdur",
        summary: "Klavyesiz kayıt, oynatma hızı, döngü arası ve .ritavo profilleri.",
      },
      {
        num: "03",
        routeKey: "security",
        tag: "Güvenlik",
        title: "SHA-256 doğrulama, derleme kanıtı ve SmartScreen",
        summary: "PowerShell ile dosya doğrulama ve gizlilik ilkeleri.",
      },
    ],
    aboutLabel: "AÇIK KAYNAK VE GÜVENLİK",
    aboutHeading: "Küçük, çevrimdışı, doğrulanabilir.",
    aboutBody:
      "HaKING06 tarafından C++20 ve Win32 ile yazıldı. MIT lisanslı 473 KB tek dosya olarak çevrimdışı çalışır; kurulum, hesap veya telemetri yok.",
    aboutLinks: {
      source: "Kaynak kodu ↗",
      changelog: "Sürüm geçmişi ↗",
      license: "MIT lisansı ↗",
      issues: "Sorun bildir ↗",
      guide: "Tam doğrulama rehberi →",
    },
    signingHeading: "Çalıştırmadan önce doğrula",
    signingBody:
      "GitHub Actions her sürümü imzalı derleme kanıtı ve SHA256SUMS.txt ile yayımlar. Ritavo.exe Windows Authenticode sertifikası taşımadığı için SmartScreen uyarısı gösterebilir. Windows güvenliğini kapatmadan SHA-256 değerini doğrula.",
    privacyHeading: "Gizlilik",
    privacyBody:
      "Masaüstü uygulaması internet kullanmaz; ayarları yerel olarak %LOCALAPPDATA%\\Ritavo içinde saklar ve klavye kaydetmez. Web sitesi dil ve tema tercihini tarayıcında tutar, barındırma ve güvenlik için Cloudflare kullanır ve Cloudflare D1 üzerinde yalnızca anonim toplu etkileşim sayısı tutar; ham IP, parmak izi veya kalıcı ziyaretçi kimliği saklanmaz. İndirmeler doğrudan GitHub Releases’ten yapılır.",
    cfLink: "Cloudflare gizlilik politikası ↗",
    faqLabel: "SSS",
    faqHeading: "Kısa yanıtlar.",
    qa: [
      {
        q: "İlk kez güvenle nasıl denerim?",
        a: "Ritavo.exe’yi aç, Tıklayıcı sekmesinde Tekrar değerini 1 yap, zararsız bir alana gel ve F9’a bas. İstediğin anda Esc ile durdur.",
      },
      {
        q: "Gerçekten ücretsiz ve açık kaynak mı?",
        a: "Evet. Windows uygulaması ve tüm C++20 kaynak kodu MIT lisansı altında ücretsizdir; reklam, hesap veya ücretli sürüm yok.",
      },
      {
        q: "Windows SmartScreen neden uyarı verebilir?",
        a: "Taşınabilir EXE ücretli bir Windows Authenticode sertifikası içermez. SmartScreen’i kapatma; GitHub’daki SHA-256 özetini doğrula veya kaynak koddan derle.",
      },
      {
        q: "Yönetici pencerelerinde neden tıklamayabilir?",
        a: "Windows UIPI, normal yetkili uygulamaların yönetici pencerelerine girdi göndermesini engeller. Ritavo hedefi örtüyorsa küçült.",
      },
    ],
    endHeading: "Kısayolunu seç.",
    endSub: "Windows 10 / 11 · x64 · 473 KB · MIT",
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
      h1: "SHA-256 doğrulama, derleme kanıtı ve SmartScreen politikası",
      lead:
        "Çalıştırmadan önce Ritavo.exe dosyasını bayt bayt doğrula, GitHub Actions derleme kanıtını kontrol et ve gizlilik ilkelerini incele.",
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
          heading: "3. SmartScreen ve Windows Authenticode durumu",
          paragraphs: [
            "Ritavo.exe dosyası Windows Authenticode yayıncı sertifikasıyla imzalanmamıştır. Bu nedenle Windows Defender SmartScreen ilk çalıştırmada “Bilinmeyen yayıncı” uyarısı gösterebilir.",
            "SmartScreen’i veya Microsoft Defender’ı kapatmanı ya da güvenilmeyen kök sertifika yüklemeni asla önermiyoruz. MIT kaynak kodunu incele, SHA-256 özetini ve GitHub derleme kanıtını doğrula veya kaynak koddan kendin derle.",
          ],
          bullets: [
            "Taşınabilir EXE durumu: imzasız (Windows Authenticode sertifikası yok).",
            "Windows UIPI sınırı: Ritavo standart kullanıcı haklarıyla çalışır ve yönetici yetkili pencereleri kontrol edemez.",
          ],
        },
        {
          heading: "4. Çevrimdışı uygulama depolaması ve web sitesi gizliliği",
          paragraphs: [
            "Windows masaüstü uygulaması hiçbir ağ isteği yapmaz. Tercihler ve son kayıt yerel olarak %LOCALAPPDATA%\\Ritavo içinde kalır; klavye girdisi kaydedilmez.",
            "ritavo.haking.tr sitesinde dil ve açık/koyu tema seçimin localStorage içinde saklanır. Barındırma, güvenlik ve toplu trafik analizi Cloudflare üzerinden yürütülür. Web sitesindeki etkileşim sayacı yalnızca anonim toplu toplamı, kısa ömürlü rastgele tekilleştirme olay kimliklerini ve 10 dakikalık dönen karma hız sınırı kovalarını Cloudflare D1 üzerinde saklar; ham IP, tarayıcı parmak izi veya kalıcı ziyaretçi kimliği tutulmaz.",
          ],
          bullets: [
            "İndirme düğmeleri doğrudan GitHub Releases’e bağlanır ve JavaScript kapalıyken de çalışır.",
            "Web sitesindeki etkileşim sayısı toplu bir istatistiktir; doğrulanmış kullanıcı veya tamamlanmış indirme sayısı olarak sunulmaz.",
          ],
        },
      ],
    },
  },
  footer: {
    tag: "Windows için açık kaynaklı otomatik tıklayıcı ve fare makro kaydedici.",
    meta: "Windows x64 · Uygulama v1.4.0 · Site v1.6.0",
    cols: [
      {
        heading: "Ürün",
        links: [
          { label: "Özellikler", href: "/tr/#workflow" },
          { label: "Demo", href: "/tr/#demo" },
          { label: "İndir", href: "/tr/#download" },
          { label: "Güvenlik", href: "/tr/#security" },
        ],
      },
      {
        heading: "Rehberler",
        links: [
          { label: "Otomatik Tıklayıcı", routeKey: "autoClicker" },
          { label: "Fare Makro", routeKey: "mouseMacro" },
          { label: "Doğrulama", routeKey: "security" },
          { label: "SSS", href: "/tr/#faq" },
        ],
      },
      {
        heading: "Proje",
        links: [
          { label: "Sürümler ↗", external: "releases" },
          { label: "Sürüm geçmişi ↗", external: "changelog" },
          { label: "Sorun bildir ↗", external: "issues" },
          { label: "Gizlilik", href: "/tr/#privacy" },
          { label: "MIT lisansı ↗", external: "license" },
        ],
      },
    ],
    copyright: "© 2026–2027 Ritavo · HaKING06",
    backToTop: "Yukarı ↑",
  },
};
