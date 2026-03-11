<script>
  import { onMount } from "svelte";
  import { fly } from 'svelte/transition';
  import ChevronLeft from "lucide-svelte/icons/chevron-left";
  import Ban from "lucide-svelte/icons/ban";
  
  import BrandSidebar from "./lib/components/BrandSidebar.svelte";
  import ViolationCategories from "./lib/components/ViolationCategories.svelte";
  import LegalBasis from "./lib/components/LegalBasis.svelte";
  import AppFooter from "./lib/components/AppFooter.svelte";

  let currentDate = $state("");
  let blockedDomain = $state("");
  const currentYear = new Date().getFullYear();

  onMount(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const params = new URLSearchParams(window.location.search);
    const siteUri = params.get("cf_site_uri");

    if (siteUri) {
      try {
        blockedDomain = new URL(siteUri).hostname;
      } catch (e) {
        blockedDomain = siteUri;
      }
    } else {
      blockedDomain = window.location.hostname;
    }

    currentDate = new Date().toLocaleString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  });
</script>

<svelte:head>
  <meta
    name="description"
    content="Halaman blokir Internet Positif dari Kementerian Komunikasi dan Digital Republik Indonesia. Situs ini diblokir karena melanggar peraturan perundang-undangan di Indonesia."
  />
  <meta
    name="keywords"
    content="Internet Positif, Trust+, Komdigi, blokir situs, konten negatif, pemblokiran, UU ITE, Indonesia, keamanan internet, filter konten, konten terlarang, Trust Positif"
  />
  <meta
    name="author"
    content="Kementerian Komunikasi dan Digital Republik Indonesia"
  />
  <meta name="language" content="id" />
  <meta name="geo.country" content="id" />
  <meta name="geo.region" content="id_ID" />
  <meta name="geo.placename" content="Indonesia" />
  <meta name="robots" content="index,follow" />
  <meta name="googlebot" content="index,follow" />
  <meta name="google" content="notranslate" />
  <meta name="rating" content="general" />
  <meta name="revisit-after" content="7 days" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta
    property="og:title"
    content="Internet Positif - Akses Dibatasi | Komdigi Trust+ Filtering System"
  />
  <meta
    property="og:description"
    content="Situs ini tidak dapat diakses karena termasuk dalam kategori yang dilarang berdasarkan peraturan di Indonesia."
  />
  <meta property="og:type" content="website" />
  <meta
    property="og:url"
    content="https://trustpositif.komdigi.go.id/blocked"
  />
  <meta
    property="og:image"
    content="https://trustpositif.komdigi.go.id/og-image.jpg"
  />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:site_name" content="Internet Positif" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="Internet Positif - Akses Dibatasi" />
  <meta
    name="twitter:description"
    content="Situs ini tidak dapat diakses karena termasuk dalam kategori yang dilarang berdasarkan peraturan di Indonesia."
  />
  <meta
    name="twitter:image"
    content="https://trustpositif.komdigi.go.id/twitter-image.jpg"
  />
  <link rel="canonical" href="https://trustpositif.komdigi.go.id" />
  <title
    >Internet Positif - Akses Dibatasi | Komdigi Trust+ Filtering System</title
  >
  {@html `<script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Internet Positif - Akses Dibatasi",
      "description": "Halaman blokir Internet Positif dari Kementerian Komunikasi dan Digital RI",
      "publisher": {
        "@type": "Organization",
        "name": "Kementerian Komunikasi dan Digital RI",
        "url": "https://www.komdigi.go.id",
        "logo": "https://www.komdigi.go.id/logo.png"
      }
    }
    </script>`}
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-[20px] bg-[#e2e8f0] dark:bg-[#0f172a] relative overflow-hidden">
  <div class="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-(--brand-red) opacity-[0.25] dark:opacity-[0.15] blur-[100px] pointer-events-none md:w-[35vw] md:h-[35vw]"></div>
  <div class="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600 opacity-[0.2] dark:opacity-10 blur-[100px] pointer-events-none md:w-[35vw] md:h-[35vw]"></div>

  <div
    in:fly={{ y: 30, duration: 600, delay: 100 }}
    class="relative flex flex-col bg-white/60 dark:bg-black/40 backdrop-blur-2xl border border-white/60 dark:border-white/5 w-full max-w-[1100px] rounded-[24px] overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] md:flex-row md:min-h-[650px] z-10"
  >
    <BrandSidebar />

    <main class="flex-1 flex flex-col p-[30px] md:p-[50px] md:overflow-y-auto">
      <div class="mb-[30px] text-center md:text-left">
        <div
          class="inline-flex items-center gap-[6px] bg-white/60 dark:bg-black/40 backdrop-blur-md text-(--brand-red) px-[12px] py-[6px] rounded-[100px] text-[13px] font-[600] mb-[16px] border border-white/60 dark:border-white/10 shadow-sm"
        >
          <Ban size={16} />
          <span>Akses Dibatasi</span>
        </div>
        <div>
          <h2
            class="text-[24px] font-[700] text-(--text-main) mb-[12px] break-all"
          >
            {blockedDomain}
          </h2>
        </div>
        <p
          class="text-(--text-muted) text-[15px] max-w-[600px] mx-auto m-0 md:max-w-none md:mx-0"
        >
          Situs ini tidak dapat diakses karena terindikasi mengandung konten
          yang melanggar peraturan perundang-undangan di Indonesia.
        </p>
      </div>

      <ViolationCategories />
      <LegalBasis />

      <div
        class="flex flex-col items-center gap-[20px] mt-auto pt-[20px] border-t border-(--border)/50 md:flex-row md:justify-between"
      >
        <div
          class="flex flex-col items-center text-[13px] text-(--text-muted) md:items-start"
        >
          <small>Waktu Pemblokiran:</small>
          <span>{currentDate}</span>
        </div>
        <button
          onclick={() => history.back()}
          aria-label="Kembali ke halaman sebelumnya"
          class="inline-flex items-center justify-center gap-[8px] bg-(--button-bg) text-(--button-text) px-[28px] py-[12px] pl-[20px] rounded-[100px] font-[600] text-[14px] border-none cursor-pointer transition-all duration-200 w-full hover:bg-(--button-hover-bg) hover:-translate-y-[1px] md:w-auto"
        >
          <ChevronLeft size={18} />
          Kembali
        </button>
      </div>

      <AppFooter {currentYear} />
    </main>
  </div>
</div>
