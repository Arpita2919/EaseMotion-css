/**
 * EaseMotion CSS: SaaS Workspace Quota Meter with Pulsing Threshold Alerts
 * JavaScript helper for real-time percentage controls & threshold state updates
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const fullCard = document.getElementById('quota-full-card');
  const compactCard = document.getElementById('quota-compact-card');

  const usageRange = document.getElementById('usage-range');
  const usageValText = document.getElementById('usage-val-text');

  // Full Card Elements
  const quotaProgressBar = document.getElementById('quota-progressbar');
  const quotaBarFill = document.getElementById('quota-bar-fill');
  const quotaUsedText = document.getElementById('quota-used-text');
  const quotaPercentage = document.getElementById('quota-percentage');
  const quotaStatusBadge = document.getElementById('quota-status-badge');
  const quotaStatusLabel = document.getElementById('quota-status-label');

  // Compact Card Elements
  const compactProgressBar = document.getElementById('compact-progressbar');
  const compactBarFill = document.getElementById('compact-bar-fill');
  const compactStatusBadge = document.getElementById('compact-status-badge');
  const compactSubtext = document.getElementById('compact-subtext');

  // Modal Elements
  const upgradeModal = document.getElementById('upgrade-modal');
  const btnUpgrade = document.getElementById('btn-upgrade');
  const btnModalClose = document.getElementById('modal-close');
  const btnModalCancel = document.getElementById('modal-cancel');
  const btnModalConfirm = document.getElementById('modal-confirm');

  // Presets & Variant buttons
  const presetButtons = document.querySelectorAll('.btn-preset');
  const btnVarFull = document.getElementById('btn-var-full');
  const btnVarCompact = document.getElementById('btn-var-compact');

  /**
   * Updates progress fill width, threshold states & ARIA attributes
   */
  function updateQuota(val) {
    const percentage = Math.min(Math.max(parseInt(val, 10) || 0, 0), 100);

    // Update Slider text display
    if (usageValText) usageValText.textContent = `${percentage}%`;
    if (usageRange && usageRange.value !== String(percentage)) {
      usageRange.value = percentage;
    }

    // Calculated usage value (out of 10 GB limit)
    const usedGb = ((percentage / 100) * 10).toFixed(1);
    const usedRequestsK = Math.round((percentage / 100) * 1000);

    // Update Full Card Elements
    if (quotaBarFill) quotaBarFill.style.setProperty('--progress', `${percentage}%`);
    if (quotaPercentage) quotaPercentage.textContent = `${percentage}%`;
    if (quotaUsedText) quotaUsedText.textContent = `${usedGb} GB of 10 GB used`;
    if (quotaProgressBar) {
      quotaProgressBar.setAttribute('aria-valuenow', percentage);
      quotaProgressBar.setAttribute('aria-valuetext', `${usedGb} GB of 10 GB storage used (${percentage}%)`);
    }

    // Update Compact Card Elements
    if (compactBarFill) compactBarFill.style.setProperty('--progress', `${percentage}%`);
    if (compactSubtext) compactSubtext.textContent = `${usedRequestsK}K / 1M Requests`;
    if (compactProgressBar) compactProgressBar.setAttribute('aria-valuenow', percentage);

    // Determine Threshold State: Safe (<75%), Warning (75-90%), Critical (>90%)
    let stateClass = 'quota-state-safe';
    let badgeClass = 'quota-badge--safe';
    let labelText = 'Optimal Level';

    if (percentage >= 90) {
      stateClass = 'quota-state-critical';
      badgeClass = 'quota-badge--critical';
      labelText = 'Critical Alert';
    } else if (percentage >= 75) {
      stateClass = 'quota-state-warning';
      badgeClass = 'quota-badge--warning';
      labelText = 'Warning Level';
    }

    // Apply classes to Full Card
    if (fullCard) {
      fullCard.className = `quota-card quota-card--full ${stateClass}`;
    }

    if (quotaStatusBadge) {
      quotaStatusBadge.className = `quota-badge ${badgeClass}`;
    }

    if (quotaStatusLabel) {
      quotaStatusLabel.textContent = labelText;
    }

    // Apply classes to Compact Card
    if (compactCard) {
      compactCard.className = `quota-card quota-card--compact ${stateClass}${compactCard.classList.contains('hidden') ? ' hidden' : ''}`;
    }

    if (compactStatusBadge) {
      compactStatusBadge.className = `quota-badge ${badgeClass}`;
      compactStatusBadge.textContent = `${percentage}%`;
    }
  }

  // Event Listeners
  if (usageRange) {
    usageRange.addEventListener('input', (e) => {
      updateQuota(e.target.value);
    });
  }

  presetButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const presetVal = btn.getAttribute('data-preset');
      if (presetVal) updateQuota(presetVal);
    });
  });

  // Variant Switcher
  if (btnVarFull && btnVarCompact) {
    btnVarFull.addEventListener('click', () => {
      btnVarFull.classList.add('active');
      btnVarCompact.classList.remove('active');
      fullCard.classList.remove('hidden');
      compactCard.classList.add('hidden');
    });

    btnVarCompact.addEventListener('click', () => {
      btnVarCompact.classList.add('active');
      btnVarFull.classList.remove('active');
      compactCard.classList.remove('hidden');
      fullCard.classList.add('hidden');
    });
  }

  // Modal Dialog Listeners
  function openModal() {
    if (upgradeModal) upgradeModal.classList.add('active');
  }

  function closeModal() {
    if (upgradeModal) upgradeModal.classList.remove('active');
  }

  if (btnUpgrade) btnUpgrade.addEventListener('click', openModal);
  if (btnModalClose) btnModalClose.addEventListener('click', closeModal);
  if (btnModalCancel) btnModalCancel.addEventListener('click', closeModal);
  if (btnModalConfirm) {
    btnModalConfirm.addEventListener('click', () => {
      alert('Upgrade initiated! Redirecting to billing...');
      closeModal();
    });
  }

  // Initial Load Trigger
  updateQuota(84);
});
