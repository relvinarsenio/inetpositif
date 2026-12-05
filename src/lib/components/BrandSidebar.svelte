<aside class="network-gate" aria-label="Ilustrasi gerbang jaringan. Status akses: tidak diteruskan. Mode simulasi.">
  <div class="network-gate__header">
    <span class="network-gate__eyebrow"><i aria-hidden="true"></i> NETWORK / ACCESS GATE</span>
    <span class="network-gate__code">TRUST+ / 01</span>
  </div>

  <div class="network-gate__stage" aria-hidden="true">
    <svg viewBox="0 0 520 360" role="presentation" focusable="false">
      <defs>
        <radialGradient id="gate-core-aura">
          <stop offset="0" stop-color="var(--signal)" stop-opacity=".3" />
          <stop offset="1" stop-color="var(--signal)" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="gate-shell-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--paper-bright)" stop-opacity=".4" />
          <stop offset="1" stop-color="var(--signal)" stop-opacity=".035" />
        </linearGradient>
      </defs>

      <path class="network-gate__grid" d="M28 72H492M28 126H492M28 180H492M28 234H492M28 288H492M80 40V320M170 40V320M260 40V320M350 40V320M440 40V320" />
      <circle class="network-gate__orbit network-gate__orbit--outer" cx="260" cy="180" r="145" />
      <circle class="network-gate__orbit network-gate__orbit--middle" cx="260" cy="180" r="119" />
      <circle class="network-gate__orbit network-gate__orbit--inner" cx="260" cy="180" r="91" />

      <path class="network-gate__trace network-gate__trace--incoming" d="M28 148H142C178 148 196 168 226 168H252" />
      <path class="network-gate__trace network-gate__trace--incoming network-gate__trace--primary" d="M28 180H252" />
      <path class="network-gate__trace network-gate__trace--incoming" d="M28 212H142C178 212 196 192 226 192H252" />
      <path class="network-gate__trace network-gate__trace--outbound" d="M268 180H492" />

      <rect class="network-gate__portal" x="198" y="57" width="124" height="246" rx="62" />
      <rect class="network-gate__portal-inner" x="214" y="73" width="92" height="214" rx="46" />
      <ellipse class="network-gate__aura" cx="260" cy="180" rx="46" ry="84" fill="url(#gate-core-aura)" />
      <rect class="network-gate__barrier-halo" x="255" y="105" width="10" height="150" rx="5" />
      <path class="network-gate__barrier" d="M260 109V251" />
      <path class="network-gate__barrier-cap" d="M251 157H269M251 203H269" />
      <circle class="network-gate__pulse" cx="260" cy="180" r="31" />
      <circle class="network-gate__node network-gate__node--incoming" cx="226" cy="180" r="4" />
      <circle class="network-gate__node network-gate__node--outbound" cx="294" cy="180" r="4" />
      <circle class="network-gate__node network-gate__node--edge" cx="28" cy="180" r="4" />
      <circle class="network-gate__node network-gate__node--edge" cx="492" cy="180" r="4" />

      <text class="network-gate__svg-label" x="34" y="252">REQUEST / IN</text>
      <text class="network-gate__svg-label network-gate__svg-label--right" x="486" y="252">PATH / STOPPED</text>
    </svg>
  </div>

  <div class="network-gate__footer">
    <div class="network-gate__state">
      <span class="network-gate__state-mark" aria-hidden="true"><i></i></span>
      <span class="network-gate__state-copy">
        <small>STATUS AKSES</small>
        <strong>Tidak diteruskan</strong>
      </span>
    </div>
    <span class="network-gate__mode"><i aria-hidden="true"></i> MODE SIMULASI</span>
  </div>
</aside>
