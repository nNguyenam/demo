/* ============================================================
 * AnatomAR — DIAGRAMS: minh họa SVG cho từng bài học + icon
 * ------------------------------------------------------------
 * Tất cả hình vẽ là SVG tự dựng (không dùng ảnh bên ngoài),
 * tổ chức theo nhóm <g id="..."> để dễ đọc và chỉnh sửa.
 * Màu quy ước: đỏ = máu giàu oxy, xanh = máu nghèo oxy.
 * ============================================================ */

window.Diagrams = (function () {
  const RED = "#ff4d5e";
  const BLUE = "#4f7cff";
  const MUTED = "#9db0d0";
  const LINE = "#2a3d5f";
  const TXT = "#dfe8fa";

  /* Định nghĩa mũi tên dùng chung trong mỗi SVG (id phải duy nhất) */
  function defs(uid) {
    return `<defs>
      <marker id="arr-r-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="${RED}"/></marker>
      <marker id="arr-b-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="${BLUE}"/></marker>
      <marker id="arr-g-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="#34d399"/></marker>
    </defs>`;
  }
  function label(x, y, text, anchor, color, size) {
    return `<text x="${x}" y="${y}" text-anchor="${anchor || "start"}" fill="${color || MUTED}" font-size="${size || 11.5}" font-family="Be Vietnam Pro, sans-serif">${text}</text>`;
  }

  /* ---------- Icon nhỏ cho thẻ bài học ---------- */
  const ICONS = {
    overview: `<circle cx="12" cy="12" r="9"/><path d="M3 12h5l2-4 3 8 2-4h6"/>`,
    heart: `<path d="M12 20C6 15.5 3 12.4 3 8.8A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 2.8c0 3.6-3 6.7-9 11.2z"/>`,
    spark: `<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>`,
    artery: `<path d="M4 20C8 14 8 10 12 8s6-4 8-6"/><path d="M4 20c5-1 8-1 11-4s4-6 5-10" opacity=".5"/>`,
    vein: `<path d="M20 4C14 8 12 10 10 14s-4 5-6 6"/><path d="M9 13l3 1-1 3"/>`,
    capillary: `<path d="M3 6h7M3 12h7M3 18h7M14 6h7M14 12h7M14 18h7M10 6c2 0 2 6 4 6M10 12c2 0 2 6 4 6M10 18c2 0 2-6 4-6"/>`,
    blood: `<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><circle cx="10" cy="14" r="1.4"/>`,
    lungs: `<path d="M12 3v8M9 8c-3 1-5 4-5 8v3h5c1 0 2-1 2-2V9M15 8c3 1 5 4 5 8v3h-5c-1 0-2-1-2-2V9"/>`,
    body: `<circle cx="12" cy="4.5" r="2.5"/><path d="M12 7v8m0-6-5 3m5-3 5 3m-5 3-3 7m3-7 3 7"/>`,
  };
  function icon(name, color) {
    const body = ICONS[name] || ICONS.overview;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="${color || "currentColor"}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  /* ---------- Sơ đồ hai vòng tuần hoàn (tổng quan) ---------- */
  function overview(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Sơ đồ hai vòng tuần hoàn: vòng phổi phía trên, vòng hệ thống phía dưới, tim ở giữa">
      ${defs(uid)}
      <g id="so-do-phoi">
        <rect x="150" y="18" width="160" height="58" rx="14" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.4"/>
        ${label(230, 42, "PHỔI", "middle", "#7dd3fc", 14)}
        ${label(230, 60, "nhận O₂ · thải CO₂", "middle", MUTED, 10.5)}
        <path d="M190 150 C150 130 150 100 185 78" fill="none" stroke="${BLUE}" stroke-width="5" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        <path d="M275 78 C310 100 310 130 270 150" fill="none" stroke="${RED}" stroke-width="5" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        ${label(120, 118, "ĐM phổi", "middle", "#b9c9ff", 10.5)}
        ${label(120, 132, "(nghèo O₂)", "middle", MUTED, 9.5)}
        ${label(342, 118, "TM phổi", "middle", "#ffb3ba", 10.5)}
        ${label(342, 132, "(giàu O₂)", "middle", MUTED, 9.5)}
      </g>
      <g id="so-do-tim">
        <rect x="160" y="150" width="140" height="64" rx="14" fill="rgba(255,77,94,0.1)" stroke="${RED}" stroke-width="1.6"/>
        <line x1="230" y1="150" x2="230" y2="214" stroke="${LINE}" stroke-width="1.4"/>
        ${label(195, 176, "TIM P", "middle", "#b9c9ff", 12)}
        ${label(265, 176, "TIM T", "middle", "#ffb3ba", 12)}
        ${label(195, 196, "nghèo O₂", "middle", MUTED, 9)}
        ${label(265, 196, "giàu O₂", "middle", MUTED, 9)}
      </g>
      <g id="so-do-co-the">
        <rect x="130" y="262" width="200" height="52" rx="14" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="1.4"/>
        ${label(230, 284, "CƠ QUAN TOÀN CƠ THỂ", "middle", "#a7f3d0", 12.5)}
        ${label(230, 300, "não · cơ · tạng · chi", "middle", MUTED, 10)}
        <path d="M270 214 C320 232 330 248 300 262" fill="none" stroke="${RED}" stroke-width="5" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        <path d="M160 262 C130 248 140 232 190 214" fill="none" stroke="${BLUE}" stroke-width="5" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        ${label(352, 240, "ĐM chủ", "middle", "#ffb3ba", 10.5)}
        ${label(105, 240, "TM chủ", "middle", "#b9c9ff", 10.5)}
      </g>
      ${label(230, 240, "vòng phổi ↑ · vòng hệ thống ↓", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  /* ---------- Bốn buồng tim ---------- */
  function heart(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Sơ đồ bốn buồng tim: nhĩ phải, thất phải bên xanh; nhĩ trái, thất trái bên đỏ">
      ${defs(uid)}
      <g id="hinh-tim">
        <path d="M140 90 C120 60 170 40 210 60 L230 74 L250 60 C290 40 340 60 320 90 C350 120 340 200 300 250 C270 285 240 300 230 300 C220 300 190 285 160 250 C120 200 110 120 140 90 Z"
          fill="rgba(255,255,255,0.02)" stroke="${LINE}" stroke-width="2"/>
        <!-- Nửa phải (người xem bên trái) — máu nghèo oxy -->
        <path d="M148 96 C136 74 176 58 208 74 L226 88 L226 150 L150 150 C138 130 138 110 148 96Z" fill="rgba(79,124,255,0.2)" stroke="${BLUE}" stroke-width="1.5"/>
        <path d="M150 162 L226 162 L226 288 C205 278 180 258 164 234 C150 212 146 185 150 162Z" fill="rgba(79,124,255,0.3)" stroke="${BLUE}" stroke-width="1.5"/>
        <!-- Nửa trái — máu giàu oxy -->
        <path d="M312 96 C324 74 284 58 252 74 L234 88 L234 150 L310 150 C322 130 322 110 312 96Z" fill="rgba(255,77,94,0.18)" stroke="${RED}" stroke-width="1.5"/>
        <path d="M310 162 L234 162 L234 288 C255 278 280 258 296 234 C310 212 314 185 310 162Z" fill="rgba(255,77,94,0.3)" stroke="${RED}" stroke-width="2.4"/>
        <line x1="230" y1="80" x2="230" y2="295" stroke="${TXT}" stroke-width="2" stroke-dasharray="4 4" opacity="0.5"/>
      </g>
      <g id="nhan-buong-tim">
        ${label(188, 116, "Nhĩ phải", "middle", "#b9c9ff", 12)}
        ${label(188, 216, "Thất phải", "middle", "#b9c9ff", 12)}
        ${label(272, 116, "Nhĩ trái", "middle", "#ffb3ba", 12)}
        ${label(272, 216, "Thất trái", "middle", "#ffb3ba", 12)}
        ${label(272, 234, "(thành dày nhất)", "middle", MUTED, 9.5)}
        ${label(188, 158, "van ba lá ▸", "middle", "#fde68a", 9.5)}
        ${label(272, 158, "◂ van hai lá", "middle", "#fde68a", 9.5)}
      </g>
      <g id="mach-lon">
        <path d="M170 92 C160 60 150 44 128 34" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>
        ${label(96, 26, "TM chủ trên", "middle", "#b9c9ff", 10.5)}
        <path d="M205 70 C205 46 216 34 238 30" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round" marker-end="url(#arr-b-${uid})"/>
        ${label(258, 24, "ĐM phổi → phổi", "start", "#b9c9ff", 10.5)}
        <path d="M262 68 C266 44 288 30 318 28" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round" marker-end="url(#arr-r-${uid})"/>
        ${label(324, 24, "ĐM chủ → cơ thể", "start", "#ffb3ba", 10.5)}
        <path d="M330 96 C346 84 356 72 360 58" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
        ${label(388, 52, "TM phổi", "middle", "#ffb3ba", 10.5)}
      </g>
      ${label(230, 320, "Lưu ý: nửa phải của tim nằm bên TRÁI của hình (như nhìn người đối diện)", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  /* ---------- Hệ dẫn truyền ---------- */
  function conduction(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Hệ dẫn truyền tim: nút xoang nhĩ, nút nhĩ thất, bó His, sợi Purkinje và điện tâm đồ">
      ${defs(uid)}
      <g id="vien-tim">
        <path d="M120 70 C100 45 150 28 185 46 L205 58 L225 46 C260 28 310 45 290 70 C318 98 310 168 275 210 C248 240 218 252 205 252 C192 252 162 240 135 210 C100 168 92 98 120 70Z"
          fill="rgba(255,255,255,0.02)" stroke="${LINE}" stroke-width="2"/>
        <line x1="205" y1="62" x2="205" y2="248" stroke="${LINE}" stroke-width="1.6" stroke-dasharray="4 4"/>
        <line x1="112" y1="128" x2="298" y2="128" stroke="${LINE}" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.6"/>
        ${label(150, 100, "nhĩ P", "middle", MUTED, 10)}
        ${label(258, 100, "nhĩ T", "middle", MUTED, 10)}
        ${label(150, 190, "thất P", "middle", MUTED, 10)}
        ${label(258, 190, "thất T", "middle", MUTED, 10)}
      </g>
      <g id="duong-dan-truyen">
        <circle cx="140" cy="72" r="8" fill="#fbbf24" class="heart-throb"/>
        ${label(60, 56, "Nút xoang nhĩ (SA)", "middle", "#fde68a", 11)}
        ${label(60, 70, "máy tạo nhịp", "middle", MUTED, 9.5)}
        <path d="M148 78 C170 96 184 108 196 122" fill="none" stroke="#fbbf24" stroke-width="2.4" class="flow-line slow"/>
        <circle cx="198" cy="126" r="6.5" fill="#fb923c"/>
        ${label(342, 120, "Nút nhĩ thất (AV)", "start", "#fdba74", 11)}
        ${label(342, 134, "trễ ~0,1 giây", "start", MUTED, 9.5)}
        <path d="M204 130 L205 158" stroke="#fb923c" stroke-width="3.4" class="flow-line slow"/>
        ${label(342, 158, "Bó His", "start", "#fdba74", 11)}
        <path d="M205 158 C190 180 168 200 150 214 M205 158 C220 180 242 200 260 214" fill="none" stroke="#f59e0b" stroke-width="2.2" class="flow-line slow"/>
        ${label(342, 186, "Nhánh phải · trái", "start", "#fdba74", 11)}
        <path d="M150 214 l-12 8 m12 -8 l-2 14 m12 -14 l8 12 M260 214 l12 8 m-12 -8 l2 14 m-12 -14 l-8 12" stroke="#fde047" stroke-width="1.6" fill="none"/>
        ${label(342, 214, "Sợi Purkinje", "start", "#fde68a", 11)}
        ${label(342, 228, "co hai thất", "start", MUTED, 9.5)}
      </g>
      <g id="dien-tam-do">
        <rect x="30" y="268" width="400" height="52" rx="10" fill="rgba(52,211,153,0.05)" stroke="${LINE}"/>
        <path d="M40 296 h50 l8 -8 l8 8 h20 l4 4 l6 -30 l7 40 l5 -14 h26 l10 -10 l12 10 h60 l8 -8 l8 8 h20 l4 4 l6 -30 l7 40 l5 -14 h26 l10 -10 l12 10 h40"
          fill="none" stroke="#34d399" stroke-width="1.8" class="flow-line" style="stroke-dasharray:400; animation:ecg-run 4s linear infinite"/>
        ${label(102, 316, "P", "middle", "#a7f3d0", 10)}
        ${label(148, 316, "QRS", "middle", "#a7f3d0", 10)}
        ${label(196, 316, "T", "middle", "#a7f3d0", 10)}
        ${label(410, 282, "ECG", "end", MUTED, 9.5)}
      </g>
    </svg>`;
  }

  /* ---------- Thành động mạch ---------- */
  function artery(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Cắt ngang thành động mạch ba lớp và dòng máu áp lực cao">
      ${defs(uid)}
      <g id="cat-ngang-dong-mach">
        <circle cx="130" cy="150" r="95" fill="rgba(255,77,94,0.06)" stroke="#8b3a4a" stroke-width="10"/>
        <circle cx="130" cy="150" r="78" fill="rgba(255,77,94,0.12)" stroke="${RED}" stroke-width="22" opacity="0.9"/>
        <circle cx="130" cy="150" r="60" fill="rgba(225,29,72,0.15)" stroke="#fda4af" stroke-width="4"/>
        <circle cx="130" cy="150" r="52" fill="rgba(225,29,72,0.28)"/>
        <ellipse cx="112" cy="138" rx="13" ry="9" fill="${RED}" opacity="0.85"/>
        <ellipse cx="148" cy="162" rx="13" ry="9" fill="${RED}" opacity="0.7"/>
        <ellipse cx="138" cy="122" rx="10" ry="7" fill="${RED}" opacity="0.6"/>
        ${label(130, 264, "Cắt ngang động mạch", "middle", TXT, 12)}
      </g>
      <g id="chu-thich-lop">
        <line x1="205" y1="86" x2="268" y2="66" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 62, "Áo ngoài — mô liên kết", "start", MUTED, 11)}
        <line x1="196" y1="118" x2="268" y2="106" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 102, "Áo giữa — cơ trơn + đàn hồi", "start", "#ffb3ba", 11)}
        ${label(274, 117, "(dày nhất, chịu áp lực cao)", "start", MUTED, 9.5)}
        <line x1="180" y1="146" x2="268" y2="150" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 146, "Áo trong — nội mô trơn láng", "start", "#fda4af", 11)}
        <line x1="150" y1="176" x2="268" y2="192" stroke="${LINE}" stroke-width="1.4"/>
        ${label(274, 188, "Lòng mạch — máu áp lực cao", "start", TXT, 11)}
        ${label(274, 204, "hồng cầu đi tự do, không hàng một", "start", MUTED, 9.5)}
      </g>
      <g id="song-ap-luc">
        ${label(330, 244, "Mỗi nhịp tim → một sóng áp lực (mạch đập)", "middle", "#6b7fa3", 10)}
        <path d="M250 270 h24 l6 -14 l8 26 l6 -12 h24 l6 -14 l8 26 l6 -12 h24 l6 -14 l8 26 l6 -12 h20" fill="none" stroke="${RED}" stroke-width="1.8"/>
      </g>
    </svg>`;
  }

  /* ---------- Tĩnh mạch và van ---------- */
  function vein(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Tĩnh mạch có van một chiều và bơm cơ vân đẩy máu về tim">
      ${defs(uid)}
      <g id="long-tinh-mach">
        <path d="M120 20 L120 280 M240 20 L240 280" stroke="${BLUE}" stroke-width="7" fill="none" opacity="0.9"/>
        <rect x="124" y="20" width="112" height="260" fill="rgba(79,124,255,0.13)"/>
        ${label(180, 14, "← về TIM", "middle", "#b9c9ff", 12)}
        <!-- Van 1 -->
        <path d="M124 90 C150 96 162 108 176 122 M236 90 C210 96 198 108 184 122" fill="none" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
        ${label(300, 100, "Van một chiều (mở)", "start", "#93c5fd", 11)}
        ${label(300, 115, "máu đi lên dễ dàng", "start", MUTED, 9.5)}
        <!-- Van 2 đóng minh họa -->
        <path d="M124 200 C150 206 168 210 180 210 C192 210 210 206 236 200" fill="none" stroke="#93c5fd" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 4"/>
        ${label(300, 204, "Van khép khi máu", "start", "#93c5fd", 11)}
        ${label(300, 219, "có xu hướng chảy ngược", "start", MUTED, 9.5)}
        <!-- Mũi tên dòng chảy -->
        <path d="M180 262 L180 232 M180 180 L180 140 M180 80 L180 44" stroke="${BLUE}" stroke-width="4" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        <!-- Hồng cầu -->
        <ellipse cx="160" cy="248" rx="10" ry="7" fill="#818cf8" opacity="0.8"/>
        <ellipse cx="198" cy="160" rx="10" ry="7" fill="#818cf8" opacity="0.8"/>
        <ellipse cx="166" cy="60" rx="10" ry="7" fill="#818cf8" opacity="0.8"/>
      </g>
      <g id="bom-co-van">
        <rect x="52" y="130" width="48" height="80" rx="12" fill="rgba(251,191,36,0.12)" stroke="#fbbf24" stroke-width="1.4"/>
        ${label(76, 124, "cơ vân", "middle", "#fde68a", 10.5)}
        <path d="M102 155 L118 155 M102 185 L118 185" stroke="#fbbf24" stroke-width="3" marker-end="url(#arr-g-${uid})"/>
        ${label(76, 232, "cơ co ép mạch", "middle", MUTED, 9.5)}
        ${label(76, 246, "= bơm cơ vân", "middle", MUTED, 9.5)}
      </g>
      ${label(348, 268, "Thành mỏng · lòng rộng · áp lực thấp", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  /* ---------- Giường mao mạch ---------- */
  function capillary(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Mao mạch nối tiểu động mạch với tiểu tĩnh mạch, trao đổi O2 và CO2 với tế bào">
      ${defs(uid)}
      <g id="giuong-mao-mach">
        <path d="M40 150 L110 150" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>
        ${label(66, 130, "Tiểu ĐM", "middle", "#ffb3ba", 10.5)}
        <path d="M110 150 C150 150 150 90 190 90 L280 90 C320 90 320 150 350 150" fill="none" stroke="#a78bfa" stroke-width="5" class="flow-line slow"/>
        <path d="M110 150 L350 150" fill="none" stroke="#a78bfa" stroke-width="5" class="flow-line slow"/>
        <path d="M110 150 C150 150 150 210 190 210 L280 210 C320 210 320 150 350 150" fill="none" stroke="#a78bfa" stroke-width="5" class="flow-line slow"/>
        <path d="M350 150 L420 150" stroke="${BLUE}" stroke-width="14" stroke-linecap="round"/>
        ${label(394, 130, "Tiểu TM", "middle", "#b9c9ff", 10.5)}
        <!-- đổi màu dần: đỏ -> tím -> xanh -->
        <path d="M112 150 L160 150" stroke="${RED}" stroke-width="5" opacity="0.55"/>
        <path d="M300 150 L348 150" stroke="${BLUE}" stroke-width="5" opacity="0.55"/>
        <!-- hồng cầu hàng một -->
        <ellipse cx="205" cy="90" rx="8" ry="5.5" fill="${RED}"/>
        <ellipse cx="238" cy="150" rx="8" ry="5.5" fill="#c084fc"/>
        <ellipse cx="262" cy="210" rx="8" ry="5.5" fill="#818cf8"/>
      </g>
      <g id="te-bao-mo">
        <circle cx="205" cy="42" r="17" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.4"/>
        <circle cx="262" cy="258" r="17" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.4"/>
        ${label(240, 34, "tế bào mô", "start", "#a7f3d0", 10.5)}
        ${label(296, 262, "tế bào mô", "start", "#a7f3d0", 10.5)}
        <path d="M205 72 L205 60" stroke="#34d399" stroke-width="2.4" marker-end="url(#arr-g-${uid})"/>
        ${label(160, 66, "O₂ + dưỡng chất", "end", "#a7f3d0", 10)}
        <path d="M255 240 L258 226" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#arr-g-${uid})" style="filter:hue-rotate(120deg)"/>
        ${label(300, 236, "CO₂ + chất thải", "start", "#fde68a", 10)}
      </g>
      ${label(230, 288, "Thành mao mạch: chỉ 1 lớp nội mô · lòng 5–10 µm · dòng chảy chậm nhất", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  /* ---------- Thành phần máu ---------- */
  function blood(uid) {
    return `<svg viewBox="0 0 460 300" role="img" aria-label="Ống máu ly tâm: huyết tương 55 phần trăm, lớp áo trắng, hồng cầu 45 phần trăm; hình dạng các tế bào máu">
      ${defs(uid)}
      <g id="ong-ly-tam">
        <path d="M70 30 L70 220 C70 250 130 250 130 220 L130 30" fill="none" stroke="${LINE}" stroke-width="2.5"/>
        <rect x="72" y="40" width="56" height="105" fill="rgba(251,191,36,0.3)"/>
        <rect x="72" y="145" width="56" height="8" fill="rgba(234,241,255,0.5)"/>
        <path d="M72 153 L128 153 L128 220 C128 246 72 246 72 220 Z" fill="rgba(225,29,72,0.55)"/>
        <line x1="132" y1="92" x2="170" y2="92" stroke="${LINE}" stroke-width="1.3"/>
        ${label(176, 88, "Huyết tương ~55%", "start", "#fde68a", 11)}
        ${label(176, 103, "nước, protein, muối…", "start", MUTED, 9.5)}
        <line x1="132" y1="149" x2="170" y2="149" stroke="${LINE}" stroke-width="1.3"/>
        ${label(176, 145, "Lớp áo trắng <1%", "start", TXT, 11)}
        ${label(176, 160, "bạch cầu + tiểu cầu", "start", MUTED, 9.5)}
        <line x1="132" y1="200" x2="170" y2="200" stroke="${LINE}" stroke-width="1.3"/>
        ${label(176, 196, "Hồng cầu ~45%", "start", "#ffb3ba", 11)}
        ${label(176, 211, "chở oxy nhờ hemoglobin", "start", MUTED, 9.5)}
        ${label(100, 272, "Ống máu sau ly tâm", "middle", TXT, 11)}
      </g>
      <g id="hinh-te-bao">
        <ellipse cx="360" cy="70" rx="34" ry="24" fill="rgba(225,29,72,0.5)" stroke="${RED}" stroke-width="2"/>
        <ellipse cx="360" cy="70" rx="14" ry="9" fill="rgba(7,13,24,0.45)"/>
        ${label(360, 116, "Hồng cầu — đĩa lõm, không nhân", "middle", "#ffb3ba", 10.5)}
        <circle cx="330" cy="176" r="22" fill="rgba(234,241,255,0.14)" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M322 172 c4 -8 14 -8 17 0 c3 7 -4 12 -9 9 c-6 -3 -10 2 -8 -9z" fill="#94a3b8"/>
        ${label(330, 216, "Bạch cầu — có nhân", "middle", "#cbd5e1", 10.5)}
        <path d="M402 168 l10 4 -3 10 -11 1 -4 -9z" fill="#c084fc" opacity="0.9"/>
        <path d="M420 184 l7 3 -2 7 -8 1 -3 -6z" fill="#c084fc" opacity="0.7"/>
        ${label(414, 216, "Tiểu cầu — mảnh nhỏ", "middle", "#e9d5ff", 10.5)}
        ${label(370, 262, "Sinh ra tại tủy xương · hồng cầu sống ~120 ngày", "middle", "#6b7fa3", 10)}
      </g>
    </svg>`;
  }

  /* ---------- Vòng tuần hoàn phổi ---------- */
  function pulmonary(uid) {
    return `<svg viewBox="0 0 460 320" role="img" aria-label="Vòng tuần hoàn phổi: thất phải bơm máu nghèo oxy lên phổi, máu giàu oxy về nhĩ trái">
      ${defs(uid)}
      <g id="phoi-trai-hinh">
        <path d="M150 40 C110 50 90 100 90 140 L90 160 C90 172 100 178 112 176 L150 168 C160 166 166 158 166 148 L166 60 C166 46 160 38 150 40Z" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
        <path d="M310 40 C350 50 370 100 370 140 L370 160 C370 172 360 178 348 176 L310 168 C300 166 294 158 294 148 L294 60 C294 46 300 38 310 40Z" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
        <circle cx="128" cy="110" r="12" fill="none" stroke="#7dd3fc" stroke-width="1.4"/>
        <circle cx="146" cy="132" r="10" fill="none" stroke="#7dd3fc" stroke-width="1.4"/>
        <circle cx="330" cy="110" r="12" fill="none" stroke="#7dd3fc" stroke-width="1.4"/>
        <circle cx="314" cy="132" r="10" fill="none" stroke="#7dd3fc" stroke-width="1.4"/>
        ${label(230, 56, "PHỔI + PHẾ NANG", "middle", "#7dd3fc", 13)}
        ${label(230, 74, "O₂ vào máu · CO₂ ra khỏi máu", "middle", MUTED, 10)}
      </g>
      <g id="tim-vong-phoi">
        <rect x="150" y="216" width="160" height="70" rx="14" fill="rgba(255,255,255,0.03)" stroke="${LINE}" stroke-width="1.6"/>
        <line x1="230" y1="216" x2="230" y2="286" stroke="${LINE}" stroke-width="1.4"/>
        ${label(190, 244, "Thất phải", "middle", "#b9c9ff", 11.5)}
        ${label(190, 262, "bơm đi", "middle", MUTED, 9.5)}
        ${label(270, 244, "Nhĩ trái", "middle", "#ffb3ba", 11.5)}
        ${label(270, 262, "nhận về", "middle", MUTED, 9.5)}
      </g>
      <g id="dong-chay-vong-phoi">
        <path d="M180 216 C150 196 128 186 122 176" fill="none" stroke="${BLUE}" stroke-width="6" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        <path d="M126 100 C140 84 152 78 166 76" fill="none" stroke="${BLUE}" stroke-width="4" opacity="0.7"/>
        <path d="M334 100 C320 84 308 78 294 76" fill="none" stroke="${RED}" stroke-width="4" opacity="0.7"/>
        <path d="M338 176 C332 186 310 196 280 216" fill="none" stroke="${RED}" stroke-width="6" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        ${label(96, 200, "ĐM phổi", "middle", "#b9c9ff", 10.5)}
        ${label(96, 214, "nghèo O₂", "middle", MUTED, 9.5)}
        ${label(364, 200, "TM phổi ×4", "middle", "#ffb3ba", 10.5)}
        ${label(364, 214, "giàu O₂", "middle", MUTED, 9.5)}
      </g>
      ${label(230, 308, "Áp lực thấp ~25/8 mmHg — bảo vệ màng hô hấp mỏng", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  /* ---------- Vòng tuần hoàn hệ thống ---------- */
  function systemic(uid) {
    return `<svg viewBox="0 0 460 330" role="img" aria-label="Vòng tuần hoàn hệ thống: thất trái bơm máu qua động mạch chủ tới não, tạng, chi rồi về nhĩ phải">
      ${defs(uid)}
      <g id="tim-vong-he-thong">
        <rect x="160" y="130" width="140" height="66" rx="14" fill="rgba(255,255,255,0.03)" stroke="${LINE}" stroke-width="1.6"/>
        <line x1="230" y1="130" x2="230" y2="196" stroke="${LINE}" stroke-width="1.4"/>
        ${label(195, 158, "Thất trái", "middle", "#ffb3ba", 11.5)}
        ${label(195, 176, "bơm đi", "middle", MUTED, 9.5)}
        ${label(265, 158, "Nhĩ phải", "middle", "#b9c9ff", 11.5)}
        ${label(265, 176, "nhận về", "middle", MUTED, 9.5)}
      </g>
      <g id="nhanh-dong-mach">
        <path d="M195 130 C195 100 195 80 195 60" stroke="${RED}" stroke-width="7" fill="none"/>
        <path d="M195 60 C195 40 175 30 150 26" stroke="${RED}" stroke-width="5" fill="none" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        <path d="M195 60 C220 44 250 40 280 44" stroke="${RED}" stroke-width="5" fill="none" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        ${label(120, 20, "Não (ĐM cảnh)", "middle", "#ffb3ba", 10.5)}
        ${label(316, 38, "Tay · tạng", "middle", "#ffb3ba", 10.5)}
        <path d="M195 100 C130 110 90 150 84 210" stroke="${RED}" stroke-width="5" fill="none" marker-end="url(#arr-r-${uid})" class="flow-line"/>
        ${label(70, 150, "ĐM chủ bụng", "middle", "#ffb3ba", 10.5)}
        ${label(70, 164, "→ tạng, chi dưới", "middle", MUTED, 9.5)}
      </g>
      <g id="giuong-mao-mach-co-quan">
        <rect x="60" y="222" width="340" height="46" rx="12" fill="rgba(192,132,252,0.09)" stroke="#c084fc" stroke-width="1.4"/>
        ${label(230, 242, "MAO MẠCH CƠ QUAN — phát O₂, nhận CO₂", "middle", "#e9d5ff", 11.5)}
        ${label(230, 258, "não · cơ · gan · thận · ruột · chi", "middle", MUTED, 9.5)}
        <path d="M310 48 C350 60 372 120 372 222" stroke="${RED}" stroke-width="4" fill="none" opacity="0.6" marker-end="url(#arr-r-${uid})"/>
      </g>
      <g id="hoi-luu-tinh-mach">
        <path d="M340 268 C348 292 330 300 300 300 C280 300 270 260 268 196" stroke="${BLUE}" stroke-width="6" fill="none" marker-end="url(#arr-b-${uid})" class="flow-line"/>
        <path d="M90 268 C86 290 100 302 130 302 C180 302 250 300 268 230" stroke="${BLUE}" stroke-width="4" fill="none" opacity="0.65"/>
        ${label(392, 292, "TM chủ", "middle", "#b9c9ff", 10.5)}
        ${label(392, 306, "trên + dưới", "middle", MUTED, 9.5)}
      </g>
      ${label(230, 322, "Áp lực cao ~120/80 mmHg — thất trái thành cơ dày nhất", "middle", "#6b7fa3", 10)}
    </svg>`;
  }

  const BUILDERS = {
    "tong-quan": overview,
    tim: heart,
    "he-dan-truyen": conduction,
    "dong-mach": artery,
    "tinh-mach": vein,
    "mao-mach": capillary,
    mau: blood,
    "tuan-hoan-phoi": pulmonary,
    "tuan-hoan-he-thong": systemic,
  };

  function forLesson(lessonId) {
    const build = BUILDERS[lessonId];
    return build ? build(lessonId.replace(/-/g, "")) : overview("default");
  }

  return { icon, forLesson };
})();