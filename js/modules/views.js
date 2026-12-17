/* ============================================================
 * AnatomAR — VIEWS: các trang nội dung chính
 * (home, hệ cơ quan, danh sách bài, chi tiết bài, tiến độ,
 *  giới thiệu). Mỗi hàm render trả về HTML, mount gắn sự kiện.
 * ============================================================ */

window.Views = (function () {
  const D = () => window.DATA_LESSONS;

  /* Thứ tự bài học phẳng theo chương — dùng cho nút trước/sau */
  function orderedLessons() {
    const out = [];
    D().chapters.forEach((c) => c.lessons.forEach((lid) => out.push(lid)));
    return out;
  }
  function lessonById(id) {
    return window.Store.getLesson(id);
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function nextUnread() {
    return orderedLessons().find((id) => !window.Store.isLessonRead(id)) || null;
  }

  /* ================= TRANG CHỦ ================= */
  function home() {
    const totalQ = window.DATA_QUESTIONS.sets.reduce((n, s) => n + s.questions.length, 0);
    const next = nextUnread();
    const nextLesson = next ? lessonById(next) : null;
    const user = window.Store.currentUser();
    const p = window.Store.getProgress();
    const readCount = Object.keys(p.readLessons).length;
    return `
    <section class="hero">
      <div class="reveal visible">
        <span class="page-kicker">CSE122 · Học liệu giải phẫu nhập môn</span>
        <h1 class="hero-title">Học hệ tuần hoàn<br><span class="hl-red">sống động</span> từng <span class="hl-blue">nhịp đập</span></h1>
        <p class="hero-desc">AnatomAR giúp sinh viên y khoa mới bắt đầu nhận biết tim, mạch máu và đường đi của máu
        qua bản đồ cơ thể tương tác, bài học ngắn có cấu trúc và trắc nghiệm chấm ngay kèm giải thích.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#/bai-hoc/${next || "tong-quan"}">${readCount ? "Tiếp tục học" : "Bắt đầu học"} ▶</a>
          <a class="btn btn-blue" href="#/ban-do">Khám phá bản đồ 🫀</a>
          <a class="btn btn-ghost" href="#/luyen-tap">Luyện tập ngay</a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat"><b>9</b><span>bài học có cấu trúc</span></div>
          <div class="hero-stat"><b>${totalQ}+</b><span>câu hỏi trắc nghiệm</span></div>
          <div class="hero-stat"><b>8</b><span>cấu trúc tương tác</span></div>
          <div class="hero-stat"><b>2</b><span>vòng tuần hoàn</span></div>
        </div>
      </div>
      <div class="hero-visual reveal visible">
        <div class="hero-heart-wrap">
          <div class="hero-pulse-ring"></div>
          <div class="hero-pulse-ring"></div>
          ${window.Illustrations3D.heroHTML()}
        </div>
        <svg class="hero-ecg-strip" viewBox="0 0 400 60" aria-hidden="true">
          <path d="M0 30 h60 l8 -12 10 24 8 -12 h50 l6 6 8 -30 9 40 6 -16 h60 l8 -12 10 24 8 -12 h50 l6 6 8 -30 9 40 6 -16 h60"
            fill="none" stroke="url(#heroEcgG)" stroke-width="2.4" stroke-linecap="round"/>
          <defs><linearGradient id="heroEcgG" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#ff4d5e"/><stop offset="1" stop-color="#38bdf8"/>
          </linearGradient></defs>
        </svg>
      </div>
    </section>

    ${nextLesson ? `
    <div class="card continue-banner reveal mt-2">
      <div class="cb-text">
        <span class="chip chip-red" style="margin-bottom:6px;">${readCount ? "Đang học dở" : "Lộ trình gợi ý"}</span>
        <h3>${esc(nextLesson.name)}</h3>
        <p>${esc(nextLesson.short)}</p>
      </div>
      <a class="btn btn-primary" href="#/bai-hoc/${nextLesson.id}">${readCount ? "Học tiếp →" : "Vào bài đầu tiên →"}</a>
    </div>` : `
    <div class="card continue-banner reveal mt-2">
      <div class="cb-text"><h3>🎉 Bạn đã đọc hết 9 bài học!</h3><p>Giờ là lúc kiểm chứng: làm bộ ôn tập tổng hợp 20 câu.</p></div>
      <a class="btn btn-primary" href="#/luyen-tap/on-tap">Ôn tập tổng hợp →</a>
    </div>`}

    <div class="card td-promo reveal mt-2">
      <span class="td-promo-icon" aria-hidden="true">🫀</span>
      <div class="td-promo-text">
        <h3>Mới: Tim 3D — xoay, chọn từng ngăn, xem máu chảy</h3>
        <p>Mô hình 3D tương tác với 8 hotspot giải phẫu, mô phỏng dòng máu đúng thứ tự và chế độ AR trên thiết bị hỗ trợ WebXR.</p>
      </div>
      <a class="btn btn-blue" href="#/tim-3d">Mở Tim 3D →</a>
    </div>

    <div class="card td-promo td-promo-body reveal mt-2">
      <span class="td-promo-icon" aria-hidden="true">🧍</span>
      <div class="td-promo-text">
        <h3>Mới: Cơ thể người 3D — giải phẫu thật như người thật</h3>
        <p>467 cơ &amp; gân và 201 xương dựng từ dữ liệu MRI (BodyParts3D + Z-Anatomy). Bấm vào bất kỳ cơ nào để xem tên, nhóm, nguyên ủy – bám tận – động tác; lọc theo nhóm cơ, bật bộ xương, tô màu phân vùng.</p>
      </div>
      <a class="btn btn-primary" href="#/co-the-3d">Khám phá cơ thể 3D →</a>
    </div>

    <div class="card td-promo td-promo-organ reveal mt-2">
      <span class="td-promo-icon" aria-hidden="true">⬢</span>
      <div class="td-promo-text">
        <h3>Mới: Thư viện cơ quan 3D — mô hình .glb thật</h3>
        <p>7 mô hình giải phẫu nạp trực tiếp từ tệp <code>.glb</code>: tim, phổi, não, gan, thận, dạ dày và toàn thân hệ tuần hoàn (676 mesh, tên mạch máu thật). Xoay, phóng, tách lớp động mạch / tĩnh mạch / vòng phổi.</p>
      </div>
      <a class="btn btn-ghost" href="#/co-quan-3d">Mở thư viện 3D →</a>
    </div>

    <h2 class="section-title reveal"><span class="dot"></span> Học bằng cách nào?</h2>
    <div class="grid grid-4">
      <a class="card card-hover feature-card reveal" style="--fc:#ff4d5e" href="#/ban-do">
        <span class="feature-icon">${window.Diagrams.icon("heart", "#ff4d5e")}</span>
        <h3>Bản đồ tương tác</h3><p>Rê và nhấn vào tim, phổi, mạch máu trên hình cơ thể để xem vị trí, chức năng và mở bài học.</p>
        <span class="card-link">Mở bản đồ →</span>
      </a>
      <a class="card card-hover feature-card reveal" style="--fc:#38bdf8" href="#/bai-hoc">
        <span class="feature-icon">${window.Diagrams.icon("overview", "#38bdf8")}</span>
        <h3>Bài học có cấu trúc</h3><p>5 chương từ tổng quan đến đường đi của máu; mỗi bài có vị trí, cấu tạo, ví dụ và từ khóa.</p>
        <span class="card-link">Xem chương trình →</span>
      </a>
      <a class="card card-hover feature-card reveal" style="--fc:#fbbf24" href="#/luyen-tap">
        <span class="feature-icon">${window.Diagrams.icon("spark", "#fbbf24")}</span>
        <h3>Trắc nghiệm chấm ngay</h3><p>${totalQ}+ câu hỏi trộn mỗi lượt, giải thích từng câu, lưu điểm tốt nhất của bạn.</p>
        <span class="card-link">Vào luyện tập →</span>
      </a>
      <a class="card card-hover feature-card reveal" style="--fc:#34d399" href="#/tien-do">
        <span class="feature-icon">${window.Diagrams.icon("body", "#34d399")}</span>
        <h3>Theo dõi tiến độ</h3><p>Thanh tiến độ theo chương, lịch sử luyện tập và huy hiệu thành tích của riêng bạn.</p>
        <span class="card-link">Xem tiến độ →</span>
      </a>
    </div>

    <h2 class="section-title reveal"><span class="dot" style="background:var(--cyan);box-shadow:0 0 12px var(--cyan)"></span> Hệ tuần hoàn trong 60 giây</h2>
    <div class="grid grid-2">
      <figure class="diagram-box reveal" style="margin:0;">
        ${window.Illustrations3D.diagramHTML("tong-quan")}
        <figcaption>Mô hình 3D hai vòng tuần hoàn — kéo để xoay, bấm chấm số để xem từng cấu trúc</figcaption>
      </figure>
      <div class="card reveal">
        <h3>Máu đi đâu sau mỗi nhịp tim?</h3>
        <p class="muted small">Tim phải bơm máu nghèo oxy lên <b style="color:#7dd3fc">phổi</b> để "sạc" oxy.
        Máu giàu oxy trở về tim trái, rồi được bơm vào <b style="color:#ffb3ba">động mạch chủ</b> đi nuôi toàn cơ thể.
        Tại các <b style="color:#e9d5ff">mao mạch</b>, oxy và dưỡng chất được giao cho tế bào; máu mang CO₂ theo
        <b style="color:#b9c9ff">tĩnh mạch</b> trở về tim phải. Vòng lặp cứ thế tiếp diễn ~100.000 lần mỗi ngày.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="chip chip-red">Đỏ = giàu O₂</span>
          <span class="chip chip-blue">Xanh = nghèo O₂</span>
          <span class="chip chip-purple">Tím = trao đổi chất</span>
        </div>
        <p class="small muted mt-2 mb-0">${user ? `Chào <b>${esc(user.name)}</b>, bạn đã đọc ${readCount}/9 bài. ` : ""}
        Muốn hiểu sâu hơn? <a href="#/bai-hoc/tong-quan">Đọc bài tổng quan</a>.</p>
      </div>
    </div>`;
  }

  /* ================= HỌC THEO HỆ CƠ QUAN ================= */
  function systems() {
    const organs = window.MapView.ORGANS;
    const soon = [
      ["Hệ hô hấp", "Phổi, khí quản, phế nang — mở rộng từ bài tuần hoàn phổi", "lungs"],
      ["Hệ tiêu hóa", "Dạ dày, ruột, gan — liên hệ hệ cửa gan", "overview"],
      ["Hệ thần kinh", "Não, tủy sống — điều hòa nhịp tim", "spark"],
      ["Hệ vận động", "Xương, cơ — bơm cơ vân hỗ trợ tĩnh mạch", "body"],
    ];
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Học theo hệ cơ quan</span>
      <h1 class="page-title">Chọn hệ cơ quan để bắt đầu</h1>
      <p class="page-desc">Giai đoạn này của AnatomAR tập trung trọn vẹn vào <b>hệ tuần hoàn</b> — nền tảng để hiểu mọi hệ cơ quan khác.</p>
    </div>
    <div class="card system-hero reveal">
      <div>
        <span class="system-badge">● Đang mở học liệu đầy đủ</span>
        <h2>Hệ tuần hoàn · Cardiovascular</h2>
        <p class="muted mb-0">Tim, mạch máu và máu: 8 cấu trúc chính, 9 bài học, 5 chương và ngân hàng trắc nghiệm.
        Học kèm bản đồ cơ thể tương tác để nhớ vị trí tương đối của từng cấu trúc.</p>
        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
          <a class="btn btn-primary btn-sm" href="#/bai-hoc">Vào danh sách bài →</a>
          <a class="btn btn-blue btn-sm" href="#/ban-do">Mở bản đồ tương tác</a>
          <a class="btn btn-ghost btn-sm" href="#/tim-3d">Xem Tim 3D 🫀</a>
          <a class="btn btn-ghost btn-sm" href="#/co-the-3d">Cơ thể người 3D 🧍</a>
        </div>
      </div>
      <div class="system-hero-3d" aria-hidden="true">
        ${window.Illustrations3D.heroHTML(true)}
      </div>
    </div>
    <h2 class="section-title reveal"><span class="dot"></span> 8 cấu trúc chính của hệ tuần hoàn</h2>
    <div class="grid grid-2">
      ${organs.map((o) => {
        const l = lessonById(o.lessonId);
        const read = window.Store.isLessonRead(o.lessonId);
        return `
        <a class="card card-hover organ-card reveal" style="--oc:${o.color}" href="#/bai-hoc/${o.lessonId}">
          <span class="organ-ico">${window.Diagrams.icon(l.icon, o.color)}</span>
          <span>
            <h3>${esc(l.name)} ${read ? '<span class="read-mark">✓ đã đọc</span>' : ""}</h3>
            <p>${esc(l.short)}</p>
          </span>
        </a>`;
      }).join("")}
    </div>
    <h2 class="section-title reveal"><span class="dot" style="background:var(--faint);box-shadow:none"></span> Các hệ cơ quan khác</h2>
    <div class="grid grid-4">
      ${soon.map(([name, desc, ic]) => `
        <div class="card system-soon reveal">
          <span class="feature-icon" style="--fc:#6b7fa3">${window.Diagrams.icon(ic, "#6b7fa3")}</span>
          <h3 style="font-size:1rem;margin:10px 0 4px;">${name}</h3>
          <p class="muted small mb-0">${desc}</p>
          <span class="chip">Sắp ra mắt — chưa có học liệu</span>
        </div>`).join("")}
    </div>`;
  }

  /* ================= DANH SÁCH CHƯƠNG & BÀI ================= */
  function lessons() {
    const order = orderedLessons();
    const readCount = order.filter((id) => window.Store.isLessonRead(id)).length;
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Chương trình học</span>
      <h1 class="page-title">Chương và bài học hệ tuần hoàn</h1>
      <p class="page-desc">Thứ tự gợi ý: tổng quan → tim & nhịp đập → mạch máu & máu → đường đi của máu → ôn tập.
      Bạn có thể chọn bất kỳ bài nào, hoặc đi tiếp bài kế tiếp.</p>
      <div style="max-width:420px;margin-top:14px;">
        <div class="flex-between small muted" style="margin-bottom:5px;"><span>Đã đọc ${readCount}/${order.length} bài</span><span>${Math.round((readCount / order.length) * 100)}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${(readCount / order.length) * 100}%"></div></div>
      </div>
    </div>
    ${D().chapters.map((c) => `
      <section class="chapter-block reveal">
        <div class="chapter-head">
          <h2>${esc(c.title)}</h2>
          <p class="chapter-goal">${esc(c.goal)}</p>
        </div>
        ${c.lessons.map((lid) => {
          const l = lessonById(lid);
          const idx = order.indexOf(lid) + 1;
          const read = window.Store.isLessonRead(lid);
          return `
          <a class="lesson-row" style="--lc:${l.color}" href="#/bai-hoc/${lid}">
            <span class="lesson-num">${String(idx).padStart(2, "0")}</span>
            <span class="lr-main"><b>${esc(l.name)}</b><span>${esc(l.short)}</span></span>
            <span class="lr-status">${read ? '<span class="chip chip-green">✓ Đã đọc</span>' : '<span class="chip">Chưa đọc</span>'}</span>
          </a>`;
        }).join("")}
        ${c.quizSetId ? `
          <div class="lesson-row" style="--lc:#fbbf24">
            <span class="lesson-num">🏁</span>
            <span class="lr-main"><b>Bài kiểm tra tổng hợp 20 câu</b><span>Trộn từ toàn bộ ngân hàng — hoàn thành chương trình bằng một lượt tổng kết.</span></span>
            <a class="btn btn-primary btn-sm" href="#/luyen-tap/${c.quizSetId}">Làm bài →</a>
          </div>` : `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
            ${c.lessons.map((lid) => `<a class="btn btn-ghost btn-sm" href="#/luyen-tap/${lid}">Trắc nghiệm: ${esc(lessonById(lid).name)}</a>`).join("")}
          </div>`}
      </section>`).join("")}`;
  }

  /* ================= CHI TIẾT BÀI HỌC ================= */
  function lessonDetail(id) {
    const l = lessonById(id);
    if (!l) return `<div class="empty-state"><span class="empty-icon">🔍</span>Không tìm thấy bài học. <a href="#/bai-hoc">Về danh sách bài</a>.</div>`;
    const order = orderedLessons();
    const idx = order.indexOf(id);
    const prev = idx > 0 ? lessonById(order[idx - 1]) : null;
    const next = idx < order.length - 1 ? lessonById(order[idx + 1]) : null;
    const chapter = D().chapters.find((c) => c.id === l.chapterId);
    const read = window.Store.isLessonRead(id);
    return `
    <div class="lesson-layout" style="--lc:${l.color}">
      <article class="lesson-article">
        <header class="la-hero reveal">
          <span class="chip" style="border-color:${l.color};color:${l.color};margin-bottom:8px;">Bài ${idx + 1}/${order.length} · ${esc(chapter ? chapter.title.split("·")[1].trim() : "")}</span>
          <h1>${esc(l.name)}</h1>
          <p class="la-short">${esc(l.short)}</p>
        </header>

        <figure class="diagram-box reveal" style="margin:0 0 22px;">
          ${window.Illustrations3D.diagramHTML(l.id)}
          <figcaption>Mô hình 3D tương tác cho bài “${esc(l.name)}” — kéo để xoay, bấm chấm số xem vị trí & chức năng</figcaption>
        </figure>

        <section class="lesson-section reveal"><h2><span class="sec-ico">📍</span> Vị trí trong cơ thể</h2><p>${esc(l.position)}</p></section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">⚙️</span> Chức năng chính</h2><p>${esc(l.function)}</p></section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">🧩</span> Cấu tạo cơ bản</h2>
          <ul>${l.structure.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        </section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">🔄</span> Cách hoạt động & mối liên hệ</h2><p>${esc(l.howItWorks)}</p></section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">💡</span> Ví dụ dễ hình dung</h2>
          <div class="example-box">${esc(l.example)}</div>
        </section>
        <section class="lesson-section reveal"><h2><span class="sec-ico">🔑</span> Từ khóa cần nhớ</h2>
          <div class="keyword-list">${l.keywords.map((k) => `<span class="chip chip-red">${esc(k)}</span>`).join("")}</div>
        </section>

        <section class="lesson-section reveal" id="selfCheck">
          <h2><span class="sec-ico">✏️</span> Tự kiểm tra nhanh (${l.selfCheck.length} câu)</h2>
          <p class="small muted">Chọn một đáp án — kết quả và giải thích hiện ngay. Phần này không tính vào lịch sử luyện tập.</p>
          ${l.selfCheck.map((q, qi) => `
            <div class="selfcheck-item" data-sc="${qi}">
              <p class="sc-q">${qi + 1}. ${esc(q.q)}</p>
              <div class="sc-options">
                ${q.a.map((opt, oi) => `<button class="sc-opt" data-sc-opt="${oi}">${esc(opt)}</button>`).join("")}
              </div>
              <div class="sc-explain-slot"></div>
            </div>`).join("")}
        </section>

        <div class="lesson-nav reveal">
          ${prev ? `<a class="btn btn-ghost" href="#/bai-hoc/${prev.id}">← ${esc(prev.name)}</a>` : `<a class="btn btn-ghost" href="#/bai-hoc">Danh sách bài</a>`}
          ${next ? `<a class="btn btn-primary" href="#/bai-hoc/${next.id}">Bài tiếp: ${esc(next.name)} →</a>` : `<a class="btn btn-primary" href="#/luyen-tap/on-tap">Ôn tập tổng hợp 🏁</a>`}
        </div>
      </article>

      <aside class="lesson-aside">
        <div class="card reveal">
          <button class="btn ${read ? "btn-ghost mark-read-btn done" : "btn-blue"}" id="markReadBtn" style="width:100%;">
            ${read ? "✓ Đã đánh dấu hoàn thành" : "Đánh dấu đã đọc xong"}
          </button>
          <a class="btn btn-primary mt-1" style="width:100%;" href="#/luyen-tap/${l.id}">Luyện tập bài này (${(window.Quiz.getSet(l.id) || { questions: [] }).questions.length} câu)</a>
          <a class="btn btn-ghost mt-1" style="width:100%;" href="#/ban-do">Xem trên bản đồ 🗺</a>
          <a class="btn btn-ghost mt-1" style="width:100%;" href="#/tim-3d">Khám phá Tim 3D 🫀</a>
        </div>
        <div class="card aside-card reveal">
          <h3>Bài học liên quan</h3>
          ${l.related.map((rid) => {
            const r = lessonById(rid);
            return r ? `<a class="related-link" href="#/bai-hoc/${rid}"><span class="rl-dot" style="background:${r.color};box-shadow:0 0 8px ${r.color}"></span>${esc(r.name)}</a>` : "";
          }).join("")}
        </div>
        <div class="card aside-card reveal">
          <h3>Ghi chú học tập</h3>
          <p class="small muted mb-0">Nội dung ở mức nhập môn, biên soạn cho mục đích học tập — không phải hướng dẫn chẩn đoán hay điều trị.</p>
        </div>
      </aside>
    </div>`;
  }

  function mountLesson(id) {
    const l = lessonById(id);
    if (!l) return;
    /* Tự kiểm tra nhanh trong bài */
    document.getElementById("selfCheck").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sc-opt]");
      if (!btn || btn.disabled) return;
      const item = btn.closest("[data-sc]");
      const qi = Number(item.dataset.sc), oi = Number(btn.dataset.scOpt);
      const q = l.selfCheck[qi];
      item.querySelectorAll(".sc-opt").forEach((b, i) => {
        b.disabled = true;
        if (i === q.c) b.classList.add("correct");
        else if (i === oi) b.classList.add("wrong");
      });
      item.querySelector(".sc-explain-slot").innerHTML =
        `<div class="sc-explain">${oi === q.c ? "✓ Chính xác. " : "✗ Chưa đúng. "}${esc(q.e)}</div>`;
    });
    /* Đánh dấu đã đọc */
    const markBtn = document.getElementById("markReadBtn");
    markBtn.addEventListener("click", () => {
      window.Store.markLessonRead(id);
      markBtn.classList.add("done");
      markBtn.classList.remove("btn-blue");
      markBtn.classList.add("btn-ghost", "mark-read-btn");
      markBtn.textContent = "✓ Đã đánh dấu hoàn thành";
      window.App.toast(`Đã ghi nhận hoàn thành bài “${l.name}”.`);
    });
  }

  /* ================= TIẾN ĐỘ ================= */
  function progress() {
    const user = window.Store.currentUser();
    const p = window.Store.getProgress();
    const order = orderedLessons();
    const readCount = order.filter((id) => p.readLessons[id]).length;
    const hist = p.quizHistory.slice().sort((a, b) => b.at - a.at);
    const avg = hist.length ? Math.round(hist.reduce((s, r) => s + (r.correct / r.total) * 100, 0) / hist.length) : 0;
    const totalSec = hist.reduce((s, r) => s + (r.durationSec || 0), 0);
    const badges = [
      ["🌱", "Bước đầu", "Đọc bài đầu tiên", readCount >= 1],
      ["📚", "Chăm chỉ", "Đọc 5 bài học", readCount >= 5],
      ["🫀", "Hiểu về tim", "Bộ Tim đạt ≥80%", hist.some((r) => r.setId === "tim" && r.correct / r.total >= 0.8)],
      ["🎯", "Điểm tuyệt đối", "Một lượt đúng 100%", hist.some((r) => r.correct === r.total)],
      ["🔥", "Bền bỉ", "Hoàn thành 10 lượt", hist.length >= 10],
      ["🏆", "Tốt nghiệp", "Đọc hết 9 bài", readCount >= order.length],
    ];
    const dateFmt = (t) => new Date(t).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }) + " " + new Date(t).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
    const scoreCls = (r) => (r.correct / r.total >= 0.8 ? "hi" : r.correct / r.total >= 0.5 ? "mid" : "lo");
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Tiến độ học tập</span>
      <h1 class="page-title">${user ? esc(user.name) : "Khách"} — hành trình của bạn</h1>
      <p class="page-desc">Tiến độ đọc bài, điểm số và lịch sử luyện tập ${user ? "của tài khoản đang đăng nhập" : "đang lưu tạm dưới tên khách"}.</p>
    </div>
    ${user ? "" : `<div class="notice notice-warn reveal"><span class="notice-icon">🔐</span><span>Bạn chưa đăng nhập. <a href="#/dang-nhap">Đăng nhập</a> hoặc <a href="#/dang-ky">đăng ký</a> để mỗi tài khoản có tiến độ riêng. (Demo: dữ liệu lưu trong trình duyệt.)</span></div>`}
    <div class="stat-cards">
      <div class="card stat-card reveal"><span class="sc-value">${readCount}/${order.length}</span><span class="sc-label">bài đã đọc</span></div>
      <div class="card stat-card reveal"><span class="sc-value">${hist.length}</span><span class="sc-label">lượt luyện tập</span></div>
      <div class="card stat-card reveal"><span class="sc-value">${hist.length ? avg + "%" : "—"}</span><span class="sc-label">điểm trung bình</span></div>
      <div class="card stat-card reveal"><span class="sc-value">${Math.round(totalSec / 60)}′</span><span class="sc-label">tổng thời gian làm bài</span></div>
    </div>
    <div class="grid grid-2">
      <div class="card reveal">
        <h3 style="font-size:1rem;">Hoàn thành theo chương</h3>
        ${D().chapters.filter((c) => c.lessons.length).map((c) => {
          const done = c.lessons.filter((lid) => p.readLessons[lid]).length;
          const pct = Math.round((done / c.lessons.length) * 100);
          return `
          <div class="chapter-progress-row">
            <div class="cpr-head"><b>${esc(c.title)}</b><span>${done}/${c.lessons.length} bài</span></div>
            <div class="progress-track"><div class="progress-fill blue" style="width:${pct}%"></div></div>
          </div>`;
        }).join("")}
        <div class="chapter-progress-row">
          <div class="cpr-head"><b>Chương 5 · Ôn tập</b><span>${hist.some((r) => r.setId === "on-tap") ? "đã làm bài tổng hợp" : "chưa làm"}</span></div>
          <div class="progress-track"><div class="progress-fill green" style="width:${hist.some((r) => r.setId === "on-tap") ? 100 : 0}%"></div></div>
        </div>
        <a class="btn btn-ghost btn-sm mt-1" href="#/bai-hoc">Tiếp tục học →</a>
      </div>
      <div class="card reveal">
        <h3 style="font-size:1rem;">Huy hiệu thành tích</h3>
        <div class="badge-row">
          ${badges.map(([ic, name, desc, earned]) => `
            <div class="badge-item ${earned ? "earned" : ""}" title="${desc}">
              <span class="bi-ico">${ic}</span><b>${name}</b><span>${desc}</span>
            </div>`).join("")}
        </div>
      </div>
    </div>
    <h2 class="section-title reveal"><span class="dot"></span> Lịch sử luyện tập</h2>
    ${hist.length ? `
    <div class="card reveal" style="padding:8px 14px;">
      <div class="table-scroll" style="border:none;">
      <table class="history-table">
        <thead><tr><th>Thời gian</th><th>Bộ câu hỏi</th><th>Kết quả</th><th>Thời gian làm</th><th></th></tr></thead>
        <tbody>
          ${hist.slice(0, 20).map((r) => `
            <tr>
              <td class="muted">${dateFmt(r.at)}</td>
              <td><b>${esc(r.setTitle)}</b></td>
              <td><span class="score-pill ${scoreCls(r)}">${r.correct}/${r.total} · ${Math.round((r.correct / r.total) * 100)}%</span></td>
              <td class="muted">${Math.floor((r.durationSec || 0) / 60)}′${String((r.durationSec || 0) % 60).padStart(2, "0")}″</td>
              <td><a class="btn btn-ghost btn-sm" href="#/luyen-tap/${r.setId}">Làm lại</a></td>
            </tr>`).join("")}
        </tbody>
      </table>
      </div>
    </div>` : `
    <div class="card empty-state reveal"><span class="empty-icon">📝</span>
      Chưa có lượt luyện tập nào. <a href="#/luyen-tap">Bắt đầu bộ đầu tiên →</a></div>`}
    <div class="mt-2 reveal" style="display:flex;justify-content:flex-end;">
      <button class="btn btn-danger-ghost btn-sm" id="resetProgressBtn">Xóa tiến độ của ${user ? "tài khoản này" : "khách"}</button>
    </div>`;
  }
  function mountProgress() {
    const btn = document.getElementById("resetProgressBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ tiến độ và lịch sử luyện tập của bạn? Thao tác này không hoàn tác được.")) return;
      window.Store.resetProgress();
      window.App.toast("Đã xóa tiến độ.", "warn");
      window.App.rerender();
    });
  }

  /* ================= GIỚI THIỆU ================= */
  function about() {
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Giới thiệu dự án</span>
      <h1 class="page-title">AnatomAR là gì?</h1>
      <p class="page-desc">Bài tập lớn môn <b>CSE122 – Web cơ bản</b>: website học giải phẫu cho sinh viên y khoa mới bắt đầu,
      tập trung vào hệ tuần hoàn với bản đồ 3D tương tác, mô hình <b>Tim 3D</b>, <b>Cơ thể người 3D</b> giải phẫu thật và luyện tập trắc nghiệm.</p>
    </div>
    <div class="about-grid">
      <div class="card reveal">
        <h2 style="font-size:1.15rem;">Hướng dẫn sử dụng trong 5 bước</h2>
        <ol class="step-list">
          <li><b>Đăng nhập demo (khuyến nghị)</b><span>Dùng tài khoản mẫu ở trang <a href="#/dang-nhap">Đăng nhập</a> để lưu tiến độ riêng. Khách vẫn học và làm bài được bình thường.</span></li>
          <li><b>Xem tổng quan, bản đồ &amp; mô hình 3D</b><span>Mở <a href="#/ban-do">Bản đồ hệ tuần hoàn</a> để xem vị trí trên hình người thật; mở <a href="#/tim-3d">Tim 3D</a> để xoay mô hình, chọn 8 bộ phận và xem mô phỏng dòng máu; mở <a href="#/co-the-3d">Cơ thể người 3D</a> để nhận diện 467 cơ &amp; 201 xương. Tab+Enter dùng được cho cả ba.</span></li>
          <li><b>Học theo chương</b><span>Vào <a href="#/bai-hoc">Bài học</a>, đi theo thứ tự 5 chương. Mỗi bài có minh họa, ví dụ, từ khóa và 3 câu tự kiểm tra. Bấm “Đánh dấu đã đọc xong” khi hoàn thành.</span></li>
          <li><b>Luyện tập trắc nghiệm</b><span>Chọn bộ theo cấu trúc hoặc theo chương ở <a href="#/luyen-tap">Luyện tập</a>. Trả lời đến đâu chấm và giải thích đến đó; cuối lượt có tổng kết và xem lại câu sai.</span></li>
          <li><b>Theo dõi tiến độ</b><span>Trang <a href="#/tien-do">Tiến độ</a> tổng hợp bài đã đọc, điểm trung bình, lịch sử và huy hiệu. Giảng viên có <a href="#/giang-vien">khu vực riêng</a> để xem và bổ sung ngân hàng câu hỏi.</span></li>
        </ol>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="card reveal">
          <h3 style="font-size:1rem;">Phần demo & phần cần backend</h3>
          <ul class="small muted" style="padding-left:18px;margin:0;">
            <li><b>Demo:</b> tài khoản, mật khẩu, tiến độ, câu hỏi bổ sung — tất cả lưu trong <code>localStorage</code> của trình duyệt, không mã hóa, không đồng bộ.</li>
            <li><b>Cần backend để dùng thật:</b> xác thực an toàn (băm mật khẩu, phiên), cơ sở dữ liệu chung, phân quyền giảng viên, đồng bộ tiến độ nhiều thiết bị.</li>
            <li>Trang web <b>chỉ sử dụng 7 mô hình .glb thật</b> trong thư mục <code>Model GP</code> người dùng cung cấp (<code>heart · lungs · brain · liver · kidney · stomach · cardiovascular</code>). Các bài học vi cấu trúc và trang Cơ thể 3D chưa có file .glb tương ứng sẽ hiển thị trạng thái <b>“Chưa có mô hình”</b> thay vì tự dựng hình học giả.</li>
            <li>AR dùng <b>WebXR immersive-ar</b> — chỉ hoạt động trên thiết bị/trình duyệt hỗ trợ thật (Android + Chrome/ARCore); nơi không hỗ trợ sẽ thông báo rõ, không giả lập.</li>
          </ul>
        </div>
        <div class="card reveal">
          <h3 style="font-size:1rem;">Công nghệ & nguồn tham khảo</h3>
          <ul class="small muted" style="padding-left:18px;margin:0;">
            <li>HTML ngữ nghĩa + CSS thuần + JavaScript thuần, không framework UI; riêng 3D dùng <a href="https://threejs.org" target="_blank" rel="noopener">Three.js r128</a> (MIT) lưu cục bộ, nạp lười khi vào trang có mô hình 3D.</li>
            <li><b>Mô hình .glb giải phẫu thật:</b> bộ 7 tệp <code>heart · lungs · brain · liver · kidney · stomach · cardiovascular</code> trong <code>assets/models/</code> (từ thư mục <i>Model GP</i> do người dùng cung cấp), tải và dựng qua <code>GLTFLoader</code>. Trang web chỉ chuẩn hoá tỉ lệ và vật liệu để hiển thị — <b>không chỉnh sửa lưới tam giác của tệp gốc</b>. Riêng <code>cardiovascular.glb</code> được tô lại màu theo quy ước của site (đỏ = giàu oxy, xanh = nghèo oxy) vì tệp gốc tô theo loại mạch.</li>
            <li>Cấu trúc thư mục tham khảo từ repo nhóm <a href="https://github.com/khanhhuyen-ops/cse122-anatomar-team404" target="_blank" rel="noopener">cse122-anatomar-team404</a> (giai đoạn thiết kế).</li>
            <li>Nội dung giải phẫu biên soạn ở mức nhập môn từ kiến thức giáo khoa chuẩn; không thay thế tài liệu giảng dạy chính thức.</li>
          </ul>
        </div>
        <div class="notice notice-warn reveal" style="margin:0;"><span class="notice-icon">⚕️</span>
          <span>Học liệu phục vụ học tập, <b>không phải lời khuyên chẩn đoán hay điều trị</b>.</span>
        </div>
      </div>
    </div>`;
  }

  return { home, systems, lessons, lessonDetail, mountLesson, progress, mountProgress, about, orderedLessons, esc };
})();