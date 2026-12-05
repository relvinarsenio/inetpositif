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
        <h3>UU No. 19 Tahun 2016</h3>
      </div>
      <p>
        Perubahan atas UU No. 11 Tahun 2008 tentang Informasi dan Transaksi
        Elektronik.
      </p>
      <p class="legal-detail">
        Memuat ketentuan terkait muatan kesusilaan, perjudian, pencemaran nama
        baik, ancaman, informasi bohong, ujaran kebencian, dan SARA.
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
      <p>Tentang Penyelenggara Sistem Elektronik Lingkup Privat.</p>
      <p class="legal-detail">
        Mengatur kewajiban penyelenggara sistem elektronik terkait konten yang
        dilarang dan melanggar hukum.
      </p>
    </div>
  </article>
</div>
