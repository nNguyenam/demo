/* ============================================================
 * AnatomAR — MAIN: router hash, điều hướng, toast, hiệu ứng
 * ------------------------------------------------------------
 * Mỗi trang là một hàm render trả về HTML; router đổ vào #app
 * rồi gọi mount tương ứng để gắn sự kiện. Không dùng framework.
 * ============================================================ */

window.App = (function () {
  const app = document.getElementById("app");
  const nav = document.getElementById("mainNav");
  const navToggle = document.getElementById("navToggle");
  let revealObserver = null;

  /* ---------- Toast ---------- */
  function toast(message, type) {
    const area = document.getElementById("toastArea");
    const el = document.createElement("div");
    el.className = "toast" + (type ? " " + type : "");
    el.textContent = message;
    area.appendChild(el);
    setTimeout(() => {
      el.classList.add("leaving");
      setTimeout(() => el.remove(), 350);
    }, 3600);
  }

  /* ---------- Cấu hình hệ thống (tên, thông báo) ---------- */
  function applySystemConfig() {
    const cfg = window.Store.getSystemConfig();
    const brandText = document.querySelector(".brand-text");
    if (brandText) {
      const name = cfg.siteName || "AnatomAR";
      const sub = cfg.siteSub || "Giải phẫu hệ tuần hoàn";
      if (name === "AnatomAR") {
        brandText.innerHTML = `<span>Anatom<span class="brand-accent">AR</span></span><small class="brand-sub">${window.Views.esc(sub)}</small>`;
      } else {
        brandText.innerHTML = `<span>${window.Views.esc(name)}</span><small class="brand-sub">${window.Views.esc(sub)}</small>`;
      }
    }
  }
  function systemBannerHTML() {
    const cfg = window.Store.getSystemConfig();
    if (!cfg.bannerEnabled || !cfg.bannerText) return "";
    const cls = cfg.bannerType === "warn" ? "notice-warn" : "notice-info";
    const ico = cfg.bannerType === "warn" ? "⚠️" : "📢";
    return `<div class="notice ${cls} system-banner-box"><span class="notice-icon">${ico}</span><span>${window.Views.esc(cfg.bannerText)}</span></div>`;
  }

  /* ---------- Khu vực tài khoản trên header ---------- */
  function roleLabel(role) {
    if (role === "admin") return "Quản trị viên";
    if (role === "teacher") return "Giảng viên";
    return "Sinh viên";
  }
  function renderUserArea() {
    const user = window.Store.currentUser();
    const area = document.getElementById("userArea");
    const teacherLink = document.getElementById("navTeacher");
    const adminLink = document.getElementById("navAdmin");
    const cfg = window.Store.getSystemConfig();
    if (user) {
      const initials = user.name.trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase();
      const tipParts = [user.email, user.code, user.className, user.university].filter(Boolean);
      const tagClass = user.role === "admin" ? "role-tag role-tag-admin" : user.role === "teacher" ? "role-tag" : "role-tag role-tag-student";
      area.innerHTML = `
        <a class="user-chip" href="${user.role === "admin" ? "#/quan-tri" : user.role === "teacher" ? "#/giang-vien" : "#/tien-do"}" title="${window.Views.esc(tipParts.join(" · "))}">
          <span class="user-avatar ${user.role === "admin" ? "avatar-admin" : ""}">${initials}</span>
          <span class="user-meta">
            <span class="user-name">${window.Views.esc(user.name)}</span>
            <span class="${tagClass}">${roleLabel(user.role)}${user.code ? ` · ${window.Views.esc(user.code)}` : ""}</span>
          </span>
        </a>
        <button class="btn btn-ghost btn-sm" id="btnLogout">Thoát</button>`;
      document.getElementById("btnLogout").addEventListener("click", () => {
        window.Store.logout();
        onAuthChange();
        toast("Đã đăng xuất. Hẹn gặp lại!", "warn");
        if (location.hash.startsWith("#/giang-vien") || location.hash.startsWith("#/quan-tri")) location.hash = "#/";
        else rerender();
      });
      if (teacherLink) teacherLink.hidden = user.role !== "teacher";
      if (adminLink) adminLink.hidden = user.role !== "admin";
    } else {
      area.innerHTML = `
        ${cfg.allowRegistration ? '<a class="btn btn-ghost btn-sm" href="#/dang-ky">Đăng ký</a>' : ""}
        <a class="btn btn-primary btn-sm" href="#/dang-nhap">Đăng nhập</a>`;
      if (teacherLink) teacherLink.hidden = true;
      if (adminLink) adminLink.hidden = true;
    }
  }
  function onAuthChange() {
    renderUserArea();
  }

  /* ---------- Hiệu ứng xuất hiện khi cuộn ----------
   * Có cơ chế dự phòng: phần tử trong khung nhìn hiện ngay,
   * và mọi phần tử còn lại tự hiện sau 1,2s kể cả khi
   * IntersectionObserver không hoạt động (tab ẩn, trình duyệt cũ). */
  let revealFallbackTimer = null;
  function setupReveal() {
    if (revealObserver) revealObserver.disconnect();
    clearTimeout(revealFallbackTimer);
    const els = [...document.querySelectorAll(".reveal:not(.visible)")];
    els.forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 45, 300) + "ms";
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("visible");
    });
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("visible"); revealObserver.unobserve(en.target); }
        }),
        { threshold: 0.08 }
      );
      els.forEach((el) => { if (!el.classList.contains("visible")) revealObserver.observe(el); });
    }
    revealFallbackTimer = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => el.classList.add("visible"));
    }, 1200);
  }

  /* ---------- Router ---------- */
  const HOME = ["Trang chủ", "#/"];
  const ROUTES = [
    { re: /^\/?$/, nav: "home", render: () => window.Views.home() },
    { re: /^\/he-co-quan$/, nav: "systems", render: () => window.Views.systems(),
      crumb: () => [HOME, ["Hệ cơ quan"]] },
    { re: /^\/ban-do$/, nav: "map", render: () => window.MapView.render(), mount: () => window.MapView.mount(),
      crumb: () => [HOME, ["Bản đồ hệ tuần hoàn"]] },
    { re: /^\/tim-3d$/, nav: "heart3d", render: () => window.Heart3D.render(), mount: () => window.Heart3D.mount(),
      crumb: () => [HOME, ["Tim 3D"]] },
    { re: /^\/co-the-3d$/, nav: "body3d", render: () => window.Body3D.render(), mount: () => window.Body3D.mount(),
      crumb: () => [HOME, ["Cơ thể người 3D"]] },
    { re: /^\/co-quan-3d$/, nav: "organs3d", render: () => window.Organs3D.render(), mount: () => window.Organs3D.mount(),
      crumb: () => [HOME, ["Thư viện cơ quan 3D"]] },
    { re: /^\/bai-hoc$/, nav: "lessons", render: () => window.Views.lessons(), mount: () => window.Views.mountLessonsList(),
      crumb: () => [HOME, ["Bài học"]] },
    { re: /^\/bai-hoc\/([\w-]+)$/, nav: "lessons", render: (m) => window.Views.lessonDetail(m[1]), mount: (m) => window.Views.mountLesson(m[1]),
      title: (m) => { const l = window.Store.getLesson(m[1]); return l ? l.name : "Bài học"; },
      crumb: (m) => {
        const l = window.Store.getLesson(m[1]);
        if (!l) return [HOME, ["Bài học", "#/bai-hoc"], ["Không tìm thấy bài"]];
        const c = window.DATA_LESSONS.chapters.find((x) => x.id === l.chapterId);
        return [HOME, ["Bài học", "#/bai-hoc"], [c ? c.title.split("·")[1].trim() : "Chương"], [l.name]];
      } },
    { re: /^\/luyen-tap$/, nav: "practice", render: () => window.Quiz.renderList(),
      crumb: () => [HOME, ["Luyện tập"]] },
    { re: /^\/flashcard$/, nav: "flashcard", render: () => window.Flashcards.render(), mount: () => window.Flashcards.mount(),
      title: () => "Flashcard ôn nhanh", crumb: () => [HOME, ["Flashcard"]] },
    { re: /^\/luyen-tap\/([\w-]+)$/, nav: "practice", render: (m) => window.Quiz.renderStart(m[1]), mount: () => window.Quiz.mountStart(),
      title: (m) => { const set = window.Quiz.getSet(m[1]); return set ? "Luyện tập: " + set.title : "Luyện tập"; },
      crumb: (m) => {
        const set = window.Quiz.getSet(m[1]);
        return [HOME, ["Luyện tập", "#/luyen-tap"], [set ? set.title : "Bộ câu hỏi"]];
      } },
    { re: /^\/tien-do$/, nav: "progress", render: () => window.Views.progress(), mount: () => window.Views.mountProgress(),
      crumb: () => [HOME, ["Tiến độ học tập"]] },
    { re: /^\/dang-nhap$/, nav: "", render: () => window.AuthViews.login(), mount: () => window.AuthViews.mountLogin(),
      title: () => "Đăng nhập", crumb: () => [HOME, ["Đăng nhập"]] },
    { re: /^\/dang-ky$/, nav: "", render: () => window.AuthViews.register(), mount: () => window.AuthViews.mountRegister(),
      title: () => "Đăng ký", crumb: () => [HOME, ["Đăng ký"]] },
    { re: /^\/giang-vien$/, nav: "teacher", render: () => window.AuthViews.teacher(), mount: () => window.AuthViews.mountTeacher(),
      crumb: () => [HOME, ["Khu vực giảng viên"]] },
    { re: /^\/quan-tri$/, nav: "admin", render: () => window.AdminViews.render(), mount: () => window.AdminViews.mount(),
      title: () => "Quản trị hệ thống", crumb: () => [HOME, ["Quản trị hệ thống"]] },
    { re: /^\/gioi-thieu$/, nav: "about", render: () => window.Views.about(),
      crumb: () => [HOME, ["Giới thiệu"]] },
  ];

  /* Breadcrumb + nút quay lại dùng chung mọi trang */
  function crumbsHTML(route, match) {
    if (!route.crumb) return "";
    const items = route.crumb(match);
    const esc = window.Views.esc;
    const trail = items.map(([label, href], i) => {
      const last = i === items.length - 1;
      const sep = i ? '<span class="crumb-sep" aria-hidden="true">›</span>' : "";
      return sep + (last || !href ? `<b>${esc(label)}</b>` : `<a href="${href}">${esc(label)}</a>`);
    }).join("");
    const links = items.slice(0, -1).filter((it) => it[1]);
    const fallback = links.length ? links[links.length - 1][1] : "#/";
    return `<div class="crumbs-bar">
      <button class="crumbs-back" id="crumbBack" data-fallback="${fallback}" aria-label="Quay lại trang trước">← Quay lại</button>
      <nav class="crumbs-trail" aria-label="Breadcrumb">${trail}</nav>
    </div>`;
  }
  function bindCrumbBack() {
    const btn = document.getElementById("crumbBack");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (history.length > 1) history.back();
      else location.hash = btn.dataset.fallback || "#/";
    });
  }

  function currentRoute() {
    const hash = location.hash.replace(/^#/, "") || "/";
    for (const r of ROUTES) {
      const m = hash.match(r.re);
      if (m) return { route: r, match: m };
    }
    return null;
  }

  function renderPage() {
    /* Dọn trạng thái trang cũ */
    window.Quiz.cleanup();
    if (window.Flashcards) window.Flashcards.cleanup();
    window.Illustrations3D.disposeAll();
    window.MapView.dispose();
    window.Heart3D.dispose();
    window.Body3D.dispose();
    if (window.Organs3D) window.Organs3D.dispose();
    closeNav();

    const found = currentRoute();
    if (!found) {
      app.innerHTML = `<div class="empty-state"><span class="empty-icon">🧭</span>
        <strong>404 — Trang không tồn tại.</strong> <a href="#/">Về trang chủ</a></div>`;
      setActiveNav("");
      return;
    }

    /* Bảo vệ phân quyền theo vai trò */
    const curUser = window.Store.currentUser();
    if (found.route.nav === "teacher" && (!curUser || (curUser.role !== "teacher" && curUser.role !== "admin"))) {
      app.innerHTML = `<div class="empty-state"><span class="empty-icon">🔒</span>
        <strong>403 — Không có quyền truy cập.</strong> Trang này chỉ dành cho Giảng viên. <a href="#/dang-nhap">Đăng nhập</a> hoặc <a href="#/">Về trang chủ</a></div>`;
      setActiveNav("");
      return;
    }
    if (found.route.nav === "admin" && (!curUser || curUser.role !== "admin")) {
      app.innerHTML = `<div class="empty-state"><span class="empty-icon">🛡️</span>
        <strong>403 — Không có quyền truy cập.</strong> Trang này chỉ dành cho Quản trị viên. <a href="#/dang-nhap">Đăng nhập</a> hoặc <a href="#/">Về trang chủ</a></div>`;
      setActiveNav("");
      return;
    }
    app.innerHTML = systemBannerHTML() + crumbsHTML(found.route, found.match) + found.route.render(found.match);
    bindCrumbBack();
    if (found.route.mount) found.route.mount(found.match);
    window.Illustrations3D.mountAll(app);
    setActiveNav(found.route.nav);
    setupReveal();
    /* chuyển trang nhẹ */
    app.classList.remove("page-enter");
    void app.offsetWidth;
    app.classList.add("page-enter");
    window.scrollTo({ top: 0 });
    const t = found.route.title ? found.route.title(found.match) : pageTitle(found.route.nav);
    const siteName = window.Store.getSystemConfig().siteName || "AnatomAR";
    document.title = t + " · " + siteName;
  }
  function pageTitle(navKey) {
    return {
      home: "Trang chủ", systems: "Học theo hệ cơ quan", map: "Bản đồ hệ tuần hoàn",
      heart3d: "Tim 3D", body3d: "Cơ thể người 3D", organs3d: "Thư viện cơ quan 3D", lessons: "Bài học", flashcard: "Flashcard ôn nhanh", practice: "Luyện tập", progress: "Tiến độ học tập",
      teacher: "Khu vực giảng viên", admin: "Quản trị hệ thống", about: "Giới thiệu",
    }[navKey] || "AnatomAR";
  }
  function setActiveNav(key) {
    nav.querySelectorAll("a[data-route]").forEach((a) => {
      const on = a.dataset.route === key;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  function rerender() { renderPage(); }

  /* ---------- Menu mobile ---------- */
  function closeNav() {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Mở menu");
  }
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) closeNav(); });

  /* ---------- Khởi động ---------- */
  window.addEventListener("hashchange", renderPage);
  if (window.Store.loadMockDb) window.Store.loadMockDb();
  applySystemConfig();
  renderUserArea();
  renderPage();

  return { toast, rerender, onAuthChange, applySystemConfig };
})();