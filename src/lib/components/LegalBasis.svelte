<script>
  import FileText from "lucide-svelte/icons/file-text";
  import Landmark from "lucide-svelte/icons/landmark";
  import LegalSourcePreview from "./LegalSourcePreview.svelte";
</script>

<div class="legal-list">
  <article class="legal-card">
    <div class="legal-card__content">
      <span class="legal-card__number">RUJUKAN 01</span>
      <div class="legal-title-row">
        <Landmark size={19} strokeWidth={1.7} aria-hidden="true" />
        <LegalSourcePreview
          id="uu-1-2024"
          href="https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024"
          title="UU No. 1 Tahun 2024"
        />
      </div>
      <p>
        Perubahan kedua atas UU No. 11 Tahun 2008 tentang Informasi dan Transaksi
        Elektronik; perubahan pertamanya ditetapkan melalui{" "}
        <a
          class="legal-inline-link"
          href="https://peraturan.bpk.go.id/Details/37582/uu-no-19-tahun-2016"
          target="_blank"
          rel="noopener noreferrer"
        >UU No. 19 Tahun 2016</a>.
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
        <LegalSourcePreview
          id="permenkominfo-5-2020"
          href="https://peraturan.bpk.go.id/Details/203049/permenkominfo-no-5-tahun-2020"
          title="Permenkominfo No. 5 Tahun 2020"
        />
      </div>
      <p>
        Tentang Penyelenggara Sistem Elektronik Lingkup Privat. Pasal 47 diubah
        dengan
        <a
          class="legal-inline-link"
          href="https://peraturan.bpk.go.id/Details/203121/permenkominfo-no-10-tahun-2021"
          target="_blank"
          rel="noopener noreferrer"
        >Permenkominfo No. 10 Tahun 2021</a>.
      </p>
      <p class="legal-detail">
        Mengatur kewajiban Penyelenggara Sistem Elektronik Lingkup Privat.
      </p>
    </div>
  </article>
</div>
