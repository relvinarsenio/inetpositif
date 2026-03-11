<script>
  import { fly } from 'svelte/transition';
  import ShieldAlert from "lucide-svelte/icons/shield-alert";
  import Dices from "lucide-svelte/icons/dices";
  import Fish from "lucide-svelte/icons/fish";
  import Copyright from "lucide-svelte/icons/copyright";
  import Siren from "lucide-svelte/icons/siren";
  import Ban from "lucide-svelte/icons/ban";
</script>

<div
  class="text-[12px] uppercase tracking-[0.05em] text-(--text-muted) font-[600] mb-[16px] border-b border-(--border)/50 pb-[8px]"
>
  Kategori Pelanggaran
</div>
<div class="grid grid-cols-2 gap-[12px] mb-[30px] md:grid-cols-3">
  {#each [
    { icon: ShieldAlert, label: 'Pornografi' },
    { icon: Dices, label: 'Perjudian' },
    { icon: Fish, label: 'Phishing' },
    { icon: Copyright, label: 'Hak Cipta' },
    { icon: Siren, label: 'Radikalisme' },
    { icon: Ban, label: 'SARA/Hoaks' }
  ] as { icon: Icon, label }, i}
    <div
      in:fly={{ y: 20, duration: 400, delay: 300 + (i * 50) }}
      class="flex flex-col items-center justify-center p-[16px] bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-[12px] border border-white/60 dark:border-white/10 text-center gap-[8px] transition-all duration-300 hover:bg-white/70 dark:hover:bg-white/10 hover:border-(--brand-red)/30 dark:hover:border-(--brand-red)/50 hover:shadow-[0_8px_16px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-[2px] text-(--brand-red) group hover:scale-[1.02]"
    >
      <Icon size={24} class="transition-transform duration-300 group-hover:scale-110" />
      <span class="text-[13px] font-[500] text-(--text-main)"
        >{label}</span
      >
    </div>
  {/each}
</div>
