<script>
  let { currentYear } = $props();
</script>

<footer class="site-footer">
  <div class="footer-brand">
    <span class="brand-mark" aria-hidden="true">T<span>+</span></span>
    <span>
      <strong>INTERNET POSITIF</strong>
      <small>Simulasi halaman pemberitahuan akses</small>
    </span>
  </div>

  <div class="footer-meta">
    <nav aria-label="Sumber informasi terkait">
      <a href="https://www.komdigi.go.id" target="_blank" rel="noopener noreferrer">Komdigi</a>
      <a href="https://trustpositif.komdigi.go.id" target="_blank" rel="noopener noreferrer">Trust Positif</a>
      <a href="https://aduankonten.id" target="_blank" rel="noopener noreferrer">Aduan Konten</a>
    </nav>
    <div class="footer-note">
      © {currentYear} · Antarmuka simulasi edukatif, bukan laman resmi pemerintah.
    </div>
  </div>
</footer>
