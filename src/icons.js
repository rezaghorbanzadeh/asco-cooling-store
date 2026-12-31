/**
 * Realistic multi-layered technical vector renders with metallic gradients & shadows.
 */
export function getRealisticPartSvg(type, sizeClass = 'w-28 h-24') {
  const uid = Math.random().toString(36).slice(2, 7);

  const map = {
    brake: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="bk-steel-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f1f5f9"/>
            <stop offset="45%" stop-color="#94a3b8"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <linearGradient id="bk-pad-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <linearGradient id="bk-blue-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e5bb8"/>
            <stop offset="100%" stop-color="#0a3d91"/>
          </linearGradient>
          <filter id="bk-sh-${uid}" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.25"/>
          </filter>
        </defs>
        <g filter="url(#bk-sh-${uid})">
          <!-- Back plate -->
          <path d="M18 62C18 42 36 28 62 28C86 28 102 42 102 62L92 70C80 62 40 62 28 70L18 62Z" fill="url(#bk-blue-${uid})" stroke="#062761" stroke-width="1.5"/>
          <!-- Friction material -->
          <path d="M24 58C26 42 40 32 62 32C82 32 95 42 96 58L88 64C76 57 44 57 32 64L24 58Z" fill="url(#bk-pad-${uid})"/>
          <!-- Wear groove -->
          <line x1="60" y1="32" x2="60" y2="59" stroke="#475569" stroke-width="2.2"/>
          <!-- Ears / clips -->
          <rect x="12" y="54" width="10" height="8" rx="2" fill="url(#bk-steel-${uid})"/>
          <rect x="98" y="54" width="10" height="8" rx="2" fill="url(#bk-steel-${uid})"/>
          <!-- Wear sensor wire -->
          <path d="M78 34C82 22 92 20 98 20" stroke="#008f5a" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="99" cy="20" r="3" fill="#10b981"/>
        </g>
        <!-- ARCO tag -->
        <rect x="38" y="42" width="16" height="6" rx="1.5" fill="#008f5a"/>
        <rect x="66" y="42" width="16" height="6" rx="1.5" fill="#1e5bb8"/>
      </svg>`,

    disc: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <radialGradient id="dc-metal-${uid}" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="55%" stop-color="#cbd5e1"/>
            <stop offset="85%" stop-color="#64748b"/>
            <stop offset="100%" stop-color="#334155"/>
          </radialGradient>
          <radialGradient id="dc-hat-${uid}" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </radialGradient>
          <filter id="dc-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="3.5" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#dc-sh-${uid})">
          <circle cx="56" cy="48" r="38" fill="url(#dc-metal-${uid})" stroke="#475569" stroke-width="1.5"/>
          <circle cx="56" cy="48" r="32" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 2"/>
          <!-- Ventilation slots & drilled holes -->
          <path d="M56 16L62 24M84 36L76 42M78 72L70 64M34 72L42 64M28 36L36 42" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
          <circle cx="56" cy="24" r="1.8" fill="#0f172a"/>
          <circle cx="76" cy="34" r="1.8" fill="#0f172a"/>
          <circle cx="76" cy="62" r="1.8" fill="#0f172a"/>
          <circle cx="56" cy="72" r="1.8" fill="#0f172a"/>
          <circle cx="36" cy="62" r="1.8" fill="#0f172a"/>
          <circle cx="36" cy="34" r="1.8" fill="#0f172a"/>
          <!-- Center hub hat -->
          <circle cx="56" cy="48" r="16" fill="url(#dc-hat-${uid})" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="56" cy="48" r="7" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/>
          <!-- 4 lug holes -->
          <circle cx="56" cy="37" r="2.2" fill="#94a3b8"/>
          <circle cx="67" cy="48" r="2.2" fill="#94a3b8"/>
          <circle cx="56" cy="59" r="2.2" fill="#94a3b8"/>
          <circle cx="45" cy="48" r="2.2" fill="#94a3b8"/>
          <!-- Corporate green caliper accent -->
          <path d="M84 22C94 31 98 44 96 58L82 54C84 44 82 35 74 28L84 22Z" fill="#008f5a" stroke="#006b43" stroke-width="1.5"/>
          <rect x="85" y="34" width="6" height="12" rx="1.5" fill="#0a3d91"/>
        </g>
      </svg>`,

    piston: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="ps-cyl-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#475569"/>
            <stop offset="28%" stop-color="#f8fafc"/>
            <stop offset="65%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <linearGradient id="ps-rod-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#92400e"/>
            <stop offset="45%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#78350f"/>
          </linearGradient>
          <filter id="ps-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#ps-sh-${uid})">
          <!-- Connecting rod -->
          <path d="M53 46L67 46L64 78L56 78L53 46Z" fill="url(#ps-rod-${uid})" stroke="#451a03" stroke-width="1"/>
          <circle cx="60" cy="79" r="9.5" fill="url(#ps-cyl-${uid})" stroke="#334155" stroke-width="1.5"/>
          <circle cx="60" cy="79" r="5" fill="#0f172a"/>
          <!-- Piston crown -->
          <rect x="34" y="14" width="52" height="34" rx="4" fill="url(#ps-cyl-${uid})" stroke="#334155" stroke-width="1.5"/>
          <!-- Compression rings -->
          <line x1="34" y1="22" x2="86" y2="22" stroke="#008f5a" stroke-width="2.5"/>
          <line x1="34" y1="27" x2="86" y2="27" stroke="#0a3d91" stroke-width="2.5"/>
          <line x1="34" y1="32" x2="86" y2="32" stroke="#334155" stroke-width="2"/>
          <!-- Wrist pin -->
          <circle cx="60" cy="40" r="6" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
          <circle cx="60" cy="40" r="2.5" fill="#64748b"/>
        </g>
      </svg>`,

    coil: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="cl-body-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#020617"/>
          </linearGradient>
          <linearGradient id="cl-blue-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0a3d91"/>
            <stop offset="100%" stop-color="#1e5bb8"/>
          </linearGradient>
          <filter id="cl-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#cl-sh-${uid})">
          <!-- Top mounting pack -->
          <rect x="20" y="16" width="80" height="24" rx="5" fill="url(#cl-body-${uid})" stroke="#334155" stroke-width="1.5"/>
          <rect x="28" y="21" width="64" height="6" rx="2" fill="url(#cl-blue-${uid})"/>
          <!-- Connector socket -->
          <rect x="12" y="22" width="12" height="12" rx="2" fill="#008f5a"/>
          <!-- 4 ignition boots -->
          <rect x="28" y="40" width="11" height="32" rx="3" fill="url(#cl-body-${uid})"/>
          <rect x="46" y="40" width="11" height="36" rx="3" fill="url(#cl-body-${uid})"/>
          <rect x="64" y="40" width="11" height="36" rx="3" fill="url(#cl-body-${uid})"/>
          <rect x="82" y="40" width="11" height="32" rx="3" fill="url(#cl-body-${uid})"/>
          <!-- Ceramic tips -->
          <rect x="30" y="72" width="7" height="9" rx="1.5" fill="#e2e8f0"/>
          <rect x="48" y="76" width="7" height="9" rx="1.5" fill="#e2e8f0"/>
          <rect x="66" y="76" width="7" height="9" rx="1.5" fill="#e2e8f0"/>
          <rect x="84" y="72" width="7" height="9" rx="1.5" fill="#e2e8f0"/>
        </g>
      </svg>`,

    pulley: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="pl-steel-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="50%" stop-color="#94a3b8"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <filter id="pl-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#pl-sh-${uid})">
          <!-- Timing belt loop -->
          <path d="M26 30L86 16C98 14 106 24 102 36L82 72C76 82 60 86 46 80L22 66C14 58 14 38 26 30Z" fill="none" stroke="#0f172a" stroke-width="6.5" stroke-linejoin="round"/>
          <!-- Main crank gear -->
          <circle cx="48" cy="54" r="24" fill="url(#pl-steel-${uid})" stroke="#334155" stroke-width="1.5"/>
          <circle cx="48" cy="54" r="18" fill="none" stroke="#0a3d91" stroke-width="3" stroke-dasharray="6 4"/>
          <circle cx="48" cy="54" r="8" fill="#008f5a" stroke="#fff" stroke-width="1.5"/>
          <!-- Cam sprocket -->
          <circle cx="86" cy="30" r="14" fill="url(#pl-steel-${uid})" stroke="#0a3d91" stroke-width="2"/>
          <circle cx="86" cy="30" r="5" fill="#0a3d91"/>
        </g>
      </svg>`,

    head: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="hd-alu-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="50%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#64748b"/>
          </linearGradient>
          <linearGradient id="hd-blue-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#062761"/>
            <stop offset="50%" stop-color="#0a3d91"/>
            <stop offset="100%" stop-color="#1e5bb8"/>
          </linearGradient>
          <filter id="hd-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#hd-sh-${uid})">
          <!-- Cylinder head casting -->
          <rect x="14" y="40" width="92" height="32" rx="4" fill="url(#hd-alu-${uid})" stroke="#475569" stroke-width="1.5"/>
          <!-- 4 intake ports -->
          <circle cx="30" cy="56" r="6" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="50" cy="56" r="6" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="70" cy="56" r="6" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <circle cx="90" cy="56" r="6" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
          <!-- Valve cover -->
          <rect x="20" y="22" width="80" height="20" rx="4" fill="url(#hd-blue-${uid})" stroke="#062761" stroke-width="1.5"/>
          <rect x="28" y="28" width="46" height="5" rx="2" fill="#008f5a"/>
          <!-- Oil filler cap -->
          <rect x="82" y="16" width="14" height="8" rx="2" fill="#0f172a" stroke="#94a3b8" stroke-width="1"/>
        </g>
      </svg>`,

    filter: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="fl-blue-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#062761"/>
            <stop offset="35%" stop-color="#1e5bb8"/>
            <stop offset="70%" stop-color="#0a3d91"/>
            <stop offset="100%" stop-color="#04193d"/>
          </linearGradient>
          <linearGradient id="fl-green-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#006b43"/>
            <stop offset="40%" stop-color="#10b981"/>
            <stop offset="100%" stop-color="#005233"/>
          </linearGradient>
          <filter id="fl-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#fl-sh-${uid})">
          <!-- Main cylinder -->
          <rect x="34" y="22" width="52" height="58" rx="8" fill="url(#fl-blue-${uid})"/>
          <!-- Top green band -->
          <rect x="34" y="34" width="52" height="16" fill="url(#fl-green-${uid})"/>
          <!-- Top sealing plate & rubber gasket -->
          <ellipse cx="60" cy="22" rx="26" ry="7" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>
          <ellipse cx="60" cy="21" rx="19" ry="4.5" fill="#0f172a"/>
          <ellipse cx="60" cy="21" rx="6" ry="2.2" fill="#94a3b8"/>
          <!-- Label lines -->
          <rect x="44" y="58" width="32" height="3.5" rx="1.5" fill="#ffffff" fill-opacity="0.85"/>
          <rect x="48" y="65" width="24" height="2.5" rx="1" fill="#10b981"/>
        </g>
      </svg>`,

    suspension: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <defs>
          <linearGradient id="sp-body-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="45%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#020617"/>
          </linearGradient>
          <linearGradient id="sp-chrome-${uid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#94a3b8"/>
            <stop offset="45%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#64748b"/>
          </linearGradient>
          <filter id="sp-sh-${uid}" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
          </filter>
        </defs>
        <g filter="url(#sp-sh-${uid})">
          <!-- Lower strut tube -->
          <rect x="52" y="42" width="16" height="40" rx="3" fill="url(#sp-body-${uid})"/>
          <!-- Chrome shaft -->
          <rect x="56" y="14" width="8" height="30" rx="1" fill="url(#sp-chrome-${uid})"/>
          <!-- Heavy coil spring -->
          <path d="M40 20L80 28M40 32L80 40M40 44L80 52M40 56L80 64" stroke="#008f5a" stroke-width="5.5" stroke-linecap="round"/>
          <!-- Top & bottom mounts -->
          <rect x="38" y="10" width="44" height="6" rx="3" fill="#0a3d91"/>
          <circle cx="60" cy="83" r="6" fill="#0a3d91" stroke="#cbd5e1" stroke-width="2"/>
        </g>
      </svg>`,

    radiator: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <rect x="18" y="16" width="84" height="64" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <rect x="16" y="12" width="88" height="10" rx="3" fill="#0f172a"/>
        <rect x="16" y="74" width="88" height="10" rx="3" fill="#0f172a"/>
        <rect x="86" y="6" width="12" height="7" rx="2" fill="#008f5a"/>
        <path d="M28 22V74M38 22V74M48 22V74M58 22V74M68 22V74M78 22V74M88 22V74" stroke="#64748b" stroke-width="1.5"/>
        <path d="M20 32H100M20 42H100M20 52H100M20 62H100" stroke="#0a3d91" stroke-width="1.2" stroke-opacity="0.45"/>
      </svg>`,

    'radiator-copper': `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <rect x="18" y="16" width="84" height="64" rx="5" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
        <rect x="16" y="12" width="88" height="10" rx="3" fill="#b45309"/>
        <rect x="16" y="74" width="88" height="10" rx="3" fill="#b45309"/>
        <path d="M28 22V74M38 22V74M48 22V74M58 22V74M68 22V74M78 22V74M88 22V74" stroke="#d97706" stroke-width="1.6"/>
        <path d="M20 34H100M20 48H100M20 62H100" stroke="#78350f" stroke-width="1.2" stroke-opacity="0.5"/>
      </svg>`,

    condenser: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <rect x="16" y="20" width="76" height="56" rx="4" fill="#dbeafe" stroke="#0a3d91" stroke-width="2"/>
        <rect x="94" y="22" width="10" height="52" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <path d="M20 30H88M20 40H88M20 50H88M20 60H88M20 70H88" stroke="#1e5bb8" stroke-width="1.4"/>
      </svg>`,

    evaporator: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <rect x="24" y="22" width="72" height="52" rx="5" fill="#ecfdf5" stroke="#008f5a" stroke-width="2"/>
        <path d="M34 22V74M46 22V74M58 22V74M70 22V74M82 22V74" stroke="#10b981" stroke-width="1.5"/>
        <rect x="22" y="16" width="76" height="8" rx="3" fill="#0a3d91"/>
      </svg>`,

    intercooler: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <rect x="22" y="30" width="76" height="36" rx="3" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
        <rect x="12" y="28" width="12" height="40" rx="3" fill="#94a3b8"/>
        <rect x="96" y="28" width="12" height="40" rx="3" fill="#94a3b8"/>
        <rect x="4" y="42" width="10" height="12" rx="2" fill="#0a3d91"/>
        <rect x="106" y="42" width="10" height="12" rx="2" fill="#0a3d91"/>
        <path d="M24 38H96M24 48H96M24 58H96" stroke="#475569" stroke-width="1.6"/>
      </svg>`,

    heater: `
      <svg viewBox="0 0 120 96" class="${sizeClass}" fill="none">
        <rect x="28" y="24" width="64" height="48" rx="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
        <rect x="26" y="18" width="68" height="8" rx="2" fill="#0f172a"/>
        <path d="M84 18V10H102" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
        <path d="M72 18V12H90" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>
        <path d="M36 26V70M48 26V70M60 26V70M72 26V70M84 26V70" stroke="#64748b" stroke-width="1.4"/>
      </svg>`,
  };

  return map[type] || map.radiator;
}
