<script>
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";
  import ArrowLeft from "lucide-svelte/icons/arrow-left";
  import ArrowUpRight from "lucide-svelte/icons/arrow-up-right";
  import Check from "lucide-svelte/icons/check";
  import Clock from "lucide-svelte/icons/clock";
  import Copy from "lucide-svelte/icons/copy";

  import BrandSidebar from "./lib/components/BrandSidebar.svelte";
  import ViolationCategories from "./lib/components/ViolationCategories.svelte";
  import LegalBasis from "./lib/components/LegalBasis.svelte";
  import AppFooter from "./lib/components/AppFooter.svelte";

  let currentDate = $state("");
  let scrollbarCenterOffset = $state(0);
  let blockedDomain = $state("");
  let copied = $state(false);
  let pageReady = $state(false);
  let headerHidden = $state(false);
  let activeSection = $state("");

  let copyTimer;
  let entryTimer;
  let scrollFrame = 0;
  let lastScrollY = 0;

  const currentYear = new Date().getFullYear();

  onMount(() => {
    const updateCenterOffset = () => {
      const isCompactViewport = window.matchMedia("(max-width: 800px)").matches;
      const reservedScrollbarWidth = Math.max(
        0,
        window.innerWidth - document.documentElement.clientWidth,
      );
      const offset = isCompactViewport ? reservedScrollbarWidth / 2 : 0;
      scrollbarCenterOffset = offset;
      document.documentElement.style.setProperty("--scrollbar-center-offset", offset + "px");
    };

    updateCenterOffset();
    window.addEventListener("resize", updateCenterOffset, { passive: true });

    const params = new URLSearchParams(window.location.search);
    const siteUri = params.get("cf_site_uri");

    if (siteUri) {
      try {
        blockedDomain = new URL(siteUri).hostname || siteUri;
      } catch {
        blockedDomain = siteUri;
      }
    } else {
      blockedDomain = window.location.hostname || "alamat tidak diketahui";
    }

    currentDate = new Date().toLocaleString("id-ID", {
      dateStyle: "long",
      timeStyle: "short",
    });

    let disposed = false;
    const revealPage = () => {
      if (!disposed) pageReady = true;
    };
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      revealPage();
    } else {
      const faviconReady = new Promise((resolve) => {
        const icon = new Image();
        icon.onload = resolve;
        icon.onerror = resolve;
        icon.src = "/favicon.svg";
        if (icon.complete) resolve();
      });
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      entryTimer = window.setTimeout(revealPage, 900);
      Promise.allSettled([fontsReady, faviconReady]).then(() => {
        if (disposed) return;
        if (entryTimer) window.clearTimeout(entryTimer);
        entryTimer = window.setTimeout(revealPage, 160);
      });
    }

    const updateActiveSection = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.34, 240);
      const categories = document.getElementById("kategori");
      const legal = document.getElementById("dasar-hukum");
      const categoryTop = categories ? categories.getBoundingClientRect().top + window.scrollY : Infinity;
      const legalTop = legal ? legal.getBoundingClientRect().top + window.scrollY : Infinity;

      if (marker >= legalTop) activeSection = "dasar-hukum";
      else if (marker >= categoryTop) activeSection = "kategori";
      else activeSection = "";
    };

    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 24 || y < lastScrollY - 4) {
          headerHidden = false;
        } else if (y > lastScrollY + 5 && y > 96) {
          headerHidden = true;
        }
        updateActiveSection();
        lastScrollY = y;
        scrollFrame = 0;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateActiveSection();
    window.requestAnimationFrame(updateActiveSection);

    return () => {
      window.removeEventListener("resize", updateCenterOffset);
      window.removeEventListener("scroll", handleScroll);
      disposed = true;
      if (entryTimer) window.clearTimeout(entryTimer);
      if (copyTimer) window.clearTimeout(copyTimer);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  });

  async function copyDomain() {
    if (!blockedDomain) return;
    try {
      await navigator.clipboard.writeText(blockedDomain);
      copied = true;
      if (copyTimer) window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copied = false;
      }, 1800);
    } catch {
      copied = false;
    }
  }

  function moveMagnet(event) {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (bounds.left + bounds.width / 2)) * 0.12;
    const y = (event.clientY - (bounds.top + bounds.height / 2)) * 0.12;
    event.currentTarget.style.setProperty("--magnet-x", x + "px");
    event.currentTarget.style.setProperty("--magnet-y", y + "px");
  }

  function resetMagnet(event) {
    event.currentTarget.style.setProperty("--magnet-x", "0px");
    event.currentTarget.style.setProperty("--magnet-y", "0px");
  }
</script>

<svelte:head>
  <meta
    name="description"
    content="Informasi mengenai pembatasan akses internet dan kanal resmi untuk mempelajari dasar kebijakan."
  />
  <title>Internet Positif — Simulasi Pemberitahuan Akses</title>
</svelte:head>

{#if !pageReady}
  <div class="entry-screen" role="status" aria-live="polite" aria-label="Menyiapkan halaman" transition:fade={{ duration: 240 }}>
    <img class="entry-mark" src="/favicon.svg" alt="" width="68" height="80" />
    <div class="entry-caption">TRUST+ / INTERFACE SIMULATION</div>
    <div class="entry-rule"><span></span></div>
  </div>
{/if}

<header
  class:header-hidden={headerHidden}
  class="site-header"
  style:translate={scrollbarCenterOffset + "px 0"}
  inert={!pageReady}
>
  <a class="brand-lockup" href="#top" aria-label="Internet Positif, ke awal halaman">
    <img class="brand-mark" src="/favicon.svg" alt="" width="38" height="38" />
    <span class="brand-type">
      <strong>INTERNET POSITIF</strong>
      <small>TRUST+ INFORMATION SYSTEM</small>
    </span>
  </a>

  <nav class="site-nav" aria-label="Navigasi halaman">
    <a class:active={activeSection === "kategori"} aria-current={activeSection === "kategori" ? "location" : undefined} href="#kategori">Klasifikasi</a>
    <a class:active={activeSection === "dasar-hukum"} aria-current={activeSection === "dasar-hukum" ? "location" : undefined} href="#dasar-hukum">Dasar hukum</a>
  </nav>

  <a class="header-status" href="https://trustpositif.komdigi.go.id" target="_blank" rel="noopener noreferrer">
    <span class="status-dot"></span>
    <span>Portal Trust+</span>
    <ArrowUpRight size={14} aria-hidden="true" />
  </a>
</header>

<main
  id="top"
  aria-busy={!pageReady}
  inert={!pageReady}
  style:translate={scrollbarCenterOffset + "px 0"}
>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <div class="eyebrow">
        <span class="eyebrow-rule"></span>
        <span>SIMULASI ANTARMUKA</span>
        <span class="eyebrow-index">01 / 03</span>
      </div>

      <h1 id="hero-title" aria-label="Akses dibatasi">
        <span class="headline-line"><span class="reveal-word" style="--delay: 80ms">AKSES</span></span>
        <span class="headline-line headline-line--accent"><span class="reveal-word" style="--delay: 180ms">DIBATASI<span class="headline-period">.</span></span></span>
      </h1>

      <p class="hero-description">
        Alamat yang Anda tuju tidak dapat dibuka melalui jaringan ini. Pembatasan akses
        diterapkan sesuai klasifikasi dan ketentuan yang berlaku.
      </p>

      <div class="domain-card">
        <div class="domain-card__meta">
          <span>ALAMAT YANG DIMINTA</span>
          <span class="domain-live"><span></span>TERDETEKSI</span>
        </div>
        <div class="domain-card__value">
          <code>{blockedDomain}</code>
          <button
            class="copy-button"
            type="button"
            onclick={copyDomain}
            aria-label={copied ? "Alamat disalin" : "Salin alamat"}
            title={copied ? "Tersalin" : "Salin alamat"}
          >
            {#if copied}
              <Check size={17} aria-hidden="true" />
              <span>Tersalin</span>
            {:else}
              <Copy size={17} aria-hidden="true" />
              <span>Salin</span>
            {/if}
          </button>
        </div>
      </div>

      <div class="hero-actions">
        <button
          class="button-primary magnetic-button"
          type="button"
          onclick={() => history.back()}
          onpointermove={moveMagnet}
          onpointerleave={resetMagnet}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Kembali</span>
        </button>
        <a class="text-link" href="#dasar-hukum">
          Pelajari kebijakan
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>

      <div class="hero-metadata">
        <div class="time-stamp">
          <Clock size={15} aria-hidden="true" />
          <span>Waktu pemeriksaan</span>
          <strong>{currentDate}</strong>
        </div>
        <span class="reference-code">MODE&nbsp; / &nbsp;SIMULASI</span>
      </div>
    </div>

    <BrandSidebar />
  </section>

  <div class="assurance-strip" aria-label="Informasi layanan">
    <span class="assurance-label">INFORMASI LAYANAN</span>
    <span class="assurance-item"><i>01</i> Penyaringan konten</span>
    <span class="assurance-item"><i>02</i> Dasar kebijakan terbuka</span>
    <a class="assurance-link" href="https://aduankonten.id" target="_blank" rel="noopener noreferrer">
      Kanal aduan <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  </div>

  <section class="content-section" id="kategori" aria-labelledby="categories-title">
    <div class="section-heading">
      <div class="section-index">02 <span>/</span> KLASIFIKASI</div>
      <div class="section-heading__body">
        <h2 id="categories-title">Kategori konten<br />yang dapat dibatasi.</h2>
        <p>
          Sistem penyaringan mencakup beberapa klasifikasi. Daftar ini memberi konteks
          umum dan tidak menyatakan alasan spesifik untuk alamat yang sedang dibuka.
        </p>
      </div>
    </div>
    <ViolationCategories />
  </section>

  <section class="content-section legal-section" id="dasar-hukum" aria-labelledby="legal-title">
    <div class="section-heading">
      <div class="section-index">03 <span>/</span> KEBIJAKAN</div>
      <div class="section-heading__body">
        <h2 id="legal-title">Landasan<br />pelaksanaan.</h2>
        <p>
          Ketentuan yang menjadi rujukan pengelolaan konten dan sistem elektronik
          di Indonesia.
        </p>
      </div>
    </div>
    <LegalBasis />
  </section>

  <AppFooter {currentYear} />
</main>
