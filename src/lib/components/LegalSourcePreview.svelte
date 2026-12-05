<script>
  import ArrowUpRight from "lucide-svelte/icons/arrow-up-right";

  export let id;
  export let href;
  export let title;

  let preview = null;
  let loading = false;
  let failed = false;

  $: domain = (() => {
    try {
      return new URL(href).hostname;
    } catch {
      return "";
    }
  })();

  async function loadPreview() {
    if (preview || loading) return;

    loading = true;
    failed = false;

    try {
      const response = await fetch(`/api/legal-preview?id=${encodeURIComponent(id)}`, {
        headers: { accept: "application/json" },
      });

      if (!response.ok) throw new Error("Preview request failed");

      const metadata = await response.json();
      if (!metadata.title || !metadata.description) {
        throw new Error("Source metadata is incomplete");
      }

      preview = metadata;
    } catch {
      failed = true;
    } finally {
      loading = false;
    }
  }
</script>

<div class="legal-source">
  <h3>
    <a
      class="legal-source-link"
      {href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka halaman resmi ${title} di JDIH BPK`}
      onmouseenter={loadPreview}
      onfocus={loadPreview}
    >
      {title}
      <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
    </a>
  </h3>
  <a
    class="legal-source-preview"
    {href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Buka halaman resmi ${title} di JDIH BPK`}
    onmouseenter={loadPreview}
    onfocus={loadPreview}
  >
    {#if preview}
      <div class="legal-source-preview__bar">
        <span class="legal-source-preview__domain">
          {#if preview.icon}
            <img
              class="legal-source-preview__favicon"
              src={preview.icon}
              alt=""
              width="16"
              height="16"
              loading="lazy"
              decoding="async"
            />
          {/if}
          {preview.domain}
        </span>
        <span class="legal-source-preview__open">
          Open <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
      {#if preview.image}
        <img
          src={preview.image}
          alt=""
          width="1280"
          height="670"
          loading="lazy"
          decoding="async"
        />
      {/if}
      <div class="legal-source-preview__copy">
        <strong>{preview.title}</strong>
        <p>{preview.description}</p>
      </div>
    {:else if loading}
      <div class="legal-source-preview__bar">
        <span class="legal-source-preview__domain">{domain}</span>
        <span class="legal-source-preview__open">
          Open <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
      <div class="legal-source-preview__loading-art" aria-hidden="true"></div>
      <div class="legal-source-preview__copy">
        <strong>Memuat pratinjau dari situs resmi…</strong>
        <p>Mengambil judul dan ringkasan terbaru.</p>
      </div>
    {:else if failed}
      <div class="legal-source-preview__bar">
        <span class="legal-source-preview__domain">{domain}</span>
        <span class="legal-source-preview__open">
          Open <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
      <div class="legal-source-preview__copy">
        <strong>Pratinjau belum tersedia.</strong>
        <p>Buka halaman resmi untuk melihat detailnya.</p>
      </div>
    {/if}
  </a>
</div>
