<aside class="signal-panel" aria-label="Ilustrasi alur permintaan akses yang dihentikan">
  <div class="signal-panel__top">
    <span>ACCESS <i>/</i> CONTROL</span>
    <span class="panel-coordinate">DEMO / 403</span>
  </div>

  <div class="signal-stage" aria-hidden="true">
    <div class="route-header">
      <span>PERJALANAN PERMINTAAN</span>
      <span class="route-code">01—03</span>
    </div>

    <div class="route-diagram">
      <div class="route-step">
        <span class="route-step__icon">
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="5" y="7" width="38" height="34" rx="2" stroke="currentColor" />
            <path d="M5 16h38M12 11.5h.01M18 11.5h.01M15 25h18M15 31h12" stroke="currentColor" stroke-linecap="round" />
          </svg>
        </span>
        <span class="route-step__meta">01 / ALAMAT</span>
        <span class="route-step__label">Permintaan</span>
      </div>
      <span class="route-connector"></span>
      <div class="route-step">
        <span class="route-step__icon">
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M24 5 39 11v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11l15-6Z" stroke="currentColor" stroke-linejoin="round" />
            <path d="m17 24 5 5 10-11" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <span class="route-step__meta">02 / FILTER</span>
        <span class="route-step__label">Penyaringan</span>
      </div>
      <span class="route-connector route-connector--halt"></span>
      <div class="route-step route-step--blocked">
        <span class="route-step__icon">
          <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M11 13h26M11 24h26M11 35h26M15 9v30M33 9v30" stroke="currentColor" stroke-linecap="round" />
          </svg>
        </span>
        <span class="route-step__meta">03 / HASIL</span>
        <span class="route-step__label">Terhenti</span>
      </div>
    </div>

    <div class="route-message">
      <span>STATUS PERMINTAAN</span>
      <strong>Akses tidak diteruskan</strong>
    </div>
    <div class="route-watermark">403</div>
  </div>

  <div class="signal-panel__bottom">
    <div class="panel-status">
      <span class="panel-status__icon"><span></span></span>
      <span>
        <small>STATUS SIMULASI</small>
        <strong>Akses dibatasi</strong>
      </span>
    </div>
    <span class="panel-version">REQUEST<br />STOPPED</span>
  </div>
</aside>
