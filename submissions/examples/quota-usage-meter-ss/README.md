# SaaS Workspace Quota Meter with Pulsing Threshold Alerts

A reusable SaaS quota usage meter component featuring dynamic 3-tier threshold color shifts (Safe, Warning, Critical), glowing alert pulse keyframe animations, accessibility support, and compact sidebar widget variants.

## Features

- 📊 **3-Tier Usage Thresholds**:
  - **Safe (< 75%)**: Cyan/Indigo gradient (`linear-gradient(90deg, #38bdf8, #6366f1)`) with "Optimal" status.
  - **Warning (75% - 90%)**: Amber/Orange gradient (`linear-gradient(90deg, #f59e0b, #ea580c)`) with "Warning Level" badge.
  - **Critical (> 90%)**: Rose/Red gradient (`linear-gradient(90deg, #f43f5e, #e11d48)`) with glowing border pulse animations (`@keyframes quotaPulseBorder`) and warning banner.
- ⚡ **Smooth Fill & Shimmer Animations**: CSS width transitions combined with an animated linear shimmer sweep across the bar track.
- 📐 **Dual Layout Variants**: Full-width dashboard card layout and compact sidebar widget variant.
- ♿ **Accessibility Ready**: `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-valuetext` updates.

## File Structure

```text
submissions/examples/quota-usage-meter-ss/
├── demo.html    # Interactive demo showcasing the component
├── index.html   # Main entry demo page
├── style.css    # Responsive CSS styling & keyframe animations
├── script.js    # Real-time slider controls & threshold state handler
└── README.md    # Documentation and customization guide
```

## Quick Start

### 1. HTML Markup

```html
<div class="quota-card quota-state-warning" id="quota-card">
  <div class="quota-meter-info">
    <span>8.4 GB of 10 GB used</span>
    <span>84%</span>
  </div>

  <div class="quota-track" role="progressbar" aria-valuenow="84" aria-valuemin="0" aria-valuemax="100">
    <div class="quota-bar-fill" style="--progress: 84%;">
      <div class="quota-bar-shimmer"></div>
    </div>
  </div>
</div>
```

### 2. Include CSS & JavaScript

```html
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
```

## CSS Customization Tokens

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `--safe-gradient` | `#38bdf8` to `#6366f1` | Progress bar gradient for usage < 75% |
| `--warning-gradient` | `#f59e0b` to `#ea580c` | Progress bar gradient for usage 75% - 90% |
| `--critical-gradient` | `#f43f5e` to `#e11d48` | Progress bar gradient for usage > 90% |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Progress fill width animation curve |

## Threshold Logic

Threshold rules are controlled via dynamic CSS classes applied to `.quota-card`:
- `.quota-state-safe`: Usage under 75%
- `.quota-state-warning`: Usage between 75% and 89%
- `.quota-state-critical`: Usage 90% and above (triggers pulsing glow animations and warning banner)
