<script>
  import FileText from "lucide-svelte/icons/file-text";
  import Landmark from "lucide-svelte/icons/landmark";
</script>

<div class="legal-list">
  <article class="legal-card">
    <div class="legal-card__content">
      <span class="legal-card__number">RUJUKAN 01</span>
      <div class="legal-title-row">
        <Landmark size={19} strokeWidth={1.7} aria-hidden="true" />
        <h3>UU No. 1 Tahun 2024</h3>
      </div>
      <p>
        Perubahan kedua atas UU No. 11 Tahun 2008 tentang Informasi dan Transaksi
        Elektronik; perubahan pertamanya ditetapkan melalui UU No. 19 Tahun 2016.
      </p>
      <p class="legal-detail">
        Menyempurnakan ketentuan mengenai informasi elektronik, perbuatan yang
        dilarang, dan peran Pemerintah.
      </p>
    </div>
  </article>

  <article class="legal-card">
    <div class="legal-card__content">
      <span class="legal-card__number">RUJUKAN 02</span>
      <div class="legal-title-row">
        <FileText size={19} strokeWidth={1.7} aria-hidden="true" />
        <h3>Permenkominfo No. 5 Tahun 2020</h3>
      </div>
      <p>
        Tentang Penyelenggara Sistem Elektronik Lingkup Privat. Pasal 47 diubah
        dengan Permenkominfo No. 10 Tahun 2021.
      </p>
      <p class="legal-detail">
        Mengatur kewajiban Penyelenggara Sistem Elektronik Lingkup Privat.
      </p>
    </div>
  </article>
</div>
