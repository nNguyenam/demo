/* ============================================================
 * AnatomAR — ILLUSTRATIONS 3D: minh họa 3D cho các bài học & Hero
 * ------------------------------------------------------------
 * Chỉ sử dụng các file .glb thật do người dùng cung cấp trong
 * assets/models/ (Model GP). Không tự dựng hình học 3D giả.
 * Các bài chưa có model thật tương ứng hiển thị trạng thái
 * "Chưa có mô hình".
 * ============================================================ */

window.Illustrations3D = (function () {
  const E = window.Engine3D;
  const P = E.PAL;
  const esc = (s) => window.Views.esc(s);
  const active = new Map();

  /* ---------- Helper: dòng hạt chảy dọc đường cong (gắn lên model thật) ---------- */
  function addFlow(v, pts, opts) {
    const o = opts || {};
    const curve = E.curveOf(pts);
    const N = o.count || 30;
    const ts = Array.from({ length: N }, (_, i) => i / N);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    let stops = null;
    if (o.stops) {
      stops = o.stops.map((s) => [s[0], new THREE.Color(s[1])]);
      geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    }
    const mat = new THREE.PointsMaterial({
      size: o.size || 0.11, vertexColors: !!stops, color: new THREE.Color(o.color || P.red),
      transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    v.root.add(points);
    let playing = true;
    const vv = new THREE.Vector3(), cc = new THREE.Color();
    function colorAt(t) {
      if (!stops) return cc.set(o.color || P.red);
      let a = stops[0], b = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (t >= stops[i][0] && t <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
      }
      const k = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
      return cc.copy(a[1]).lerp(b[1], THREE.MathUtils.clamp(k, 0, 1));
    }
    v.onUpdate((t, dt) => {
      if (playing) for (let i = 0; i < N; i++) ts[i] = (ts[i] + dt * (o.speed || 0.05)) % 1;
      const pos = geo.attributes.position, col = geo.attributes.color;
      for (let i = 0; i < N; i++) {
        curve.getPoint(ts[i] % 1, vv);
        pos.setXYZ(i, vv.x, vv.y, vv.z);
        if (col) { const c = colorAt(ts[i] % 1); col.setXYZ(i, c.r, c.g, c.b); }
      }
      pos.needsUpdate = true; if (col) col.needsUpdate = true;
    });
    return { setPlaying(p) { playing = p; }, isPlaying() { return playing; } };
  }

  /* ---------- Bài "tim": dùng model .glb THẬT (heart.glb) ---------- */
  const HEART_PARTS = [
    { id: "tam-nhi-phai", num: 1, label: "Tâm nhĩ phải", color: P.blue, position: "Buồng trên bên phải tim, nhận máu từ tĩnh mạch chủ.", function: "Nhận máu nghèo oxy từ toàn cơ thể rồi đẩy xuống tâm thất phải." },
    { id: "tam-that-phai", num: 2, label: "Tâm thất phải", color: P.deepblue, position: "Buồng dưới bên phải, thành cơ mỏng hơn thất trái.", function: "Bơm máu nghèo oxy lên phổi qua động mạch phổi." },
    { id: "tam-nhi-trai", num: 3, label: "Tâm nhĩ trái", color: "#ff6b7a", position: "Buồng trên bên trái, nhận máu từ tĩnh mạch phổi.", function: "Nhận máu giàu oxy từ phổi rồi đẩy xuống tâm thất trái." },
    { id: "tam-that-trai", num: 4, label: "Tâm thất trái", color: P.deepred, position: "Buồng dưới bên trái, thành cơ dày nhất tim.", function: "Bơm máu giàu oxy đi toàn cơ thể qua động mạch chủ với áp lực cao." },
    { id: "dong-mach-chu", num: 5, label: "Động mạch chủ", color: P.red, position: "Động mạch lớn nhất, rời thất trái, quai rồi chạy xuống cơ thể.", function: "Đưa máu giàu oxy đi nuôi toàn bộ cơ quan." },
    { id: "dong-mach-phoi", num: 6, label: "Động mạch phổi", color: P.sky, position: "Rời thất phải, chia hai nhánh vào hai phổi.", function: "Đưa máu nghèo oxy lên phổi — động mạch duy nhất chở máu nghèo oxy." },
    { id: "tinh-mach-chu", num: 7, label: "Tĩnh mạch chủ", color: "#5b8cff", position: "Tĩnh mạch chủ trên và dưới, đổ về nhĩ phải.", function: "Thu máu nghèo oxy từ khắp cơ thể về tim." },
    { id: "van-tim", num: 8, label: "Van tim", color: P.amber, position: "Van ba lá, hai lá, van động mạch chủ và động mạch phổi.", function: "Van một chiều giúp máu chảy đúng hướng, không trào ngược." },
  ];

  function buildHeartReal(v, res) {
    const HD = window.DATA_HEART3D;
    const sz = res.size, cy = HD.modelCenterY || 0;
    const blobs = {};
    const parts = HEART_PARTS.map((p) => {
      const d = HD.parts.filter((x) => x.id === p.id)[0] || {};
      const an = d.anchorNorm || [0, 0, 0];
      const bn = d.blobNorm || [0.14, 0.14, 0.14];
      const pos = [an[0] * sz.x, cy + an[1] * sz.y, an[2] * sz.z];
      blobs[p.id] = E.blob(v.root, v.sphereGeo, pos, [bn[0] * sz.x, bn[1] * sz.y, bn[2] * sz.z], p.color);
      return Object.assign({}, p, { anchor: pos });
    });
    v.onUpdate((t, dt) => {
      const k = 1 - Math.pow(0.002, dt);
      Object.keys(blobs).forEach((id) => {
        const m = blobs[id].material, on = v.selected === id;
        m.opacity += ((on ? 0.5 : 0) - m.opacity) * k;
        m.emissiveIntensity += ((on ? 0.9 : 0) - m.emissiveIntensity) * k;
      });
    });
    const pts = (HD.flowNorm || []).map((f) => [f[0] * sz.x, cy + f[1] * sz.y, f[2] * sz.z]);
    const flow = pts.length > 3 ? addFlow(v, pts, {
      count: 36, speed: 0.035, size: 0.09,
      stops: [[0, P.blue], [0.3, P.blue], [0.42, P.cyan], [0.54, P.red], [1, P.red]],
    }) : null;
    return { parts, flow, real: true };
  }

  /* ---------- Bài "tuan-hoan-phoi": dùng model .glb THẬT (lungs.glb) ---------- */
  function buildLungsReal() {
    return { parts: [], flow: null, real: true };
  }

  /* ---------- Bài "tong-quan" & "tuan-hoan-he-thong": dùng cardiovascular.glb THẬT ---------- */
  function buildCVReal(v, res) {
    const M = window.Models3D;
    const defs = [
      { id: "tim", num: 1, label: "Tim · 4 buồng", color: P.red, kw: ["atrium", "ventricle", "papillary"], pin: [-0.28, -0.05],
        position: "Trung thất — các mesh Right/Left atrium & ventricle trong model.", function: "Bơm máu liên tục qua vòng phổi và vòng hệ thống." },
      { id: "dong-mach-chu", num: 2, label: "Quai động mạch chủ", color: P.deepred, kw: ["aortic arch"], pin: [0.16, 0.1],
        position: "Node “Aortic arch” — nối ĐM chủ lên và ĐM chủ xuống.", function: "Phân phối máu giàu oxy đi đầu, cổ, chi và các tạng." },
      { id: "dong-mach-phoi", num: 3, label: "Động mạch phổi", color: P.sky, kw: ["pulmonary trunk", "pulmonary artery"], pin: [-0.2, 0.16],
        position: "Node “Root of pulmonary trunk”, “Pulmonary arteries”.", function: "Đưa máu nghèo oxy từ thất phải lên phổi nhận O₂." },
      { id: "tinh-mach-chu", num: 4, label: "Tĩnh mạch chủ trên", color: P.blue, kw: ["superior vena cava"], pin: [0.3, 0.04],
        position: "Node “Superior vena cava” — đổ vào nhĩ phải.", function: "Thu máu nghèo oxy từ đầu, cổ, chi trên về tim." },
    ];
    const measured = M.anchors(v, res, defs.map((d) => ({ id: d.id, keywords: d.kw })));
    const byId = Object.fromEntries(measured.map((m) => [m.id, m.anchor]));
    const sz = res.size;
    const parts = defs.filter((d) => byId[d.id]).map((d) => {
      const a = byId[d.id];
      const off = d.pin || [0, 0];
      return Object.assign({}, d, { anchor: [a[0] + off[0] * sz.x, a[1] + off[1] * sz.y, a[2] + 0.45 * sz.z] });
    });
    M.tag(v, res, defs.map((d) => ({ id: d.id, match: [d.kw[0]] })));
    return { parts, flow: null, real: true };
  }

  /* ================= CẤU HÌNH MỖI BÀI ================= */
  const DEFS = {
    "tong-quan": {
      buildReal: buildCVReal, model: "cv",
      modelOpts: { height: 6.0, centerY: 0, roughness: 0.5 },
      title: "Hệ tuần hoàn toàn thân",
      cam: { camPos: [0, 0.5, 11.5], target: [0, 0, 0], minDist: 5, maxDist: 26 },
      legend: [[P.red, "Động mạch (giàu O₂)"], [P.blue, "Tĩnh mạch (nghèo O₂)"], [P.sky, "ĐM phổi (nghèo O₂)"], [P.rose, "TM phổi (giàu O₂)"]],
    },
    "tim": {
      buildReal: buildHeartReal, model: "heart",
      modelOpts: { height: 4.2, centerY: 0.1, opacity: 1, roughness: 0.62 },
      title: "Bốn buồng tim",
      cam: { camPos: [0.4, 0.9, 8.6], target: [0, 0.15, 0], minDist: 4, maxDist: 16 },
      legend: [[P.blue, "Nửa phải — nghèo O₂"], [P.red, "Nửa trái — giàu O₂"], [P.amber, "Van tim"]],
    },
    "he-dan-truyen": {
      missing: true,
      title: "Hệ dẫn truyền tim",
      missingText: "Chưa có mô hình 3D thật cho hệ dẫn truyền tim (nút SA, nút AV, bó His, mạng Purkinje).",
    },
    "dong-mach": {
      missing: true,
      title: "Thành động mạch",
      missingText: "Chưa có mô hình 3D thật cho cấu tạo 3 lớp thành động mạch.",
    },
    "tinh-mach": {
      missing: true,
      title: "Tĩnh mạch & van",
      missingText: "Chưa có mô hình 3D thật cho cấu tạo tĩnh mạch và van một chiều.",
    },
    "mao-mach": {
      missing: true,
      title: "Giường mao mạch",
      missingText: "Chưa có mô hình 3D thật cho giường mao mạch và trao đổi chất.",
    },
    "mau": {
      missing: true,
      title: "Thành phần máu",
      missingText: "Chưa có mô hình 3D thật cho các thành phần máu (hồng cầu, bạch cầu, tiểu cầu, huyết tương).",
    },
    "tuan-hoan-phoi": {
      buildReal: buildLungsReal, model: "lungs",
      modelOpts: { height: 3.6, centerY: 0, roughness: 0.7 },
      title: "Phổi & khí quản",
      cam: { camPos: [0.4, 0.4, 7.6], target: [0, 0, 0], minDist: 3.5, maxDist: 16 },
      legend: [[P.cyan, "Phổi & khí quản (model .glb thật)"]],
    },
    "tuan-hoan-he-thong": {
      buildReal: buildCVReal, model: "cv",
      modelOpts: { height: 6.0, centerY: 0, roughness: 0.5 },
      title: "Vòng tuần hoàn hệ thống",
      cam: { camPos: [0, 0.5, 11.5], target: [0, 0, 0], minDist: 5, maxDist: 26 },
      legend: [[P.red, "Động mạch — giàu O₂"], [P.blue, "Tĩnh mạch — nghèo O₂"]],
    },
  };

  /* ================= HTML KHUNG MINH HỌA ================= */
  function diagramHTML(lessonId) {
    const def = DEFS[lessonId] || DEFS["tong-quan"];
    const id = DEFS[lessonId] ? lessonId : "tong-quan";
    if (def.missing) {
      return `
      <div class="ill3d ill3d-missing">
        <div class="ill3d-stage ill3d-empty-stage">
          <div class="ill3d-missing-box" role="status">
            <span class="ill3d-missing-ico" aria-hidden="true">📦</span>
            <strong>Chưa có mô hình</strong>
            <p>${esc(def.missingText)}</p>
          </div>
        </div>
        <div class="ill3d-info">
          <b>${esc(def.title)}</b>
          <span class="ill3d-hint">Đang chờ bổ sung file mô hình 3D (.glb) thật.</span>
        </div>
      </div>`;
    }
    return `
    <div class="ill3d" data-ill3d="${id}">
      <div class="ill3d-stage">
        <div class="ill3d-host"></div>
        <div class="ill3d-hotspots" aria-label="Các bộ phận trên mô hình"></div>
        <div class="ill3d-toolbar" role="toolbar" aria-label="Điều khiển mô hình 3D">
          <button class="ill3d-tool" data-act="zoomin" disabled aria-label="Phóng to" title="Phóng to">＋</button>
          <button class="ill3d-tool" data-act="zoomout" disabled aria-label="Thu nhỏ" title="Thu nhỏ">－</button>
          <button class="ill3d-tool" data-act="spin" disabled aria-pressed="true" aria-label="Tự xoay" title="Tự xoay">⟳</button>
          <button class="ill3d-tool" data-act="reset" disabled aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn">⌂</button>
          <button class="ill3d-tool" data-act="flow" disabled aria-pressed="true" aria-label="Dòng máu" title="Chạy / dừng dòng máu">⏸</button>
        </div>
        <div class="ill3d-loading" role="status"><span class="ill3d-spinner"></span><p>Đang nạp mô hình 3D thật…</p></div>
        <div class="ill3d-error" hidden><span>⚠️</span><p></p><button class="btn btn-primary btn-sm" data-act="retry">Thử lại</button></div>
        <span class="ill3d-badge">⬢ Model .glb thật</span>
      </div>
      <div class="ill3d-info" aria-live="polite">
        <b>${esc(def.title)}</b>
        <span class="ill3d-hint">Kéo để xoay, cuộn để phóng to.</span>
      </div>
      <div class="ill3d-legend">${def.legend.map((l) => `<span class="ill3d-leg"><i style="background:${l[0]}"></i>${esc(l[1])}</span>`).join("")}</div>
    </div>`;
  }

  function heroHTML(compact) {
    return `
    <div class="ill3d ill3d-hero${compact ? " ill3d-compact" : ""}" data-ill3d-hero="1">
      <div class="ill3d-stage">
        <div class="ill3d-host"></div>
        <div class="ill3d-loading" role="status"><span class="ill3d-spinner"></span><p>Đang nạp heart.glb…</p></div>
        <div class="ill3d-error" hidden><span>⚠️</span><p>Không nạp được mô hình tim 3D.</p></div>
        ${compact ? "" : '<span class="ill3d-badge">⬢ heart.glb · kéo để xoay</span>'}
      </div>
    </div>`;
  }

  /* ================= GẮN MỘT MINH HỌA ================= */
  async function mountOne(el, id, forceHeavy) {
    const def = DEFS[id] || DEFS["tong-quan"];
    if (def.missing) return;
    const host = el.querySelector(".ill3d-host");
    const loading = el.querySelector(".ill3d-loading");
    const errBox = el.querySelector(".ill3d-error");
    const info = el.querySelector(".ill3d-info");
    let v = null;
    try {
      await E.loadVendor();
      if (!el.isConnected) return;
      if (!window.Models3D) throw new Error("Thiếu module Models3D.");
      if (!forceHeavy && !window.Models3D.usable(def.model)) {
        if (loading) loading.hidden = true;
        if (errBox) {
          errBox.hidden = false;
          errBox.querySelector("p").textContent = "Mô hình toàn thân (45 MB) khá nặng trên thiết bị nhỏ/di động.";
          const retry = errBox.querySelector('[data-act="retry"]');
          if (retry) {
            retry.textContent = "Vẫn tải mô hình (45 MB)";
            retry.onclick = () => { errBox.hidden = true; if (loading) loading.hidden = false; mountOne(el, id, true); };
          }
        }
        return;
      }
      v = E.createViewer(host, Object.assign({ autoRotate: true, autoRotateSpeed: 0.5, particleCount: 70 }, def.cam));
      active.set(el, v);
      if (loading) loading.querySelector("p").textContent = "Đang tải " + window.Models3D.SPECS[def.model].url.split("/").pop() + "…";
      const modelRes = await window.Models3D.attach(v, def.model, def.modelOpts || {});
      if (!el.isConnected || v.cancelled) return;
      const badge = el.querySelector(".ill3d-badge");
      if (badge) badge.textContent = "⬢ Model .glb thật · " + window.Models3D.SPECS[def.model].url.split("/").pop();
      const res = def.buildReal(v, modelRes);
      const layer = el.querySelector(".ill3d-hotspots");
      v.setHotspots(layer, res.parts);
      if (res.parts.length) {
        info.innerHTML = `<b>${esc(def.title)}</b><span class="ill3d-hint">Bấm chấm số trên mô hình để xem tên · vị trí · chức năng.</span>`;
      }
      v.onSelect = (sel) => {
        const p = res.parts.find((x) => x.id === sel);
        if (!p) {
          info.innerHTML = `<b>${esc(def.title)}</b><span class="ill3d-hint">${res.parts.length ? "Bấm chấm số trên mô hình để xem tên · vị trí · chức năng." : "Kéo để xoay, cuộn để phóng to."}</span>`;
        } else {
          info.innerHTML = `<b style="color:${p.color}">${esc(p.label)}</b>
            <span class="ill3d-pos">📍 ${esc(p.position)}</span>
            <span class="ill3d-fn">⚙️ ${esc(p.function)}</span>`;
        }
      };
      const flowBtn = el.querySelector('[data-act="flow"]');
      el.querySelector(".ill3d-toolbar").addEventListener("click", (e) => {
        const btn = e.target.closest(".ill3d-tool"); if (!btn || btn.disabled) return;
        const act = btn.dataset.act;
        if (act === "zoomin") v.dolly(0.82);
        else if (act === "zoomout") v.dolly(1.22);
        else if (act === "reset") v.reset();
        else if (act === "spin") { v.controls.autoRotate = !v.controls.autoRotate; btn.setAttribute("aria-pressed", String(v.controls.autoRotate)); btn.classList.toggle("off", !v.controls.autoRotate); }
        else if (act === "flow" && res.flow) { const p = !res.flow.isPlaying(); res.flow.setPlaying(p); btn.textContent = p ? "⏸" : "▶"; btn.setAttribute("aria-pressed", String(p)); }
      });
      if (!res.flow && flowBtn) flowBtn.style.display = "none";
      const retryBtn = el.querySelector('[data-act="retry"]');
      if (retryBtn) retryBtn.onclick = () => { cleanup(el); window.App.rerender(); };
      el.querySelectorAll(".ill3d-tool[disabled]").forEach((b) => (b.disabled = false));
      if (loading) loading.hidden = true;
      v.ready = true;
      v.renderOnce();
      v.start();
    } catch (err) {
      if (v) { v.dispose(); active.delete(el); }
      if (loading) loading.hidden = true;
      if (errBox) { errBox.hidden = false; errBox.querySelector("p").textContent = (err && err.message) || "Không nạp được mô hình 3D."; }
    }
  }

  async function mountHero(el) {
    const host = el.querySelector(".ill3d-host");
    const loading = el.querySelector(".ill3d-loading");
    const errBox = el.querySelector(".ill3d-error");
    let v = null;
    try {
      await E.loadVendor();
      if (!el.isConnected) return;
      if (!window.Models3D) throw new Error("Thiếu module Models3D.");
      v = E.createViewer(host, { camPos: [0.5, 0.7, 7.2], target: [0, 0.1, 0], minDist: 4, maxDist: 14, autoRotate: true, autoRotateSpeed: 0.8, particleCount: 60, fov: 42 });
      active.set(el, v);
      await window.Models3D.attach(v, "heart", { height: 4.1, centerY: 0.1, opacity: 1, roughness: 0.62 });
      if (!el.isConnected || v.cancelled) return;
      if (loading) loading.hidden = true;
      v.ready = true;
      v.renderOnce();
      v.start();
    } catch (err) {
      if (v) { v.dispose(); active.delete(el); }
      if (loading) loading.hidden = true;
      if (errBox) errBox.hidden = false;
    }
  }

  function cleanup(el) {
    const v = active.get(el);
    if (v) { v.dispose(); active.delete(el); }
  }
  function mountAll(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-ill3d]").forEach((el) => { if (!active.has(el)) mountOne(el, el.dataset.ill3d); });
    scope.querySelectorAll("[data-ill3d-hero]").forEach((el) => { if (!active.has(el)) mountHero(el); });
  }
  function disposeAll() { [...active.values()].forEach((v) => v.dispose()); active.clear(); }

  return { diagramHTML, heroHTML, mountAll, disposeAll, DEFS };
})();
