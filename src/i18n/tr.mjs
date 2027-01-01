export const tr = {
  code: "tr",
  ogLocale: "tr_TR",
  name: "Türkçe",
  shortName: "TR",
  ogImage: "/og-tr.png",
  ogImageAlt: "Ritavo 1.4.0 Windows için açık kaynaklı taşınabilir otomatik tıklayıcı ve fare makro kaydedici",
  skipToContent: "Ana içeriğe geç",
  langMenuLabel: "Dil",
  navMenuLabel: "Menü",
  primaryNavLabel: "Ana gezinme",
  specsLabel: "Teknik özellikler",
  breadcrumbLabel: "Konum",
  themeLabel: "Temayı değiştir",
  homeLinkLabel: "Ritavo ana sayfa",
  nav: {
    features: "Özellikler",
    guides: "Rehberler",
    demo: "Dene",
    about: "Hakkında",
    security: "Güvenlik",
    faq: "SSS",
  },
  counter: {
    baselineUnit: "kullanıcı",
    requestSingular: "yeni indirme isteği",
    requestPlural: "yeni indirme isteği",
    infoLabel: "Sayaç hakkında bilgi",
    notePrefix:
      "692, proje sahibinin bildirdiği başlangıç verisidir. Yeni indirme istekleri",
    noteSuffix:
      "tarihinden itibaren sayılır; tekrarlanan tıklamaları içerebilir ve dosyanın tamamlandığını göstermez. Ham IP adresi, tarayıcı parmak izi veya kalıcı ziyaretçi kimliği saklanmaz.",
    fallbackNote:
      "692, proje sahibinin bildirdiği başlangıç verisidir. Canlı istek sayısı şu anda alınamıyor.",
    defaultDate: "2027-01-01",
  },
  common: {
    openSource: "AÇIK KAYNAK",
    downloadWindows: "Windows için indir",
    tryDemo: "Dene",
    metaLine: "Windows 10 / 11 · x64 · 473 KB · Taşınabilir EXE · Kurulum gerektirmez",
    hashLink: "Sürüm notları ve SHA-256 ↗",
    shaSumsLink: "SHA256SUMS.txt ↗",
    copyCommand: "Komutu kopyala",
    copied: "Kopyalandı ✓",
    powershellLabel: "PowerShell · Windows",
    ghVerifyLabel: "GitHub CLI · Derleme kanıtı",
    backToHome: "Ritavo ana sayfasına dön",
    readGuide: "Rehberi oku →",
    allGuides: "Rehberler ve kurulum adımları",
    relatedGuides: "Diğer Ritavo rehberleri",
  },
  home: {
    title: "Ritavo — Windows için Ücretsiz Açık Kaynak Otomatik Tıklayıcı ve Fare Makro Kaydedici",
    description:
      "Tıklamaları otomatikleştir, 256 sabit noktaya kadar sırayla tıkla ve fare hareketlerini tek 473 KB taşınabilir EXE ile kaydet. Ücretsiz, çevrimdışı ve MIT açık kaynak.",
    h1Main: "Bir kez tıkla.",
    h1Sub: "Ritavo tekrarlasın.",
    lead:
      "Tıklamaları otomatikleştir, fare hareketlerini tek kısayolla tekrarla. Windows için 473 KB taşınabilir, ücretsiz ve MIT lisanslı açık kaynak uygulama.",
    demoStop: "Durdur",
    demoRec: "Kaydet",
    demoPlay: "Oynat",
    demoIdle: "Yukarıdaki tuşları dene",
    demoPlaying: "Simüle edilen tıklama",
    demoRecording: "Kayıt demosu · F9 ile oynat",
    demoStopped: "Durdu · F9 ile tekrar oynat",
    ribbon: [
      { value: "1 ms", label: "En kısa aralık" },
      { value: "256", label: "Sabit tıklama noktası" },
      { value: "0,25–4×", label: "Oynatma hızı" },
      { value: "MIT", label: "Açık kaynak lisansı" },
    ],
    insideLabel: "RITAVO’YU KEŞFET",
    insideHeading: "Tekrarlanan işler sende kalmasın.",
    tabs: [
      {
        title: "Otomatik tıklayıcı",
        body:
          "1 ms ile 60.000 ms (60 saniye) arasında aralık belirle; Sol, Sağ veya Orta tuşta Tek, Çift ya da Üçlü tıklama seç. İmleci takip et veya F8 ile yakaladığın 256 sabit noktaya kadar sırayla tıkla. Gerçek hız Windows ve hedef uygulamaya bağlıdır.",
        imgBase: "tr-0",
        imgAlt: "Ritavo Tıklayıcı sekmesi: 100 ms tıklama aralığı, Sol tek tıklama, Tekrar alanı, İmleci izle, Nokta ekle ve F9 Başlat düğmesi",
      },
      {
        title: "Fare makro kaydedici",
        body:
          "F7 ile imleç hareketini, tıklamaları, sürüklemeleri ve dikey/yatay kaydırmaları kaydetmeye başla (en fazla 15 dakika veya 150.000 olay). F7 ile bitir, F9 ile 0,25×–4× hızda oynat, Esc ile anında durdur. Klavye girdileri asla kaydedilmez.",
        imgBase: "tr-1",
        imgAlt: "Ritavo Makro sekmesi: fare kayıt süresi, Kayıt başlat düğmesi, 1x oynatma hızı, döngü arası ve F9 Oynat düğmesi",
      },
      {
        title: "Profiller ve kısayollar",
        body:
          "Türkçe ve İngilizce dil ya da Koyu ve Açık tema arasında geç; 0–60 sn başlangıç gecikmesi veya 0–86.400 sn çalışma sınırı ekle. F9 etiketine tıklayarak (isteğe bağlı Ctrl, Alt veya Shift ile) yeni kısayol ata ve ayarlarını .ritavo profili olarak taşı.",
        imgBase: "tr-2",
        imgAlt: "Ritavo Ayarlar sekmesi: Dil, Koyu ve Açık görünüm, F9 başlat/durdur kısayolu, F7 kayıt kısayolu, gecikme, süre sınırı ve profil aç/kaydet",
      },
    ],
    guidesLabel: "REHBERLER",
    guidesHeading: "Kaynak kodla doğrulanmış net kullanım rehberleri.",
    guidesIntro:
      "Aşağıdaki tüm kısayollar, sayısal aralıklar ve sınırlar Ritavo 1.4.0’ın C++ kaynak kodundan doğrulandı; kurulum adımı veya gizli ayar gerektirmez.",
    guideCards: [
      {
        routeKey: "autoClicker",
        tag: "OTOMATİK TIKLAYICI",
        title: "Kurulumsuz başlangıç, tıklama aralığı ve 256 sabit nokta",
        summary:
          "Ritavo.exe’yi kurulumsuz çalıştır, Tekrar = 1 ile güvenle dene, 1–60.000 ms aralığını ayarla ve F8 ile çoklu sabit nokta listesi oluştur.",
      },
      {
        routeKey: "mouseMacro",
        tag: "FARE MAKRO KAYDEDİCİ",
        title: "F7 ile kaydet, F9 ile oynat, Esc ile durdur",
        summary:
          "Klavye kaydetmeden fare hareketi, sürükleme ve kaydırma kaydet; 0,25–4× oynatma hızı, döngü arası ve taşınabilir .ritavo profillerini kullan.",
      },
      {
        routeKey: "security",
        tag: "GÜVENLİK VE DOĞRULAMA",
        title: "SHA-256 doğrulama, GitHub kanıtı ve SmartScreen açıklaması",
        summary:
          "Ritavo.exe dosyasını PowerShell veya GitHub CLI ile doğrula, imzasız taşınabilir EXE’lerde SmartScreen uyarısının nedenini ve gizlilik ilkelerini incele.",
      },
    ],
    aboutLabel: "HAKKINDA",
    aboutHeading: "Tekrarlanan işler için tasarlandı.",
    aboutBody:
      "Ritavo, HaKING06 tarafından C++20, Win32 ve GDI+ ile geliştirilen ücretsiz bir Windows aracıdır. Zamanlanmış tıklama dizileri kurabilir, çizim alanındaki sürüklemeyi kaydedebilir veya masaüstü arayüzü testlerinde aynı adımları betik yazmadan tekrarlayabilirsin.",
    aboutMore:
      "Uygulama 473 KB boyutunda tek bir taşınabilir x64 dosyası olarak çevrimdışı çalışır; kurulum, arka plan servisi veya hesap istemez. MIT lisanslı kaynak kodunu inceleyebilir, Visual Studio ile kendin derleyebilir veya GitHub üzerinden destek/sorun kaydı açabilirsin.",
    aboutLinks: {
      source: "Kaynak kodunu incele ↗",
      changelog: "Sürüm geçmişi ↗",
      license: "MIT lisansı ↗",
      issues: "Destek ve sorun bildir ↗",
    },
    securityLabel: "GÜVENLİK",
    securityHeading: "Çalıştırmadan önce doğrula.",
    securityAdvice:
      "İndirme klasöründe PowerShell’i aç, SHA-256 özetini hesapla ve çıkan değerin tüm karakterlerini GitHub v1.4.0 sürüm kaydıyla karşılaştır. Değerler uyuşmuyorsa dosyayı sil ve çalıştırma.",
    signingHeading: "Kod imzalama ve SmartScreen politikası",
    signingBody:
      "GitHub Actions, Ritavo.exe dosyasını açık kaynak kodundan derler; imzalı GitHub derleme kanıtı (provenance attestation) ve SHA256SUMS.txt yayımlar. Taşınabilir EXE’de Windows Authenticode yayıncı sertifikası YOKTUR; bu nedenle Windows Defender SmartScreen bilinmeyen yayıncı uyarısı gösterebilir. SmartScreen veya antivirüs korumalarını asla kapatma, güvenilmeyen kök sertifika yükleme; bunun yerine SHA-256 ve derleme kanıtını doğrula ya da kaynak koddan kendin derle.",
    privacyHeading: "Gizlilik politikası",
    privacyApp:
      "Masaüstü uygulaması: Ritavo tamamen çevrimdışı çalışır; tercihleri (prefs.txt) ve son kaydı (last.ritavo) yalnızca bilgisayarında %LOCALAPPDATA%\\Ritavo klasöründe tutar. Kayıtlar fare koordinatları, tuş olayları, kaydırma ve zamanlama içerir; klavye girdisi kaydedilmez ve internete gönderilmez. Yalnızca güvendiğin .ritavo profillerini oynat.",
    privacySite:
      "Web sitesi: Dil ve tema tercihin tarayıcının localStorage alanında kalır. Barındırma, güvenlik ve toplu trafik analizi için Cloudflare kullanılır. Canlı indirme sayacı Cloudflare D1 üzerinde yalnızca toplu sayaç değerini, atomik tekilleştirme için 24 saatte temizlenen rastgele olay kimliklerini ve 10 dakikalık dönen karma hız sınırı kovalarını tutar; ham IP adresi, tarayıcı parmak izi veya kalıcı ziyaretçi kimliği kaydedilmez. İndirmeler doğrudan GitHub Releases’e bağlanır.",
    cfLink: "Cloudflare gizlilik politikası ↗",
    faqLabel: "SSS",
    faqHeading: "Merak edilenler",
    qa: [
      {
        q: "Kurulum yapmadan ilk kez nasıl başlarım?",
        a: "Ritavo.exe dosyasını GitHub Releases üzerinden indir, SHA-256 değerini doğrula ve doğrudan çalıştır; kurulum veya başlangıç servisi yoktur. Güvenli bir ilk deneme için Tıklayıcı sekmesinde Tekrar değerini 1 yap, zararsız bir alana gel ve F9’a bas. İstediğin anda Esc ile durdurabilirsin.",
      },
      {
        q: "Ritavo gerçekten ücretsiz ve açık kaynak mı?",
        a: "Evet. Windows uygulaması ve tüm C++20 kaynak kodu MIT lisansı altında ücretsizdir; hesap, reklam, telemetri veya ücretli paket bulunmaz.",
      },
      {
        q: "Sabit tıklama noktaları ve F7 fare kaydı nasıl çalışır?",
        a: "Tıklayıcı sekmesinde + Nokta ekle düğmesine basıp hedefin üzerinde F8’e basarak 256’ya kadar sabit koordinat ekleyebilirsin. Makro sekmesinde F7 fare hareketi, tıklama, sürükleme ve kaydırma kaydını başlatır ve bitirir; F9 oynatır. Klavye tuşları kaydedilmez.",
      },
      {
        q: "Windows SmartScreen neden uyarı gösterebilir?",
        a: "Taşınabilir Ritavo.exe ücretli bir Windows Authenticode sertifikasıyla imzalanmamıştır. GitHub Actions ayrı bir imzalı derleme kanıtı ve SHA256SUMS.txt yayımlar. Windows güvenlik ayarlarını kapatmak yerine SHA-256 özetini doğrula veya uygulamayı kaynak koddan kendin derle.",
      },
      {
        q: "Yönetici olarak çalışan pencerelerde tıklama neden çalışmayabilir?",
        a: "Windows Kullanıcı Arayüzü Ayrıcalık Yalıtımı (UIPI), normal yetkili uygulamaların yönetici yetkisiyle çalışan pencerelere fare girdisi göndermesini engeller. Ayrıca Ritavo hedef pencereyi örtüyorsa çalıştırmadan önce küçült.",
      },
    ],
    endHeading: "Kısayolunu seç.",
    softwareFeatures: [
      "Kurulum gerektirmeyen 473 KB taşınabilir Windows x64 çalıştırılabilir dosya",
      "1 ms–60.000 ms tıklama aralığı; Sol, Sağ, Orta tuş ve Tek, Çift, Üçlü tıklama",
      "İmleci izleme veya F8 ile yakalanan 256 sabit ekran noktasına sırayla tıklama",
      "Klavye kaydetmeden hareket, tıklama, sürükleme ve kaydırma yakalayan F7 fare makro kaydedici",
      "0,25×–4× oynatma hızı, döngü arası, başlangıç gecikmesi ve çalışma sınırı",
      "Özelleştirilebilir F9 genel başlat/durdur kısayolu ve Esc acil durdurma",
      "Taşınabilir .ritavo profil kaydı ve %LOCALAPPDATA%\\Ritavo yerel saklama",
    ],
  },
  guides: {
    autoClicker: {
      title: "Windows Otomatik Tıklayıcı Rehberi — Tıklama Aralığı ve Sabit Noktalar | Ritavo",
      description:
        "Ritavo 1.4.0’ı kurulumsuz kullan: 1–60.000 ms tıklama aralığı, fare tuşu ve tıklama türü seçimi, F8 ile 256 sabit nokta ekleme, F9 başlatma ve Esc ile durdurma rehberi.",
      crumb: "Otomatik Tıklayıcı Rehberi",
      eyebrow: "REHBER · OTOMATİK TIKLAYICI",
      h1: "Kurulumsuz otomatik tıklayıcı, tıklama aralığı ve sabit noktalar",
      lead:
        "Ritavo.exe’yi kurulum yapmadan istediğin klasörden çalıştır, milisaniye bazında tıklama aralığı belirle ve imleci izleme ya da 256 sabit nokta arasında seçim yap.",
      heroImgBase: "tr-0",
      heroImgAlt: "Ritavo 1.4.0 Tıklayıcı sekmesi: 100 ms tıklama aralığı, fare tuşu, tıklama türü, Tekrar alanı ve Nokta ekle düğmesi",
      sections: [
        {
          heading: "1. Kurulum gerektirmeyen ilk çalıştırma",
          paragraphs: [
            "Ritavo 1.4.0, 473 KB boyutunda tek bir Windows x64 dosyasıdır (Ritavo.exe). Kurulum sihirbazı çalıştırmaz, sistem servisi kurmaz ve Windows başlangıcına kayıt eklemez. Dosyayı istediğin klasöre indir, GitHub v1.4.0 sürümündeki SHA-256 değeriyle doğrula ve doğrudan aç.",
            "Güvenli bir ilk deneme için Tıklayıcı sekmesinde Tekrar alanına tıklayıp 1 yaz ve Enter’a bas. İmleci zararsız bir test hedefine getirip F9’a bas; Ritavo tek bir tıklama döngüsü yapar ve durur. 0 değeri sürekli çalışma anlamına gelir.",
          ],
          bullets: [
            "Herhangi bir sayısal değere tıklayıp yeni sayıyı yazabilir ve Enter ile onaylayabilirsin (Esc düzenlemeyi iptal eder).",
            "Tekrar sayısı (0–999.999) Tıklayıcı ve Makro sekmelerinde ortaktır.",
            "Ritavo hedef pencereyi örtüyorsa sağ üstteki küçültme düğmesiyle görev çubuğuna indir.",
          ],
        },
        {
          heading: "2. Tıklama aralığı, fare tuşu ve tıklama türü",
          paragraphs: [
            "Tıklama aralığı 1 ms ile 60.000 ms (60 saniye) arasında ayarlanabilir; büyük milisaniye değerine tıklayıp doğrudan yazabilir ya da − / + düğmelerini kullanabilirsin. Altta görünen Hedef CPS değeri bir tempo hedefidir.",
            "Gerçek tıklama hızı Windows zamanlayıcı çözünürlüğüne ve hedef uygulamanın girdi işleme hızına bağlıdır. Fare tuşu olarak Sol, Sağ veya Orta; tıklama türü olarak Tek, Çift veya Üçlü seçebilirsin.",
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
            "Varsayılan Konum seçeneği İmleci izle modudur: Ritavo imlecin bulunduğu noktaya tıklar ve imleç kendi penceresinin üstüne gelirse takibi otomatik olarak duraklatır.",
            "Sabit koordinatlara tıklamak için + Nokta ekle düğmesine bas, imleci hedefe götür ve F8 tuşuna bas (Esc iptal eder). En fazla 256 nokta kaydedilebilir; noktalar sırayla işlenir ve Tekrar sayısı nokta başına bir artar. Çöp kutusu simgesi son noktayı siler veya tümünü temizler.",
          ],
          bullets: [
            "Çalıştırmadan önce tüm sabit noktaların etkin ekran sınırları içinde olduğu doğrulanır.",
            "Ritavo penceresi sabit bir noktayı kapatıyorsa işlem durur ve uygulamayı küçültmeni ister.",
            "Ekran koordinatları sanal masaüstüne sabit olduğundan pencere düzenini ve ölçeklemeyi aynı tut.",
          ],
        },
        {
          heading: "4. F9 başlat/durdur, Esc acil durdurma ve zamanlayıcılar",
          paragraphs: [
            "F9 tuşu seçili aracı başka bir pencere odaktayken bile genel kısayol olarak başlatır veya durdurur. Esc tuşu çalışan işlemi veya nokta seçme modunu anında durdurur.",
            "Ayarlar sekmesinden Başlangıç gecikmesi (0–60 sn) ve Çalışma sınırı (0–86.400 sn; 0 = sınırsız) ekleyebilir, F9 düğmesine tıklayarak (isteğe bağlı Ctrl, Alt veya Shift ile) kendi kısayolunu atayabilirsin. Yönetici yetkisiyle çalışan pencerelerin standart uygulamalardan fare girdisini engelleyebileceğini unutma.",
          ],
          bullets: [
            "Varsayılan Başlat / durdur: F9 (F7, F8, F12, Esc ve sistem kombinasyonları ayrılmıştır).",
            "Acil durdurma: Esc (çalışma veya nokta seçimi sırasında her zaman etkin).",
            "Uygulama kapandığında tüm genel kısayollar temiz biçimde serbest bırakılır.",
          ],
          imgBase: "tr-2",
          imgAlt: "Ritavo Ayarlar sekmesi: F9 başlat/durdur kısayolu, 0 sn başlangıç gecikmesi, sınırsız çalışma sınırı ve profil düğmeleri",
        },
      ],
    },
    mouseMacro: {
      title: "Windows Fare Makro Kaydedici Rehberi — F7 Kayıt, F9 Oynatma, Esc Durdurma | Ritavo",
      description:
        "Ritavo 1.4.0 ile fare hareketlerini, tıklamaları, sürüklemeleri ve kaydırmayı kaydet ve oynat. F7 kayıt, 0,25–4× oynatma hızı, döngü arası, Esc durdurma ve .ritavo profil rehberi.",
      crumb: "Fare Makro Kaydedici Rehberi",
      eyebrow: "REHBER · FARE MAKRO KAYDEDİCİ",
      h1: "F7 ile fare kaydı, F9 ile oynatma ve Esc ile durdurma",
      lead:
        "Klavye tuşlarını kaydetmeden fare hareketini, tıklamaları, sürüklemeleri ve tekerlek kaydırmalarını yakala; 0,25×–4× hızda oynat ve taşınabilir .ritavo dosyası olarak sakla.",
      heroImgBase: "tr-1",
      heroImgAlt: "Ritavo 1.4.0 Makro sekmesi: kayıt süresi, dalga önizlemesi, Kayıt başlat, 1x hız, Tekrar, 500 ms döngü arası ve F9 Oynat",
      sections: [
        {
          heading: "1. F7 ile fare hareketlerini kaydetme",
          paragraphs: [
            "Herhangi bir penceredeyken F7 tuşuna bas (veya Makro sekmesinde Kayıt başlat düğmesine tıkla). Fare hareketlerini, tıklamaları, sürüklemeleri ve dikey/yatay kaydırmaları yap; bitirmek için yeniden F7’ye bas (veya Kaydı bitir / Esc kullan).",
            "Ritavo yalnızca düşük seviye fare olaylarını dinler (hareketler en az 8 ms aralıkla örneklenir) ve klavyede yazdıklarını asla kaydetmez. İlk fare hareketinden önceki boş bekleme süresi otomatik olarak kırpılır.",
          ],
          bullets: [
            "Kaydedilenler: imleç hareketi, Sol/Sağ/Orta/X1/X2 tıklama ve sürükleme, dikey ve yatay kaydırma.",
            "Kaydedilmeyenler: klavye tuşları ve metin girdileri.",
            "Kayıt sınırı: en fazla 15 dakika (900.000 ms) veya 150.000 fare olayı.",
          ],
        },
        {
          heading: "2. F9 ile oynatma ve Esc ile güvenli durdurma",
          paragraphs: [
            "Makro sekmesindeyken F9’a bas (veya Oynat düğmesine tıkla) ve kaydı oynat. Ayarlar sekmesindeyken F9’a basarsan Ritavo en son etkin olan araç sekmesine döner.",
            "İstediğin anda Esc tuşuna basarak oynatmayı anında durdurabilirsin. Durdurma sırasında basılı kalmış fare tuşları otomatik olarak serbest bırakılır; böylece sürükleme takılı kalmaz.",
          ],
          bullets: [
            "Oynatma hızları: 0,25×, 0,5×, 1×, 1,5×, 2×, 3× ve 4×.",
            "Döngü arası: tekrarlar arasında 0–60.000 ms bekleme (varsayılan 500 ms).",
            "Tekrar: tek seferlik önizleme için 1, sürekli döngü için 0 seç.",
          ],
        },
        {
          heading: "3. Taşınabilir .ritavo profilleri ve ekran düzeni",
          paragraphs: [
            "Normal kapanışta Ritavo tercihlerini ve son kaydını yerel olarak %LOCALAPPDATA%\\Ritavo\\last.ritavo dosyasına yazar. Birden fazla rutin saklamak veya başka bir bilgisayara aktarmak için Ayarlar sekmesindeki Profil · Kaydet ve Profil · Aç düğmelerini kullan.",
            "Dışa aktarılan .ritavo dosyaları yalnızca sayısal ayarları, sabit koordinatları ve fare zamanlamalarını içerir (eski .vellune dosyaları da açılabilir). Yükleme sırasında başlık, değer aralıkları, dosya boyutu (en fazla 12 MB) ve bozuk ek veriler doğrulanır.",
          ],
          bullets: [
            "Kaydedilen koordinatlar sanal ekrana sabittir; pencereleri ve monitör ölçeğini aynı düzende tut.",
            "Ritavo hedef tıklama noktasını örtüyorsa oynatmadan önce küçült.",
            "Yalnızca kendi oluşturduğun veya güvendiğin .ritavo profillerini oynat.",
          ],
          imgBase: "tr-2",
          imgAlt: "Ritavo Ayarlar sekmesi: Profil Aç, Profil Kaydet ve kısayol ayarları",
        },
      ],
    },
    security: {
      title: "Güvenlik, SHA-256 Doğrulama ve SmartScreen Politikası | Ritavo",
      description:
        "Ritavo 1.4.0 dosyasını SHA-256 ve GitHub derleme kanıtı ile nasıl doğrularsın, imzasız taşınabilir EXE’lerde SmartScreen uyarısı neden görünür ve gizlilik ilkeleri nelerdir?",
      crumb: "Güvenlik ve Doğrulama",
      eyebrow: "REHBER · GÜVENLİK VE GİZLİLİK",
      h1: "SHA-256 doğrulama, derleme kanıtı ve şeffaf SmartScreen açıklaması",
      lead:
        "Ritavo’nun nasıl derlendiğini, indirdiğin dosyayı bayt bayt nasıl doğrulayacağını ve imzasız bir açık kaynak EXE için Windows SmartScreen uyarısının ne anlama geldiğini açıkça inceliyoruz.",
      heroImgBase: "tr-2",
      heroImgAlt: "Ritavo 1.4.0 Ayarlar ekranı: 1.4.0 sürüm bilgisi ve yerel profil kontrolleri",
      sections: [
        {
          heading: "1. Ritavo.exe dosyasını SHA-256 ile doğrula",
          paragraphs: [
            "Her resmi masaüstü derlemesi GitHub Releases üzerinde SHA256SUMS.txt ile birlikte yayımlanır. Ritavo v1.4.0 (483.840 bayt) için yayımlanan SHA-256 özeti:",
          ],
          hashBox: true,
          bullets: [
            "Ritavo.exe dosyasının bulunduğu klasörde PowerShell’i aç ve aşağıdaki Get-FileHash komutunu çalıştır.",
            "Çıkan 64 karakterlik özetin tamamını GitHub Releases üzerindeki değerle karşılaştır.",
            "Tek bir karakter bile farklıysa dosyayı hemen sil ve çalıştırma.",
          ],
        },
        {
          heading: "2. GitHub Actions derleme kanıtını doğrula",
          paragraphs: [
            "Sürüm etiketleri GitHub barındırmalı Windows sunucularında .github/workflows/release.yml iş akışını tetikler. İş akışı test derlemesini ve kendi testlerini çalıştırır, yayın dosyasını derler, gömülü sürüm numarasını doğrular ve imzalı GitHub derleme kanıtı (provenance attestation) oluşturur.",
            "GitHub CLI (gh) kuruluysa bilgisayarındaki Ritavo.exe dosyasının resmi yayın iş akışı tarafından üretildiğini kriptografik olarak doğrulayabilirsin:",
          ],
          attestationBox: true,
          bullets: [
            "Resmi yayın iş akışı: HaKING06/ritavo deposundaki .github/workflows/release.yml.",
            "Dilersen main.cpp kaynak kodunu inceleyip Visual Studio 2022 ve build.cmd ile kendi ikili dosyanı derleyebilirsin.",
          ],
        },
        {
          heading: "3. SmartScreen ve Windows Authenticode durumu",
          paragraphs: [
            "Ritavo.exe dosyası Windows Authenticode kod imzalama sertifikasıyla imzalanmamıştır. Bu nedenle Windows Defender SmartScreen ilk çalıştırmada “Bilinmeyen yayıncı” uyarısı gösterebilir.",
            "SmartScreen’i veya Microsoft Defender’ı kapatmanı ya da güvenilmeyen kök sertifika yüklemeni kesinlikle önermiyoruz. Bunun yerine açık kaynak kodu incele, SHA-256 özetini ve GitHub derleme kanıtını doğrula ya da dosyayı kaynak koddan kendin derle.",
          ],
          bullets: [
            "Taşınabilir EXE durumu: imzasız (Windows Authenticode sertifikası yok).",
            "Microsoft Store durumu: Ritavo GitHub Releases üzerinden dağıtılır; Store kaydı halka açık ve indirilebilir olmadığı sürece mağaza düğmesi etkinleştirilmez.",
            "Yetki sınırı: Ritavo standart kullanıcı haklarıyla çalışır ve yönetici yetkili pencereleri kontrol edemez.",
          ],
        },
        {
          heading: "4. Yerel uygulama depolaması ve web sitesi gizliliği",
          paragraphs: [
            "Windows masaüstü uygulaması hiçbir ağ isteği yapmaz. Tercihler ve son kayıt yalnızca bilgisayarında %LOCALAPPDATA%\\Ritavo içinde saklanır; klavye girdisi kaydedilmez.",
            "ritavo.haking.tr sitesinde dil ve açık/koyu tema seçimin tarayıcının localStorage alanında kalır. Barındırma, güvenlik ve toplu trafik analizi Cloudflare tarafından sağlanır. İndirme sayacı yalnızca toplu sayacı, atomik tekilleştirme için 24 saatte temizlenen rastgele olay kimliklerini ve 10 dakikalık dönen karma hız sınırı kovalarını tutar; ham IP, parmak izi veya kalıcı ziyaretçi kimliği saklanmaz.",
          ],
          bullets: [
            "İndirme düğmeleri doğrudan GitHub Releases adresine bağlanır ve JavaScript kapalıyken de çalışır.",
            "692 başlangıç sayısı proje sahibinin ölçüm öncesi bildirdiği sabit veridir; tıklama istekleriyle toplanıp kullanıcı sayısı gibi sunulmaz.",
          ],
        },
      ],
    },
  },
  footer: {
    tag: "Windows için açık kaynaklı fare otomasyonu. Tek taşınabilir dosya, hesap gerekmez.",
    meta: "Windows x64 · Uygulama v1.4.0 · Site v1.4.1",
    cols: [
      {
        heading: "Ürün",
        links: [
          { label: "Özellikler", href: "/tr/#inside" },
          { label: "Dene", href: "/tr/#demo" },
          { label: "İndir", href: "/tr/#download" },
          { label: "Hakkında", href: "/tr/#about" },
        ],
      },
      {
        heading: "Rehberler",
        links: [
          { label: "Otomatik Tıklayıcı", routeKey: "autoClicker" },
          { label: "Fare Makro Kaydedici", routeKey: "mouseMacro" },
          { label: "Güvenlik ve SHA-256", routeKey: "security" },
          { label: "SSS", href: "/tr/#faq" },
        ],
      },
      {
        heading: "Proje",
        links: [
          { label: "Sürümler ve SHA-256 ↗", external: "releases" },
          { label: "Sürüm geçmişi ↗", external: "changelog" },
          { label: "Destek ve sorun bildir ↗", external: "issues" },
          { label: "Gizlilik politikası", href: "/tr/#privacy" },
          { label: "MIT lisansı ↗", external: "license" },
        ],
      },
    ],
    copyright: "© 2026–2027 Ritavo · HaKING06",
    backToTop: "Başa dön ↑",
  },
};
