<script>
  let { currentYear } = $props();
</script>

<footer class="site-footer">
  <div class="footer-brand">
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

  <nav class="footer-links" aria-label="Tautan resmi pemerintah">
    <a href="https://www.komdigi.go.id" target="_blank" rel="noopener noreferrer" aria-label="Kunjungi situs resmi Komdigi">www.komdigi.go.id</a>
    <span class="footer-separator">•</span>
    <a href="https://trustpositif.komdigi.go.id" target="_blank" rel="noopener noreferrer" aria-label="Kunjungi situs Internet Positif">Internet Positif</a>
    <span class="footer-separator">•</span>
    <a href="https://aduankonten.id" target="_blank" rel="noopener noreferrer" aria-label="Laporkan konten negatif di Aduan Konten">Aduan Konten</a>
  </nav>
</footer>
