<script>
  import ArrowUpRight from "lucide-svelte/icons/arrow-up-right";
  import FileText from "lucide-svelte/icons/file-text";
  import Landmark from "lucide-svelte/icons/landmark";
</script>

<div class="legal-list">
  <article class="legal-card">
    <div class="legal-card__content">
      <span class="legal-card__number">RUJUKAN 01</span>
      <div class="legal-title-row">
        <Landmark size={19} strokeWidth={1.7} aria-hidden="true" />
        <div class="legal-source">
          <h3>
            <a
              class="legal-source-link"
              href="https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka halaman resmi UU No. 1 Tahun 2024 di JDIH BPK"
            >
              UU No. 1 Tahun 2024
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </h3>
          <a
            class="legal-source-preview"
            href="https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka halaman resmi UU No. 1 Tahun 2024 di JDIH BPK"
          >
            <div class="legal-source-preview__bar">
              <span class="legal-source-preview__domain">
                <img
                  class="legal-source-preview__favicon"
                  src="https://peraturan.bpk.go.id/30/assets/media/logos/bpk-ico.ico"
                  alt=""
                  width="16"
                  height="16"
                  loading="lazy"
                  decoding="async"
                />
                peraturan.bpk.go.id
              </span>
              <span class="legal-source-preview__open">
                Open <ArrowUpRight size={14} strokeWidth={1.8} />
              </span>
            </div>
            <img
              src="https://peraturan.bpk.go.id/images/peraturan-brand-banner.jpg"
              alt=""
              width="1280"
              height="670"
              loading="lazy"
              decoding="async"
            />
            <div class="legal-source-preview__copy">
              <strong>
                UU No. 1 Tahun 2024 tentang Perubahan Kedua atas UU No. 11 Tahun
                2008 tentang Informasi dan Transaksi Elektronik
              </strong>
              <p>
                Mengubah beberapa ketentuan UU ITE, yang sebelumnya telah diubah
                dengan UU No. 19 Tahun 2016.
              </p>
            </div>
          </a>
        </div>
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
        <div class="legal-source">
          <h3>
            <a
              class="legal-source-link"
              href="https://peraturan.bpk.go.id/Details/203049/permenkominfo-no-5-tahun-2020"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka halaman resmi Permenkominfo No. 5 Tahun 2020 di JDIH BPK"
            >
              Permenkominfo No. 5 Tahun 2020
              <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </h3>
          <a
            class="legal-source-preview"
            href="https://peraturan.bpk.go.id/Details/203049/permenkominfo-no-5-tahun-2020"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka halaman resmi Permenkominfo No. 5 Tahun 2020 di JDIH BPK"
          >
            <div class="legal-source-preview__bar">
              <span class="legal-source-preview__domain">
                <img
                  class="legal-source-preview__favicon"
                  src="https://peraturan.bpk.go.id/30/assets/media/logos/bpk-ico.ico"
                  alt=""
                  width="16"
                  height="16"
                  loading="lazy"
                  decoding="async"
                />
                peraturan.bpk.go.id
              </span>
              <span class="legal-source-preview__open">
                Open <ArrowUpRight size={14} strokeWidth={1.8} />
              </span>
            </div>
            <img
              src="https://peraturan.bpk.go.id/images/peraturan-brand-banner.jpg"
              alt=""
              width="1280"
              height="670"
              loading="lazy"
              decoding="async"
            />
            <div class="legal-source-preview__copy">
              <strong>
                Permenkominfo No. 5 Tahun 2020 tentang Penyelenggara Sistem
                Elektronik Lingkup Privat
              </strong>
              <p>
                Berstatus berlaku dan telah diubah dengan Permenkominfo No. 10
                Tahun 2021.
              </p>
            </div>
          </a>
        </div>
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
