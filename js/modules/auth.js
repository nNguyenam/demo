/* ============================================================
 * AnatomAR — AUTH + TEACHER: đăng nhập demo, đăng ký,
 * khu vực giảng viên (tổng quan, bài học, ngân hàng câu hỏi).
 * ------------------------------------------------------------
 * LƯU Ý DEMO: mật khẩu lưu dạng văn bản trong localStorage.
 * Không dùng cho dữ liệu thật; cần backend để triển khai thật.
 * ============================================================ */

window.AuthViews = (function () {
  const esc = (s) => window.Views.esc(s);

  /* ================= ĐĂNG NHẬP ================= */
  function login() {
    if (window.Store.currentUser()) {
      return `<div class="auth-wrap"><div class="card auth-card">
        <h1>Bạn đã đăng nhập ✓</h1>
        <p class="auth-sub">Đang đăng nhập với tài khoản <b>${esc(window.Store.currentUser().email)}</b>.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="#/">Về trang chủ</a>
          <button class="btn btn-ghost" id="btnLogoutHere">Đăng xuất</button>
        </div></div></div>`;
    }
    return `
    <div class="auth-wrap">
      <div class="card auth-card reveal visible">
        <h1>Đăng nhập</h1>
        <p class="auth-sub">Học tiếp và lưu tiến độ của riêng bạn</p>
        <form id="loginForm" novalidate>
          <div class="form-field">
            <label for="loginEmail">Email</label>
            <input type="email" id="loginEmail" autocomplete="email" placeholder="ban@anatomar.vn" required />
          </div>
          <div class="form-field">
            <label for="loginPassword">Mật khẩu</label>
            <input type="password" id="loginPassword" autocomplete="current-password" placeholder="••••••" required />
          </div>
          <p class="form-error" id="loginError" role="alert"></p>
          <button class="btn btn-primary" type="submit" style="width:100%;">Đăng nhập →</button>
        </form>
        <div class="demo-accounts">
          <h3><span class="tag-demo">Demo</span> Tài khoản mẫu — bấm để điền nhanh</h3>
          <div class="demo-account-row">
            <span>🎓 Sinh viên<br><code>sv@anatomar.vn / 123456</code></span>
            <button class="btn btn-ghost btn-sm" data-fill="sv@anatomar.vn">Điền & đăng nhập</button>
          </div>
          <div class="demo-account-row">
            <span>🧑‍🏫 Giảng viên<br><code>gv@anatomar.vn / 123456</code></span>
            <button class="btn btn-ghost btn-sm" data-fill="gv@anatomar.vn">Điền & đăng nhập</button>
          </div>
          <p class="small muted mb-0 mt-1">Tài khoản demo lưu trong trình duyệt của bạn, không gửi đi đâu cả.</p>
        </div>
        <p class="auth-switch">Chưa có tài khoản? <a href="#/dang-ky">Đăng ký ngay</a></p>
      </div>
    </div>`;
  }
  function mountLogin() {
    const form = document.getElementById("loginForm");
    const logoutHere = document.getElementById("btnLogoutHere");
    if (logoutHere) {
      logoutHere.addEventListener("click", () => { window.Store.logout(); window.App.onAuthChange(); location.hash = "#/"; });
      return;
    }
    if (!form) return;
    function doLogin(email, password) {
      const res = window.Store.login(email, password);
      if (!res.ok) {
        document.getElementById("loginError").textContent = res.message;
        return;
      }
      window.App.onAuthChange();
      window.App.toast(`Xin chào ${res.user.name}! Đăng nhập thành công.`);
      location.hash = res.user.role === "teacher" ? "#/giang-vien" : "#/";
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      doLogin(document.getElementById("loginEmail").value, document.getElementById("loginPassword").value);
    });
    document.querySelectorAll("[data-fill]").forEach((b) => {
      b.addEventListener("click", () => {
        document.getElementById("loginEmail").value = b.dataset.fill;
        document.getElementById("loginPassword").value = "123456";
        doLogin(b.dataset.fill, "123456");
      });
    });
  }

  /* ================= ĐĂNG KÝ ================= */
  function register() {
    return `
    <div class="auth-wrap">
      <div class="card auth-card reveal visible">
        <h1>Đăng ký tài khoản</h1>
        <p class="auth-sub">Chọn vai trò để có trải nghiệm phù hợp</p>
        <form id="registerForm" novalidate>
          <div class="form-field">
            <label for="regName">Họ và tên</label>
            <input type="text" id="regName" autocomplete="name" placeholder="Nguyễn Văn A" required />
          </div>
          <div class="form-field">
            <label for="regEmail">Email</label>
            <input type="email" id="regEmail" autocomplete="email" placeholder="ban@anatomar.vn" required />
          </div>
          <div class="form-field">
            <label for="regPassword">Mật khẩu (tối thiểu 6 ký tự)</label>
            <input type="password" id="regPassword" autocomplete="new-password" required />
          </div>
          <div class="form-field">
            <label for="regPassword2">Nhập lại mật khẩu</label>
            <input type="password" id="regPassword2" autocomplete="new-password" required />
          </div>
          <div class="form-field">
            <label>Vai trò</label>
            <div class="role-picker">
              <label class="role-option">
                <input type="radio" name="regRole" value="student" checked />
                <span class="role-box"><span class="role-ico">🎓</span><b>Sinh viên</b><span>Học, luyện tập, xem tiến độ</span></span>
              </label>
              <label class="role-option">
                <input type="radio" name="regRole" value="teacher" />
                <span class="role-box"><span class="role-ico">🧑‍🏫</span><b>Giảng viên</b><span>Xem &amp; bổ sung học liệu (demo)</span></span>
              </label>
            </div>
          </div>
          <p class="form-error" id="regError" role="alert"></p>
          <button class="btn btn-primary" type="submit" style="width:100%;">Tạo tài khoản →</button>
        </form>
        <div class="notice notice-warn" style="margin-bottom:0;"><span class="notice-icon">🔐</span>
          <span class="small"><b>Bản demo:</b> mật khẩu lưu dạng văn bản trong trình duyệt (localStorage), chưa mã hóa, chưa có máy chủ. Đừng dùng mật khẩu thật của bạn.</span>
        </div>
        <p class="auth-switch">Đã có tài khoản? <a href="#/dang-nhap">Đăng nhập</a></p>
      </div>
    </div>`;
  }
  function mountRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim();
      const pass = document.getElementById("regPassword").value;
      const pass2 = document.getElementById("regPassword2").value;
      const role = form.querySelector('input[name="regRole"]:checked').value;
      const err = document.getElementById("regError");
      if (name.length < 2) return (err.textContent = "Vui lòng nhập họ tên đầy đủ.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (err.textContent = "Email không hợp lệ.");
      if (pass.length < 6) return (err.textContent = "Mật khẩu cần tối thiểu 6 ký tự.");
      if (pass !== pass2) return (err.textContent = "Mật khẩu nhập lại không khớp.");
      const res = window.Store.register({ name, email, password: pass, role });
      if (!res.ok) return (err.textContent = res.message);
      window.App.onAuthChange();
      window.App.toast(`Chào mừng ${name}! Tài khoản ${role === "teacher" ? "giảng viên" : "sinh viên"} đã sẵn sàng.`);
      location.hash = role === "teacher" ? "#/giang-vien" : "#/";
    });
  }

  /* ================= GIẢNG VIÊN ================= */
  let teacherTab = "overview";

  function teacher() {
    const user = window.Store.currentUser();
    if (!user || user.role !== "teacher") {
      return `
      <div class="auth-wrap"><div class="card auth-card">
        <h1>Khu vực giảng viên 🔒</h1>
        <p class="auth-sub">Trang này dành cho tài khoản vai trò <b>giảng viên</b>.
        ${user ? "Tài khoản hiện tại là sinh viên." : "Bạn chưa đăng nhập."}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a class="btn btn-primary" href="#/dang-nhap">Đăng nhập giảng viên</a>
          <a class="btn btn-ghost" href="#/">Về trang chủ</a>
        </div>
        <p class="small muted mt-2 mb-0" style="text-align:center;">Tài khoản demo: <code>gv@anatomar.vn / 123456</code></p>
      </div></div>`;
    }
    const lessons = window.Store.getAllLessons();
    const baseCount = window.DATA_QUESTIONS.sets.reduce((n, s) => n + s.questions.length, 0);
    const customCount = window.Store.getCustomQuestions().length;
    const students = window.Store.allUsers().filter((u) => u.role === "student");
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Khu vực giảng viên <span class="tag-demo">Demo</span></span>
      <h1 class="page-title">Bảng điều khiển học liệu</h1>
      <p class="page-desc">Xin chào <b>${esc(user.name)}</b>. Xem tổng quan học liệu, danh sách bài học và ngân hàng câu hỏi;
      bổ sung câu hỏi mới ngay trong trình duyệt. Mọi thay đổi là demo cục bộ (localStorage), chưa đồng bộ máy chủ.</p>
    </div>
    <div class="teacher-tabs" role="tablist" aria-label="Các mục quản lý">
      <button class="btn btn-ghost btn-sm ${teacherTab === "overview" ? "active" : ""}" data-tab="overview" role="tab" aria-selected="${teacherTab === "overview"}">📊 Tổng quan</button>
      <button class="btn btn-ghost btn-sm ${teacherTab === "lessons" ? "active" : ""}" data-tab="lessons" role="tab" aria-selected="${teacherTab === "lessons"}">📖 Bài học (${lessons.length})</button>
      <button class="btn btn-ghost btn-sm ${teacherTab === "questions" ? "active" : ""}" data-tab="questions" role="tab" aria-selected="${teacherTab === "questions"}">📝 Ngân hàng câu hỏi (${baseCount + customCount})</button>
    </div>
    <div id="teacherBody">${teacherTab === "overview" ? teacherOverview(students, lessons, baseCount, customCount) : teacherTab === "lessons" ? teacherLessons(lessons) : teacherQuestions()}</div>`;
  }

  function teacherOverview(students, lessons, baseCount, customCount) {
    return `
    <div class="stat-cards">
      <div class="card stat-card"><span class="sc-value">${lessons.length}</span><span class="sc-label">bài học đang mở</span></div>
      <div class="card stat-card"><span class="sc-value">${baseCount}</span><span class="sc-label">câu hỏi gốc</span></div>
      <div class="card stat-card"><span class="sc-value">${customCount}</span><span class="sc-label">câu hỏi bổ sung (demo)</span></div>
      <div class="card stat-card"><span class="sc-value">${students.length}</span><span class="sc-label">tài khoản sinh viên</span></div>
    </div>
    <div class="card">
      <h3 style="font-size:1rem;">Sinh viên và tiến độ (dữ liệu demo trong trình duyệt này)</h3>
      ${students.length ? `
      <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th>Sinh viên</th><th>Email</th><th>Bài đã đọc</th><th>Lượt luyện tập</th><th>Điểm TB</th></tr></thead>
        <tbody>
          ${students.map((s) => {
            const p = window.Store.progressOf(s.id);
            const reads = Object.keys(p.readLessons).length;
            const n = p.quizHistory.length;
            const avg = n ? Math.round(p.quizHistory.reduce((a, r) => a + (r.correct / r.total) * 100, 0) / n) + "%" : "—";
            return `<tr><td><b>${esc(s.name)}</b></td><td class="muted">${esc(s.email)}</td><td>${reads}/9</td><td>${n}</td><td>${avg}</td></tr>`;
          }).join("")}
        </tbody>
      </table>
      </div>` : `<div class="empty-state"><span class="empty-icon">🎓</span>Chưa có tài khoản sinh viên nào.</div>`}
      <p class="small muted mt-1 mb-0">⚠️ Đây chỉ là dữ liệu cục bộ của trình duyệt đang mở — muốn xem tiến độ sinh viên thật cần backend và cơ sở dữ liệu chung.</p>
    </div>`;
  }

  function teacherLessons(lessons) {
    return `
    <div class="card">
      <div class="flex-between" style="margin-bottom:14px;">
        <h3 style="font-size:1rem;margin:0;">Danh sách bài học hệ tuần hoàn</h3>
        <span class="small muted">Sửa mô tả ngắn là thao tác demo — lưu cục bộ, đè lên dữ liệu gốc.</span>
      </div>
      <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th>#</th><th>Bài học</th><th>Chương</th><th>Từ khóa</th><th>Câu tự kiểm tra</th><th></th></tr></thead>
        <tbody>
          ${lessons.map((l, i) => `
            <tr>
              <td>${i + 1}</td>
              <td><b>${esc(l.name)}</b><br><span class="muted small">${esc(l.short)}</span></td>
              <td class="muted">${esc(l.chapterId.toUpperCase())}</td>
              <td>${l.keywords.map((k) => `<span class="chip" style="margin:2px;">${esc(k)}</span>`).join("")}</td>
              <td>${l.selfCheck.length}</td>
              <td><button class="btn btn-ghost btn-sm" data-edit-lesson="${l.id}">Sửa mô tả</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
      </div>
    </div>`;
  }

  let qFilter = { set: "all", search: "" };
  function teacherQuestions() {
    const rows = [];
    window.DATA_QUESTIONS.sets.forEach((s) => {
      s.questions.forEach((q, i) => rows.push({ setId: s.id, setTitle: s.title, q, key: s.id + "-" + i, custom: false }));
      window.Store.getCustomQuestions(s.id).forEach((q) => rows.push({ setId: s.id, setTitle: s.title, q, key: q.id, custom: true }));
    });
    const filtered = rows.filter((r) =>
      (qFilter.set === "all" || r.setId === qFilter.set) &&
      (!qFilter.search || r.q.q.toLowerCase().includes(qFilter.search.toLowerCase()))
    );
    return `
    <div class="card">
      <div class="flex-between" style="margin-bottom:14px;">
        <h3 style="font-size:1rem;margin:0;">Ngân hàng câu hỏi mẫu</h3>
        <button class="btn btn-primary btn-sm" id="btnAddQuestion">＋ Thêm câu hỏi (demo)</button>
      </div>
      <div class="filter-bar">
        <div class="form-field">
          <label for="qSetFilter">Lọc theo bộ</label>
          <select id="qSetFilter">
            <option value="all">Tất cả các bộ (${rows.length} câu)</option>
            ${window.DATA_QUESTIONS.sets.map((s) => `<option value="${s.id}" ${qFilter.set === s.id ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label for="qSearch">Tìm trong câu hỏi</label>
          <input type="search" id="qSearch" placeholder="vd: van hai lá…" value="${esc(qFilter.search)}" />
        </div>
      </div>
      ${filtered.length ? `
      <div class="table-scroll">
      <table class="data-table">
        <thead><tr><th style="width:130px;">Bộ</th><th>Câu hỏi</th><th style="width:220px;">Đáp án đúng</th><th style="width:90px;">Nguồn</th><th style="width:70px;"></th></tr></thead>
        <tbody>
          ${filtered.map((r) => `
            <tr>
              <td class="muted">${esc(r.setTitle)}</td>
              <td>${esc(r.q.q)}</td>
              <td class="qbank-answer">${esc(r.q.a[r.q.c])}</td>
              <td>${r.custom ? '<span class="chip chip-amber">Bổ sung</span>' : '<span class="chip">Gốc</span>'}</td>
              <td>${r.custom ? `<button class="btn btn-danger-ghost btn-sm" data-del-q="${r.key}" aria-label="Xóa câu hỏi bổ sung">Xóa</button>` : ""}</td>
            </tr>`).join("")}
        </tbody>
      </table>
      </div>
      <p class="small muted mt-1 mb-0">Hiển thị ${filtered.length}/${rows.length} câu. Đáp án đúng chỉ hiện ở trang giảng viên — người học không thấy trước khi trả lời.</p>`
      : `<div class="empty-state"><span class="empty-icon">🔍</span>Không có câu hỏi khớp bộ lọc.</div>`}
    </div>`;
  }

  /* ---------- Modal tiện dụng ---------- */
  function openModal(html) {
    closeModal();
    const scrim = document.createElement("div");
    scrim.className = "modal-scrim";
    scrim.id = "modalScrim";
    scrim.innerHTML = `<div class="card modal-box" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(scrim);
    scrim.addEventListener("click", (e) => { if (e.target === scrim) closeModal(); });
    document.addEventListener("keydown", escClose);
    const first = scrim.querySelector("input, textarea, select, button");
    if (first) first.focus();
  }
  function escClose(e) { if (e.key === "Escape") closeModal(); }
  function closeModal() {
    const s = document.getElementById("modalScrim");
    if (s) s.remove();
    document.removeEventListener("keydown", escClose);
  }

  function mountTeacher() {
    const user = window.Store.currentUser();
    if (!user || user.role !== "teacher") return;
    document.querySelectorAll("[data-tab]").forEach((b) => {
      b.addEventListener("click", () => { teacherTab = b.dataset.tab; window.App.rerender(); });
    });
    const body = document.getElementById("teacherBody");
    if (!body) return;

    /* Sửa mô tả bài học */
    body.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit-lesson]");
      if (editBtn) {
        const l = window.Store.getLesson(editBtn.dataset.editLesson);
        openModal(`
          <h2>Sửa mô tả ngắn — ${esc(l.name)} <span class="tag-demo">Demo</span></h2>
          <div class="form-field">
            <label for="editShort">Mô tả ngắn (hiển thị ở danh sách bài và thẻ cơ quan)</label>
            <textarea id="editShort" rows="3">${esc(l.short)}</textarea>
          </div>
          <p class="form-error" id="editLessonErr"></p>
          <div class="modal-actions">
            <button class="btn btn-ghost" id="modalCancel">Hủy</button>
            <button class="btn btn-primary" id="modalSaveLesson">Lưu thay đổi</button>
          </div>`);
        document.getElementById("modalCancel").addEventListener("click", closeModal);
        document.getElementById("modalSaveLesson").addEventListener("click", () => {
          const val = document.getElementById("editShort").value.trim();
          if (val.length < 10) { document.getElementById("editLessonErr").textContent = "Mô tả cần tối thiểu 10 ký tự."; return; }
          window.Store.setLessonOverride(l.id, { short: val });
          closeModal();
          window.App.toast("Đã lưu mô tả mới (demo cục bộ).");
          window.App.rerender();
        });
        return;
      }
      const delBtn = e.target.closest("[data-del-q]");
      if (delBtn) {
        if (!confirm("Xóa câu hỏi bổ sung này?")) return;
        window.Store.deleteCustomQuestion(delBtn.dataset.delQ);
        window.App.toast("Đã xóa câu hỏi bổ sung.", "warn");
        window.App.rerender();
        return;
      }
      if (e.target.closest("#btnAddQuestion")) {
        openModal(`
          <h2>Thêm câu hỏi mới <span class="tag-demo">Demo</span></h2>
          <p class="small muted">Câu hỏi sẽ được trộn vào bộ đã chọn và lưu trong trình duyệt này.</p>
          <div class="form-field">
            <label for="nqSet">Bộ câu hỏi</label>
            <select id="nqSet">${window.DATA_QUESTIONS.sets.map((s) => `<option value="${s.id}">${esc(s.title)}</option>`).join("")}</select>
          </div>
          <div class="form-field">
            <label for="nqText">Nội dung câu hỏi</label>
            <textarea id="nqText" rows="2" placeholder="vd: Van nào nằm giữa nhĩ trái và thất trái?"></textarea>
          </div>
          ${[0, 1, 2, 3].map((i) => `
            <div class="form-field" style="display:flex;gap:10px;align-items:center;">
              <input type="radio" name="nqCorrect" value="${i}" ${i === 0 ? "checked" : ""} id="nqC${i}" style="width:auto;" aria-label="Đánh dấu đáp án ${"ABCD"[i]} đúng" />
              <input type="text" id="nqA${i}" placeholder="Lựa chọn ${"ABCD"[i]}${i === 0 ? " (đang chọn là đáp án đúng)" : ""}" style="flex:1;" />
            </div>`).join("")}
          <p class="small muted" style="margin-top:-6px;">Chọn nút radio cạnh lựa chọn đúng.</p>
          <div class="form-field">
            <label for="nqExp">Giải thích ngắn (hiện sau khi trả lời)</label>
            <textarea id="nqExp" rows="2" placeholder="vd: Van hai lá (mitral) nằm giữa nhĩ trái và thất trái…"></textarea>
          </div>
          <p class="form-error" id="nqErr"></p>
          <div class="modal-actions">
            <button class="btn btn-ghost" id="modalCancel">Hủy</button>
            <button class="btn btn-primary" id="modalSaveQ">Thêm câu hỏi</button>
          </div>`);
        document.getElementById("modalCancel").addEventListener("click", closeModal);
        document.getElementById("modalSaveQ").addEventListener("click", () => {
          const setId = document.getElementById("nqSet").value;
          const q = document.getElementById("nqText").value.trim();
          const a = [0, 1, 2, 3].map((i) => document.getElementById("nqA" + i).value.trim());
          const c = Number(document.querySelector('input[name="nqCorrect"]:checked').value);
          const exp = document.getElementById("nqExp").value.trim();
          const err = document.getElementById("nqErr");
          if (q.length < 10) return (err.textContent = "Câu hỏi cần tối thiểu 10 ký tự.");
          if (a.some((x) => !x)) return (err.textContent = "Điền đủ 4 lựa chọn.");
          if (new Set(a.map((x) => x.toLowerCase())).size < 4) return (err.textContent = "4 lựa chọn phải khác nhau.");
          if (exp.length < 10) return (err.textContent = "Giải thích cần tối thiểu 10 ký tự.");
          window.Store.addCustomQuestion(setId, { q, a, c, e: exp });
          closeModal();
          window.App.toast("Đã thêm câu hỏi vào bộ (demo cục bộ).");
          window.App.rerender();
        });
      }
    });

    function bindQuestionFilters() {
      const setFilter = document.getElementById("qSetFilter");
      if (setFilter) setFilter.addEventListener("change", () => { qFilter.set = setFilter.value; window.App.rerender(); });
      const search = document.getElementById("qSearch");
      if (search) {
        let t = null;
        search.addEventListener("input", () => {
          clearTimeout(t);
          t = setTimeout(() => {
            qFilter.search = search.value;
            document.getElementById("teacherBody").innerHTML = teacherQuestions();
            bindQuestionFilters();
            const s2 = document.getElementById("qSearch");
            if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
          }, 250);
        });
      }
    }
    bindQuestionFilters();
  }

  return { login, mountLogin, register, mountRegister, teacher, mountTeacher };
})();