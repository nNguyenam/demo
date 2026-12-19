/* ============================================================
 * AnatomAR — CƠ THỂ 3D (hệ cơ Écorché & hệ xương toàn thân)
 * ------------------------------------------------------------
 * Sử dụng 2 file .glb thật do người dùng cung cấp:
 * - assets/models/myology.glb (153.8 MB, 281 mesh, 15 material)
 * - assets/models/arthrology.glb (48.4 MB, 88 mesh, 9 material)
 * Dùng THREE.Box3 tự động chuẩn hoá cả 2 model về cùng chiều cao
 * và trùng tâm gốc (0, 0, 0) để chồng khít lên nhau.
 * ============================================================ */

window.Body3D = (function () {
  const E = () => window.Engine3D;
  const MUSCLE_URL = "assets/models/myology.glb";
  const SKELETON_URL = "assets/models/arthrology.glb";

  let viewer = null;
  let musclePivot = null;
  let skelPivot = null;
  let muscleMats = [];
  let state = { mode: "both", muscleOp: 0.72 };

  function render() {
    return `
    <div class="page-head reveal">
      <span class="page-kicker">Mô hình .glb thật · Hệ cơ &amp; Xương</span>
      <h1 class="page-title">Giải phẫu cơ thể người 3D</h1>
      <p class="page-desc">Tích hợp trực tiếp 2 mô hình 3D thật do bạn cung cấp: hệ cơ toàn thân (Écorché) và hệ xương.
      Kéo để xoay, cuộn để phóng to, bật/tắt từng lớp hoặc giảm độ mờ lớp cơ để quan sát bộ xương bên trong.</p>
    </div>
    <div class="body3d-layout">
      <div class="body3d-stage reveal" id="body3dStage">
        <div class="body3d-canvas-wrap" id="body3dWrap" tabindex="0" role="application"
          aria-label="Mô hình cơ thể người 3D. Kéo để xoay, cuộn để phóng to.">
          <div class="body3d-host" id="body3dHost"></div>
          <div class="ill3d-toolbar" role="toolbar" aria-label="Điều khiển mô hình 3D">
            <button class="ill3d-tool" data-bact="zoomin" disabled aria-label="Phóng to" title="Phóng to">＋</button>
            <button class="ill3d-tool" data-bact="zoomout" disabled aria-label="Thu nhỏ" title="Thu nhỏ">－</button>
            <button class="ill3d-tool" data-bact="spin" disabled aria-pressed="true" aria-label="Tự xoay" title="Tự xoay">⟳</button>
            <button class="ill3d-tool" data-bact="reset" disabled aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn">⌂</button>
          </div>
          <div class="body3d-loading" id="body3dLoading" role="status">
            <span class="td-spinner"></span>
            <p id="body3dLoadText">Đang nạp mô hình cơ thể 3D…</p>
          </div>
          <div class="body3d-error" id="body3dError" hidden>
            <span class="td-error-ico">⚠️</span>
            <p id="body3dErrorText"></p>
            <button class="btn btn-primary btn-sm" id="body3dRetry">Thử lại</button>
          </div>
          <div class="body3d-badge">⬢ myology.glb · arthrology.glb</div>
        </div>

        <div class="body3d-controls" id="body3dControls" role="region" aria-label="Điều khiển lớp giải phẫu">
          <div class="b3-row" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span class="mf-label">Hiển thị:</span>
            <button class="btn btn-ghost btn-sm mf-btn active" data-bmode="both">🧍 Cơ + Xương</button>
            <button class="btn btn-ghost btn-sm mf-btn" data-bmode="muscle">💪 Chỉ hệ cơ</button>
            <button class="btn btn-ghost btn-sm mf-btn" data-bmode="skeleton">🦴 Chỉ hệ xương</button>
          </div>
          <div class="b3-row" style="display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap;">
            <label for="b3MuscleOp" style="font-size:0.84rem;color:var(--muted);">Độ mờ lớp cơ:</label>
            <input type="range" id="b3MuscleOp" min="15" max="100" value="72" style="flex:1;max-width:220px;" />
            <span id="b3MuscleOpOut" style="font-size:0.84rem;min-width:40px;">72%</span>
          </div>
        </div>
      </div>

      <aside class="body3d-side">
        <div class="card reveal">
          <h3 style="font-size:1rem;margin-bottom:8px;">📦 Thông tin mô hình thật</h3>
          <p class="small muted" style="line-height:1.6;margin-bottom:12px;">
            Cả hai mô hình được nạp nguyên bản từ file <code>.glb</code> bạn cung cấp, giữ nguyên texture và hình học gốc.
          </p>
          <ul class="org-facts" style="margin-bottom:14px;">
            <li><b>Hệ cơ:</b> <code>myology.glb</code> — 153.8 MB, 281 mesh, 15 material.</li>
            <li><b>Hệ xương &amp; khớp:</b> <code>arthrology.glb</code> — 48.4 MB, 88 mesh, 9 material.</li>
            <li>Tên node trong file là <code>SubTool</code> / <code>Object_n</code> (ZBrush) nên trang chỉ hiển thị lưới thật và cho phép bật/tắt lớp, không tự bịa nhãn từng cơ/xương.</li>
          </ul>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-primary btn-sm" href="#/ban-do">Bản đồ tuần hoàn 3D</a>
            <a class="btn btn-ghost btn-sm" href="#/co-quan-3d">Thư viện cơ quan 3D</a>
          </div>
        </div>
      </aside>
    </div>`;
  }

  function applyLayerState() {
    const showM = state.mode === "both" || state.mode === "muscle";
    const showS = state.mode === "both" || state.mode === "skeleton";
    if (musclePivot) musclePivot.visible = showM;
    if (skelPivot) skelPivot.visible = showS;
    const op = state.mode === "muscle" ? 1 : state.muscleOp;
    muscleMats.forEach((m) => {
      m.transparent = op < 0.99;
      m.opacity = op;
      m.depthWrite = op >= 0.98;
      m.needsUpdate = true;
    });
    if (viewer) viewer.renderOnce();
  }

  /* Chuẩn hoá model bằng THREE.Box3 về đúng chiều cao targetHeight và tâm (0,0,0) */
  function normalizeByBox3(obj, targetHeight) {
    const wrap = new THREE.Group();
    wrap.add(obj);
    wrap.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(wrap);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = targetHeight / Math.max(size.y, 0.0001);
    const pivot = new THREE.Group();
    pivot.add(wrap);
    pivot.scale.setScalar(scale);
    pivot.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    pivot.updateMatrixWorld(true);
    return pivot;
  }

  async function loadModels() {
    const host = document.getElementById("body3dHost");
    const loading = document.getElementById("body3dLoading");
    const loadText = document.getElementById("body3dLoadText");
    const errBox = document.getElementById("body3dError");
    const errText = document.getElementById("body3dErrorText");
    if (!host) return;
    if (viewer) { viewer.dispose(); viewer = null; }
    musclePivot = null;
    skelPivot = null;
    muscleMats = [];
    if (errBox) errBox.hidden = true;
    if (loading) loading.hidden = false;

    try {
      await E().loadVendor();
      if (!host.isConnected) return;
      viewer = E().createViewer(host, {
        camPos: [0, 0.35, 6.4], target: [0, 0, 0],
        minDist: 2.2, maxDist: 14, fov: 44,
        autoRotate: true, autoRotateSpeed: 0.55, particleCount: 60,
      });

      const TARGET_HEIGHT = 4.0;
      if (loadText) loadText.textContent = "Đang nạp hệ xương & khớp (arthrology.glb · 48.4 MB)…";
      const skelGltf = await E().loadGLB(SKELETON_URL);
      if (viewer.cancelled || !host.isConnected) return;

      skelPivot = normalizeByBox3(skelGltf.scene, TARGET_HEIGHT);
      skelGltf.scene.traverse((n) => {
        if (!n.isMesh) return;
        E().tuneModelMaterial(n, { opacity: 1, roughness: 0.65, metalness: 0.05 });
      });
      viewer.root.add(skelPivot);

      if (loadText) loadText.textContent = "Đang nạp hệ cơ (myology.glb · 153.8 MB)…";
      const muscleGltf = await E().loadGLB(MUSCLE_URL);
      if (viewer.cancelled || !host.isConnected) return;

      musclePivot = normalizeByBox3(muscleGltf.scene, TARGET_HEIGHT);
      muscleGltf.scene.traverse((n) => {
        if (!n.isMesh) return;
        const m = E().tuneModelMaterial(n, { opacity: state.muscleOp, roughness: 0.58, metalness: 0.04 });
        muscleMats.push(m);
      });
      viewer.root.add(musclePivot);

      applyLayerState();
      document.querySelectorAll(".ill3d-tool[disabled]").forEach((b) => (b.disabled = false));
      if (loading) loading.hidden = true;
      viewer.ready = true;
      viewer.renderOnce();
      viewer.start();
    } catch (err) {
      if (loading) loading.hidden = true;
      if (errBox) {
        errBox.hidden = false;
        if (errText) errText.textContent = (err && err.message) || "Không nạp được mô hình cơ thể 3D.";
      }
    }
  }

  function mount() {
    const stage = document.getElementById("body3dStage");
    if (!stage) return;

    stage.querySelector(".ill3d-toolbar").addEventListener("click", (e) => {
      const b = e.target.closest("[data-bact]");
      if (!b || b.disabled || !viewer) return;
      const a = b.dataset.bact;
      if (a === "zoomin") viewer.dolly(0.82);
      else if (a === "zoomout") viewer.dolly(1.22);
      else if (a === "reset") viewer.reset();
      else if (a === "spin") {
        viewer.controls.autoRotate = !viewer.controls.autoRotate;
        b.setAttribute("aria-pressed", String(viewer.controls.autoRotate));
        b.classList.toggle("off", !viewer.controls.autoRotate);
      }
    });

    stage.querySelectorAll("[data-bmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.bmode;
        stage.querySelectorAll("[data-bmode]").forEach((x) => x.classList.toggle("active", x === btn));
        applyLayerState();
      });
    });

    const opInput = document.getElementById("b3MuscleOp");
    const opOut = document.getElementById("b3MuscleOpOut");
    if (opInput) {
      opInput.addEventListener("input", () => {
        state.muscleOp = Number(opInput.value) / 100;
        if (opOut) opOut.textContent = opInput.value + "%";
        if (state.mode !== "both") {
          state.mode = "both";
          stage.querySelectorAll("[data-bmode]").forEach((x) => x.classList.toggle("active", x.dataset.bmode === "both"));
        }
        applyLayerState();
      });
    }

    const retryBtn = document.getElementById("body3dRetry");
    if (retryBtn) retryBtn.addEventListener("click", loadModels);

    loadModels();
  }

  function dispose() {
    if (viewer) { viewer.dispose(); viewer = null; }
    musclePivot = null;
    skelPivot = null;
    muscleMats = [];
  }

  return { render, mount, dispose };
})();
