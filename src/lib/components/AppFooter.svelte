<script>
  let { currentYear } = $props();
</script>

<footer
  class="mt-[30px] flex flex-col items-center gap-[20px] text-[12px] text-(--text-muted) pt-[10px] text-center md:flex-row md:justify-between md:text-left md:items-center"
>
  <div
    class="flex items-center justify-center gap-[12px] font-[600] text-center leading-[1.4] max-w-[320px] mx-auto md:m-0 md:max-w-none md:justify-start md:text-left"
  >
    <img
      src="/favicon.svg"
      alt="Logo Komdigi"
      width="20"
      height="20"
      class="pointer-events-none select-none"
      draggable="false"
    />
    <span>&copy; {currentYear} Kementerian Komunikasi dan Digital RI</span>
  </div>
  <nav
    aria-label="Tautan resmi pemerintah"
    class="flex gap-[8px_16px] items-center flex-wrap justify-center md:justify-end"
  >
    <a
      href="https://www.komdigi.go.id"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Kunjungi situs resmi Komdigi"
      class="text-(--text-muted) no-underline transition-colors duration-200 hover:text-(--brand-red)"
      >www.komdigi.go.id</a
    >
    <span class="text-(--dot-color)">•</span>
    <a
      href="https://trustpositif.komdigi.go.id"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Kunjungi situs Internet Positif"
      class="text-(--text-muted) no-underline transition-colors duration-200 hover:text-(--brand-red)"
      >Internet Positif</a
    >
    <span class="text-(--dot-color)">•</span>
    <a
      href="https://aduankonten.id"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Laporkan konten negatif di Aduan Konten"
      class="text-(--brand-red) font-[600] no-underline transition-colors duration-200 hover:text-(--brand-red)"
      >Aduan Konten</a
    >
  </nav>
</footer>
