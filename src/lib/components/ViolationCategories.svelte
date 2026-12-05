<script>
  import ShieldAlert from "lucide-svelte/icons/shield-alert";
  import Dices from "lucide-svelte/icons/dices";
  import Fish from "lucide-svelte/icons/fish";
  import Copyright from "lucide-svelte/icons/copyright";
  import Siren from "lucide-svelte/icons/siren";
  import Ban from "lucide-svelte/icons/ban";

  const categories = [
    { icon: ShieldAlert, label: "Pornografi" },
    { icon: Dices, label: "Perjudian" },
    { icon: Fish, label: "Phishing" },
    { icon: Copyright, label: "Hak cipta" },
    { icon: Siren, label: "Radikalisme" },
    { icon: Ban, label: "SARA / hoaks" },
  ];
</script>

<ul class="category-grid" aria-label="Kategori konten yang dapat dibatasi">
  {#each categories as { icon: Icon, label }, index (label)}
    <li class="category-card">
      <span class="category-card__icon">
        <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span class="category-card__copy">
        <small>KLASIFIKASI 0{index + 1}</small>
        <strong>{label}</strong>
      </span>
    </li>
  {/each}
</ul>
