// ============================================================
// 🎄 CHRISTMAS + WINTER LIGHT THEME TOGGLE
// (Palitan ng false sa January para bumalik sa original theme)
// ============================================================
const ENABLE_CHRISTMAS_THEME = true;

function applyChristmasTheme() {
  if (!ENABLE_CHRISTMAS_THEME) return;
  if (document.getElementById('xmas-theme-styles')) return;

  // 1. Inject Festive Christmas Overrides & Animations
  const style = document.createElement('style');
  style.id = 'xmas-theme-styles';
  style.textContent = `
    body {
      background: linear-gradient(135deg, #0f3d2e 0%, #14532d 50%, #7f1d1d 100%) !important;
      overflow-x: hidden;
    }

    .container {
      border-top: 6px solid #dc2626 !important;
      border-bottom: 4px solid #16a34a !important;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28) !important;
      position: relative;
      z-index: 10;
    }

    .container h1 {
      color: #b91c1c !important;
    }

    #search-button {
      background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%) !important;
      border: 1px solid #fbbf24 !important;
      box-shadow: 0 4px 12px rgba(220, 38, 38, 0.35) !important;
    }

    #search-button:hover {
      background: linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%) !important;
    }

    /* === TWINKLING CHRISTMAS LIGHTS & GARLAND === */
    @keyframes xmasTwinkle {
      0%, 100% { opacity: 1; transform: scale(1.1); }
      50% { opacity: 0.35; transform: scale(0.85); }
    }

    .xmas-bulb {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      animation: xmasTwinkle 1.5s infinite ease-in-out;
    }

    .xmas-banner-box {
      margin: 10px 0 16px 0;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid #fbbf24;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .xmas-greeting-bar {
      background: linear-gradient(90deg, #b91c1c, #15803d, #b91c1c);
      padding: 6px 10px;
      text-align: center;
      color: #fef08a;
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.3px;
    }

    .xmas-lights-bar {
      background: #ffffff;
      padding: 6px 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #d1fae5;
    }

    /* === OVERLAPPING SNOWFLAKES (z-index: 40 para dumaan sa ibabaw ng box) === */
    @keyframes xmasSnowfall {
      0% { transform: translateY(-10vh) translateX(0); opacity: 0; }
      15% { opacity: 0.95; }
      85% { opacity: 0.95; }
      100% { transform: translateY(105vh) translateX(20px); opacity: 0; }
    }

    .xmas-snowflake {
      position: fixed;
      top: -24px;
      color: #38bdf8;
      text-shadow: 0 1px 3px rgba(14, 116, 144, 0.35);
      user-select: none;
      pointer-events: none;
      z-index: 40;
      animation-name: xmasSnowfall;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }

    /* Panatilihing nasa ibabaw ang modals kapag binuksan */
    #modal-container,
    #email-modal-container,
    #complaint-modal-container,
    #image-viewer-modal {
      z-index: 100 !important;
    }
  `;
  document.head.appendChild(style);

  // 2. Santa Hat Badge sa SIWADI Logo
  const logoImg = document.getElementById('site-logo');
  if (logoImg && logoImg.parentElement) {
    const logoWrapper = document.createElement('div');
    logoWrapper.style.cssText = 'position: relative; display: inline-block;';
    logoImg.parentNode.insertBefore(logoWrapper, logoImg);
    logoWrapper.appendChild(logoImg);

    const hatBadge = document.createElement('span');
    hatBadge.textContent = '🎅';
    hatBadge.style.cssText = 'position: absolute; top: -6px; left: -6px; font-size: 20px; pointer-events: none; user-select: none; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.25));';
    logoWrapper.appendChild(hatBadge);
  }

  // 3. Holiday Greeting Banner + Twinkling Christmas Lights Garland sa ilalim ng subtitle
  const subtitle = document.querySelector('.subtitle');
  if (subtitle) {
    const bulbColors = ['#dc2626', '#059669', '#d97706', '#0284c7', '#dc2626', '#059669', '#d97706', '#0284c7', '#dc2626', '#059669'];
    const lightsHtml = bulbColors
      .map((color, i) => `<span class="xmas-bulb" style="background:${color}; box-shadow: 0 0 8px ${color}; animation-delay: ${(i * 0.18).toFixed(2)}s;"></span>`)
      .join('');

    const bannerWrapper = document.createElement('div');
    bannerWrapper.id = 'xmasHolidayBanner';
    bannerWrapper.className = 'xmas-banner-box';
    bannerWrapper.innerHTML = `
      <div class="xmas-greeting-bar">
        🎄 Maligayang Pasko mula sa Siniloan Water District! ✨
      </div>
      <div class="xmas-lights-bar">
        ${lightsHtml}
      </div>
    `;

    subtitle.insertAdjacentElement('afterend', bannerWrapper);
  }

  // 4. Overlapping Winter Snowflakes (Icy blue + gold sparkles)
  const snowContainer = document.createElement('div');
  snowContainer.id = 'xmasSnowContainer';
  snowContainer.setAttribute('aria-hidden', 'true');

  const flakes = ['❄', '❅', '✦', '❄'];
  for (let i = 0; i < 18; i++) {
    const flake = document.createElement('span');
    flake.className = 'xmas-snowflake';
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = `${(i * 5.7) % 97}%`;
    flake.style.fontSize = `${(i % 3) * 4 + 12}px`;
    if (i % 4 === 2) {
      flake.style.color = '#f59e0b'; // Gold sparkle accent
    }
    flake.style.animationDuration = `${6.5 + (i % 5) * 2}s`;
    flake.style.animationDelay = `${(i * 0.55).toFixed(2)}s`;
    snowContainer.appendChild(flake);
  }

  document.body.appendChild(snowContainer);
}

// Auto-run pagka-load ng DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyChristmasTheme);
} else {
  applyChristmasTheme();
}