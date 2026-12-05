<aside class="network-gate" aria-label="Ilustrasi gerbang jaringan. Status akses: tidak diteruskan. Mode simulasi.">
  <div class="network-gate__header">
    <span class="network-gate__eyebrow"><i aria-hidden="true"></i> NETWORK / ACCESS GATE</span>
    <span class="network-gate__code">TRUST+ / 01</span>
  </div>

  <div class="network-gate__stage" aria-hidden="true">
    <svg viewBox="0 0 520 360" role="presentation" focusable="false">
      <defs>
        <linearGradient id="gate-opening" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--paper-bright)" />
          <stop offset="1" stop-color="var(--paper)" />
        </linearGradient>
        <linearGradient id="gate-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--paper-bright)" />
          <stop offset="1" stop-color="var(--line)" />
        </linearGradient>
        <linearGradient id="gate-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--paper-bright)" stop-opacity=".18" />
          <stop offset="1" stop-color="var(--paper-bright)" stop-opacity=".02" />
        </linearGradient>
        <pattern id="gate-stripes" width="20" height="12" patternUnits="userSpaceOnUse">
          <rect width="20" height="12" fill="var(--paper-bright)" />
          <path d="M-4 12 4 0h8l-8 12Zm16 0 8-12h8l-8 12Z" fill="var(--signal)" />
        </pattern>
      </defs>

      <path class="network-gate__grid" d="M28 76H492M28 126H492M28 176H492M28 226H492M80 42V286M170 42V286M260 42V286M350 42V286M440 42V286" />
      <path class="network-gate__floor" d="M180 252H340L492 337H28Z" />
      <path class="network-gate__floor-line" d="M180 252 28 337M220 252 145 337M260 252V337M300 252 375 337M340 252 492 337M118 287H402M70 314H450" />

      <path class="network-gate__route network-gate__route--incoming" d="M28 214H158L184 198" />
      <path class="network-gate__route network-gate__route--outbound" d="M350 198 374 214H492" />
      <circle class="network-gate__route-node" cx="28" cy="214" r="4" />
      <circle class="network-gate__packet" cx="128" cy="214" r="4" />
      <circle class="network-gate__route-node network-gate__route-node--out" cx="492" cy="214" r="4" />

      <path class="network-gate__shadow" d="m135 270 36-20h178l36 20-36 17H171Z" />
      <rect class="network-gate__opening" x="177" y="76" width="166" height="178" />
      <path class="network-gate__opening-detail" d="M193 92H327V238H193ZM260 92V238" />

      <path class="network-gate__frame" d="M145 50H375V80H355V260H327V80H193V260H165V80H145Z" />
      <path class="network-gate__frame-edge" d="M155 59H365M173 82V248M347 82V248M180 251H340" />
      <path class="network-gate__frame-joint" d="M153 69h14m186 0h14M173 75v14m174-14v14M173 236v14m174-14v14" />

      <rect class="network-gate__sign" x="198" y="55" width="124" height="19" rx="2" />
      <circle class="network-gate__sign-light" cx="208" cy="64.5" r="2.4" />
      <text class="network-gate__sign-label" x="217" y="67.5">ACCESS CONTROL</text>

      <rect class="network-gate__housing-shadow" x="177" y="179" width="39" height="47" rx="3" />
      <rect class="network-gate__housing" x="180" y="176" width="34" height="43" rx="2" />
      <path class="network-gate__housing-detail" d="M187 185h20v25h-20zM191 191h12M191 197h8" />
      <circle class="network-gate__housing-light" cx="197" cy="181" r="2.5" />

      <rect class="network-gate__arm-shadow" x="208" y="195" width="136" height="15" rx="4" />
      <rect class="network-gate__barrier-arm" x="210" y="192" width="132" height="12" rx="3" />
      <path class="network-gate__arm-highlight" d="M218 194H333" />
      <rect class="network-gate__arm-cap" x="337" y="192" width="9" height="12" rx="2" />

      <path class="network-gate__svg-label" d="M30 245H69" />
      <text class="network-gate__svg-label" x="30" y="260">REQUEST / IN</text>
      <path class="network-gate__svg-label network-gate__svg-label--right" d="M451 245H490" />
      <text class="network-gate__svg-label network-gate__svg-label--right" x="490" y="260">GATE / CLOSED</text>
      <text class="network-gate__floor-label" x="260" y="320">ACCESS LANE 01</text>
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
