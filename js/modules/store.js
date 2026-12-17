/* ============================================================
 * AnatomAR — STORE: lưu trữ phía trình duyệt (localStorage)
 * ------------------------------------------------------------
 * ĐÂY LÀ DEMO: tài khoản, mật khẩu và tiến độ lưu dạng văn bản
 * localStorage của trình duyệt, KHÔNG mã hóa, KHÔNG đồng bộ
 * máy chủ. Muốn dùng thật cần backend + xác thực + băm mật khẩu.
 * ============================================================ */

window.Store = (function () {
  const KEYS = {
    users: "anatomar_users",
    session: "anatomar_session",
    progressPrefix: "anatomar_progress_",
    customQuestions: "anatomar_custom_questions",
    lessonOverrides: "anatomar_lesson_overrides",
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /* ---------- Tài khoản demo mẫu ---------- */
  function seedUsers() {
    if (localStorage.getItem(KEYS.users)) return;
    const now = Date.now();
    const day = 24 * 3600 * 1000;
    const users = [
      {
        id: "u-sv-demo",
        name: "Nguyễn Văn An",
        email: "sv@anatomar.vn",
        password: "123456",
        role: "student",
        createdAt: now - 14 * day,
      },
      {
        id: "u-gv-demo",
        name: "TS. Trần Thị Bình",
        email: "gv@anatomar.vn",
        password: "123456",
        role: "teacher",
        createdAt: now - 30 * day,
      },
    ];
    write(KEYS.users, users);
    /* Tiến độ mẫu để các màn hình của tài khoản demo không trống */
    write(KEYS.progressPrefix + "u-sv-demo", {
      readLessons: { "tong-quan": now - 6 * day, tim: now - 4 * day, "dong-mach": now - 2 * day },
      quizHistory: [
        { setId: "tong-quan", setTitle: "Tổng quan hệ tuần hoàn", correct: 11, total: 15, at: now - 5 * day, durationSec: 302 },
        { setId: "tim", setTitle: "Tim", correct: 14, total: 20, at: now - 3 * day, durationSec: 471 },
        { setId: "tim", setTitle: "Tim", correct: 17, total: 20, at: now - 1 * day, durationSec: 388 },
        { setId: "dong-mach", setTitle: "Động mạch", correct: 15, total: 20, at: now - 1 * day, durationSec: 415 },
      ],
    });
  }

  /* ---------- Phiên đăng nhập ---------- */
  function currentUser() {
    const sessionId = read(KEYS.session, null);
    if (!sessionId) return null;
    return read(KEYS.users, []).find((u) => u.id === sessionId) || null;
  }
  function login(email, password) {
    const user = read(KEYS.users, []).find(
      (u) => u.email.toLowerCase() === String(email).trim().toLowerCase()
    );
    if (!user) return { ok: false, message: "Không tìm thấy tài khoản với email này." };
    if (user.password !== password) return { ok: false, message: "Mật khẩu không đúng." };
    write(KEYS.session, user.id);
    return { ok: true, user };
  }
  function register({ name, email, password, role }) {
    const users = read(KEYS.users, []);
    const cleanEmail = String(email).trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, message: "Email này đã được đăng ký." };
    }
    const user = {
      id: "u-" + Date.now().toString(36),
      name: String(name).trim(),
      email: cleanEmail,
      password,
      role: role === "teacher" ? "teacher" : "student",
      createdAt: Date.now(),
    };
    users.push(user);
    write(KEYS.users, users);
    write(KEYS.session, user.id);
    return { ok: true, user };
  }
  function logout() {
    localStorage.removeItem(KEYS.session);
  }
  function allUsers() {
    return read(KEYS.users, []);
  }

  /* ---------- Tiến độ học tập (theo từng tài khoản) ---------- */
  function progressKey() {
    const user = currentUser();
    return KEYS.progressPrefix + (user ? user.id : "guest");
  }
  function getProgress() {
    return read(progressKey(), { readLessons: {}, quizHistory: [] });
  }
  function saveProgress(p) {
    write(progressKey(), p);
  }
  function markLessonRead(lessonId) {
    const p = getProgress();
    p.readLessons[lessonId] = Date.now();
    saveProgress(p);
  }
  function isLessonRead(lessonId) {
    return Boolean(getProgress().readLessons[lessonId]);
  }
  function addQuizResult(result) {
    const p = getProgress();
    p.quizHistory.push(result);
    /* Giữ tối đa 100 lượt gần nhất */
    if (p.quizHistory.length > 100) p.quizHistory = p.quizHistory.slice(-100);
    saveProgress(p);
  }
  function bestScore(setId) {
    const runs = getProgress().quizHistory.filter((r) => r.setId === setId);
    if (!runs.length) return null;
    return runs.reduce((best, r) => (r.correct / r.total > best.correct / best.total ? r : best));
  }
  function resetProgress() {
    saveProgress({ readLessons: {}, quizHistory: [] });
  }
  /* Đọc tiến độ của một userId bất kỳ (cho trang giảng viên demo) */
  function progressOf(userId) {
    return read(KEYS.progressPrefix + userId, { readLessons: {}, quizHistory: [] });
  }

  /* ---------- Câu hỏi giảng viên bổ sung (demo) ---------- */
  function getCustomQuestions(setId) {
    const all = read(KEYS.customQuestions, []);
    return setId ? all.filter((q) => q.setId === setId) : all;
  }
  function addCustomQuestion(setId, question) {
    const all = read(KEYS.customQuestions, []);
    const item = Object.assign({ id: "cq-" + Date.now().toString(36), setId, custom: true }, question);
    all.push(item);
    write(KEYS.customQuestions, all);
    return item;
  }
  function deleteCustomQuestion(id) {
    write(KEYS.customQuestions, read(KEYS.customQuestions, []).filter((q) => q.id !== id));
  }

  /* ---------- Chỉnh sửa mô tả bài học (demo giảng viên) ---------- */
  function getLessonOverrides() {
    return read(KEYS.lessonOverrides, {});
  }
  function setLessonOverride(lessonId, patch) {
    const all = getLessonOverrides();
    all[lessonId] = Object.assign(all[lessonId] || {}, patch);
    write(KEYS.lessonOverrides, all);
  }
  /* Bài học sau khi áp chỉnh sửa của giảng viên */
  function getLesson(lessonId) {
    const base = window.DATA_LESSONS.lessons.find((l) => l.id === lessonId);
    if (!base) return null;
    const override = getLessonOverrides()[lessonId] || {};
    return Object.assign({}, base, override);
  }
  function getAllLessons() {
    return window.DATA_LESSONS.lessons.map((l) => getLesson(l.id));
  }

  seedUsers();

  return {
    currentUser, login, register, logout, allUsers,
    getProgress, markLessonRead, isLessonRead, addQuizResult, bestScore, resetProgress, progressOf,
    getCustomQuestions, addCustomQuestion, deleteCustomQuestion,
    getLessonOverrides, setLessonOverride, getLesson, getAllLessons,
  };
})();