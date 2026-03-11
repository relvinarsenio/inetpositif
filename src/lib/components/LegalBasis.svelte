<script>
  import { fly } from 'svelte/transition';
  import Globe from "lucide-svelte/icons/globe";
</script>

<div
  class="text-[12px] uppercase tracking-[0.05em] text-(--text-muted) font-[600] mb-[16px] border-b border-(--border)/50 pb-[8px]"
>
  Dasar Hukum
</div>
<div class="flex flex-col gap-[12px] mb-[30px]">
  <div
    in:fly={{ y: 20, duration: 400, delay: 600 }}
    class="flex gap-[12px] items-start p-[16px] bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-[12px] border border-white/60 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-colors duration-300"
  >
    <Globe size={18} class="text-(--brand-red) shrink-0 mt-[2px]" />
    <div>
      <strong class="block text-[14px] mb-[2px] text-(--text-main)"
        >UU No. 19 Tahun 2016</strong
      >
      <p class="text-[13px] text-(--text-muted) m-0">
        Perubahan Atas UU No. 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik
      </p>
      <p
        class="mt-[6px] opacity-80 leading-[1.5] text-[13px] text-(--text-muted) m-0"
      >
        Pasal 27-29: Larangan atas konten melanggar kesusilaan, perjudian, pencemaran nama baik, ancaman, hoaks, ujaran kebencian dan SARA diatur secara terpisah dalam Pasal 27, 28, dan 29 UU No. 19 Tahun 2016.
      </p>
    </div>
  </div>
  <div
    in:fly={{ y: 20, duration: 400, delay: 700 }}
    class="flex gap-[12px] items-start p-[16px] bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-[12px] border border-white/60 dark:border-white/10 hover:bg-white/70 dark:hover:bg-white/10 transition-colors duration-300"
  >
    <Globe size={18} class="text-(--brand-red) shrink-0 mt-[2px]" />
    <div>
      <strong class="block text-[14px] mb-[2px] text-(--text-main)"
        >Peraturan Menteri Kominfo No. 5 Tahun 2020</strong
      >
      <p class="text-[13px] text-(--text-muted) m-0">
        Tentang Penyelenggara Sistem Elektronik Lingkup Privat
      </p>
      <p
        class="mt-[6px] opacity-80 leading-[1.5] text-[13px] text-(--text-muted) m-0"
      >
        Mengatur kewajiban untuk memblokir konten negatif dan melawan hukum dalam sistem elektronik.
      </p>
    </div>
  </div>
</div>
