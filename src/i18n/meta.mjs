export const SITE = {
  origin: "https://ritavo.haking.tr",
  brand: "Ritavo",
  author: "HaKING06",
  authorUrl: "https://github.com/HaKING06",
  repoUrl: "https://github.com/HaKING06/ritavo",
  releasesUrl: "https://github.com/HaKING06/ritavo/releases",
  issuesUrl: "https://github.com/HaKING06/ritavo/issues",
  licenseUrl: "https://github.com/HaKING06/ritavo/blob/main/LICENSE",
  changelogUrl: "https://github.com/HaKING06/ritavo/blob/main/CHANGELOG.md",
  cloudflarePrivacyUrl: "https://www.cloudflare.com/privacypolicy/",
  appVersion: "1.4.0",
  siteVersion: "1.4.1",
  releaseDate: "2026-12-31",
  siteLastMod: "2027-01-01",
  downloadUrl: "https://github.com/HaKING06/ritavo/releases/download/v1.4.0/Ritavo.exe",
  releaseTagUrl: "https://github.com/HaKING06/ritavo/releases/tag/v1.4.0",
  sha256SumsUrl: "https://github.com/HaKING06/ritavo/releases/download/v1.4.0/SHA256SUMS.txt",
  sha256Hash: "3350e5c2672f8215c9d3e81a4b6b709d8cb7697660520d37108b71b1fe4cb29b",
  exeSizeBytes: 483840,
  exeSizeKb: 473,
  baselineUsers: 692,
  defaultLocale: "en",
  // Verified 2027-01-01 against Microsoft Store Display Catalog (US & TR): unlisted / empty.
  // Keep disabled until Store listing 9P36M89NZ1WT is publicly live and downloadable.
  storeId: "9P36M89NZ1WT",
  storePublic: false,
  powershellHashCmd: "Get-FileHash .\\Ritavo.exe -Algorithm SHA256",
  ghAttestationCmd:
    "gh attestation verify Ritavo.exe --repo HaKING06/ritavo --signer-workflow HaKING06/ritavo/.github/workflows/release.yml",
};

export const ROUTES = {
  home: {
    en: "/",
    tr: "/tr/",
  },
  autoClicker: {
    en: "/guides/auto-clicker/",
    tr: "/tr/rehber/otomatik-tiklayici/",
  },
  mouseMacro: {
    en: "/guides/mouse-macro-recorder/",
    tr: "/tr/rehber/fare-makro-kaydedici/",
  },
  security: {
    en: "/guides/security-and-verification/",
    tr: "/tr/rehber/guvenlik-ve-dogrulama/",
  },
};
