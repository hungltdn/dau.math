/* The garden island (Khu vườn), natural look: replaces the plastic garden inside g3d.min.js and keeps everything the child can do there.
   Same doors as before: mount, start, stop, fly, turn, zoom, look, home, jump, touch, spot ... Places (tn, en, Ot) are unchanged, so saved gardens fit.
   Without tn.js or its pictures the old garden is used. The handling code was read back from the minified file, so its short names stay. */
(() => {
const OLD = window.makeGarden3D;
window.makeGarden3D = function(s, e) {
  if (!window.TN || !TN.ok) return OLD(s, e);
  TN.init(s.T);
  let { T: t, P: n, G: i, M: r, add: a, lathe: o, cone: c, rbox: l, col: f, SA: d, CA: p, make: u, bake: g, link: x, road: y, crisp: h } = s, m = new t.WebGLRenderer({ antialias: true, alpha: true });
  m.outputEncoding = t.sRGBEncoding, m.setClearColor(0, 0), m.toneMapping = 4, m.shadowMap.enabled = true, m.shadowMap.type = 2, m.shadowMap.autoUpdate = false;
  let v = m.domElement;
  v.className = "g3d", v.setAttribute("aria-hidden", "true");
  let L = "#a8713c", _ = "#6b4423", O = "#e6b84e", H = { hoa(b) {
    a(b, i.box, r("#7b4a28", { roughness: 0.95 }), 0, 0, 0, 44, 9, 20);
    let S = ["#ff5a8a", "#ffd23f", "#9b6bff", "#ff8a3d", "#ffffff"];
    for (let R = 0; R < 7; R++) {
      let q = new t.Group(), Z = -17 + R * 5.7, ne = R % 2 ? 5 : -4;
      q.position.set(Z, 8, ne), a(q, i.cyl, r("#49a84e"), 0, 0, 0, 0.9, 13, 0.9), a(q, i.ball, r("#6fcf5a"), 2.5, 5, 0, 3, 1, 1.6);
      for (let z = 0; z < 6; z++) {
        let Le = z * Math.PI / 3;
        a(q, i.ball, r(S[R % 5], { roughness: 0.4 }), Math.cos(Le) * 3.5, 14 + Math.sin(Le) * 3.5, 1.2, 2.6, 2.6, 1.4);
      }
      a(q, i.ball, r(R % 5 === 1 ? "#ff8a3d" : "#ffcf3a"), 0, 14, 2.2, 2.2), q.userData.a = R, b.add(q), (b.userData.flowers = b.userData.flowers || []).push(q);
    }
  }, rao(b) {
    for (let S = 0; S < 6; S++) {
      let R = -30 + S * 12;
      a(b, i.box, r(S % 2 ? "#ffffff" : "#f6ead0"), R, 0, 0, 8, 24, 4);
      let q = a(b, c(1, 1), r(S % 2 ? "#ffffff" : "#f6ead0"), R, 23, 0, 5.4, 7, 3);
    }
    [8, 17].forEach((S) => a(b, i.box, r("#e7d2a4"), 0, S, -2.4, 72, 4, 3));
  }, denlong(b) {
    n.lantern(b);
  }, xoai(b) {
    a(b, i.cyl, r(_), 0, 0, 0, 5, 26, 5), [[0, 42, 0, 19], [-14, 34, 4, 14], [14, 35, 3, 14.5], [2, 54, -3, 13]].forEach(([S, R, q, Z], ne) => a(b, i.low, r(ne % 2 ? "#4cc268" : "#34a653"), S, R, q, Z)), [[-12, 28, 14], [6, 30, 17], [16, 27, 12], [-3, 42, 18], [12, 46, 13]].forEach(([S, R, q]) => {
      let Z = a(b, i.ball, r("#ffb51f", { roughness: 0.3 }), S, R, q, 3.4, 4.8, 3.4);
      Z.rotation.z = 0.3;
    }), b.userData.sway = 0.045;
  }, chuoi(b) {
    a(b, i.cyl, r("#9cc35a"), 0, 0, 0, 5, 30, 5);
    for (let S = 0; S < 8; S++) {
      let R = new t.Group();
      R.position.y = 29, R.rotation.y = S * Math.PI / 4;
      let q = a(R, i.ball, r(S % 2 ? "#4cc25c" : "#36ab4a"), 15, 6, 0, 18, 1.7, 6);
      q.rotation.z = 0.12 - S % 3 * 0.28, b.add(R), (b.userData.leaf = b.userData.leaf || []).push(R);
    }
    for (let S = 0; S < 6; S++) {
      let R = a(b, i.ball, r("#ffd93b", { roughness: 0.4 }), 7 + Math.cos(S) * 3, 20 + S % 3 * 3, 8 + Math.sin(S) * 2, 1.9, 6, 1.9);
      R.rotation.z = 0.35;
    }
    b.userData.sway = 0.045;
  }, bunhin(b) {
    a(b, i.cyl, r(L), 0, 0, 0, 1.8, 48, 1.8);
    let S = a(b, i.cyl, r(L), -19, 33, 0, 1.6, 38, 1.6);
    S.rotation.z = -Math.PI / 2, a(b, i.box, r("#3f8fe0"), 0, 18, 0, 19, 19, 11), [-15, 15].forEach((q) => a(b, i.box, r("#3f8fe0"), q, 28.5, 0, 13, 8, 9)), a(b, i.box, r("#ffd23f"), 4, 21, 5.4, 6, 6, 1.4), [-21, 21].forEach((q) => a(b, i.ball, r(O), q, 33, 0, 4)), a(b, i.ball, r("#f6d9a0"), 0, 46, 0, 9), [-3, 3].forEach((q) => a(b, i.ball, r("#2b2b33"), q, 47, 8.3, 1.3));
    let R = a(b, i.half, r("#c0392b"), 0, 43.5, 8.2, 3, 2.4, 2);
    R.rotation.z = Math.PI, a(b, o([[0, 0], [16, 0], [16.5, 1], [8, 3], [0, 14]]), r(O, { roughness: 0.95 }), 0, 51, 0), b.userData.sway = 0.05;
  }, gieng(b) {
    for (let q = 0; q < 12; q++) {
      let Z = q * Math.PI / 6;
      [0, 1].forEach((ne) => a(b, i.box, r((q + ne) % 2 ? "#b9b3a8" : "#d3cdc1"), Math.cos(Z + ne * 0.26) * 15, ne * 8, Math.sin(Z + ne * 0.26) * 15, 8.4, 8.5, 8.4).rotation.y = -Z - ne * 0.26);
    }
    a(b, i.cyl, r("#3fb6e8", { roughness: 0.12 }), 0, 9, 0, 12.5, 1, 12.5), [-16, 16].forEach((q) => a(b, i.cyl, r(_), q, 14, 0, 1.8, 31, 1.8));
    let S = a(b, i.cyl, r(L), -17, 35, 0, 2, 34, 2);
    S.rotation.z = -Math.PI / 2, [-1, 1].forEach((q) => {
      let Z = a(b, i.box, r("#d8432f"), 0, 44, q * 8, 46, 3, 20);
      Z.rotation.x = q * 0.62;
    });
    let R = new t.Group();
    R.position.y = 35, a(R, i.cyl, r("#e9dcc0"), 0, -14, 0, 0.5, 14, 0.5), a(R, o([[0, 0], [4, 0], [5, 8], [4.2, 8], [0, 1]]), r("#c98a4b"), 0, -22, 0), b.add(R), b.userData.bucket = R;
  }, ao(b) {
    a(b, i.cyl, r("#e8cf98"), 0, -1, 0, 37, 3, 24), a(b, i.cyl, r("#36b3ea", { roughness: 0.12 }), 0, 0, 0, 32, 3, 20);
    for (let q = 0; q < 12; q++) {
      let Z = q * Math.PI / 6 + 0.2;
      a(b, i.low, r(q % 3 ? "#c9c3b8" : "#a9a398"), Math.cos(Z) * 35, 2, Math.sin(Z) * 22.5, 4 + q % 3);
    }
    [[-12, 6], [13, -5], [8, 9]].forEach(([q, Z], ne) => {
      if (a(b, i.cyl, r("#3fb35a"), q, 3, Z, 6, 0.8, 5), ne < 2) for (let z = 0; z < 6; z++) {
        let Le = a(b, i.ball, r("#ff9dc4"), q + Math.cos(z) * 2.2, 6, Z + Math.sin(z) * 2.2, 1.6, 3, 1.6);
      }
    });
    let S = new t.Group();
    a(S, i.ball, r("#ff7a1a", { roughness: 0.3 }), 0, 0, 0, 6, 3.4, 2.6);
    let R = a(S, i.cone, r("#ffb01f"), -5, 0, 0, 3.4, 6, 1.2);
    R.rotation.z = Math.PI / 2 * -1 + Math.PI, a(S, i.ball, r("#222"), 3.6, 0.9, 2.1, 0.8), b.add(S), b.userData.fish = S;
  }, dua(b) {
    n.palm(b), b.userData.leaf = b.children.filter((S) => S.isGroup);
  }, nha(b) {
    a(b, i.box, r("#f7dfae"), 0, 0, 0, 56, 28, 36);
    let S = o([[0, 30], [3, 28], [41, 2], [42, 0], [38, -1], [0, -1]], 4), R = a(b, S, r(O, { roughness: 1, flatShading: true }), 0, 29, 0, 1, 1, 0.78);
    R.rotation.y = Math.PI / 4, a(b, S, r("#ffffff"), 0, 45, 0, 0.45, 0.46, 0.36).rotation.y = Math.PI / 4, a(b, i.box, r("#8a4b22"), 0, 0, 18, 14, 20, 2.4), a(b, i.ball, r("#ffd23f"), 4, 10, 20, 1.3), [-18, 18].forEach((q) => {
      a(b, i.box, r("#8a4b22"), q, 9, 17.6, 12, 12, 2), a(b, i.box, r("#ffe98a", { emissive: "#ffcf3a", emissiveIntensity: 0.45 }), q, 10.4, 18.4, 9, 9, 2);
    }), a(b, i.box, r("#b5553a"), 17, 42, -4, 8, 18, 8), b.userData.smoke = [17, 62, -4];
  }, coixay(b) {
    a(b, o([[19, 0], [18, 3], [12, 46], [0, 46]]), r("#fff3dc")), a(b, i.box, r("#8a4b22"), 0, 0, 16, 11, 17, 4), a(b, i.box, r("#7fd3ff"), 0, 26, 12.5, 7, 8, 3), a(b, i.cone, r("#e5484d"), 0, 45, 0, 16, 20, 16);
    let S = new t.Group();
    S.position.set(0, 43, 17), a(S, i.ball, r("#ffd23f"), 0, 0, 2, 3.4);
    for (let R = 0; R < 4; R++) {
      let q = new t.Group();
      q.rotation.z = R * Math.PI / 2, a(q, i.box, r(_), 0, 0, 0, 2.4, 31, 2), a(q, i.box, r(R % 2 ? "#ff9d4d" : "#ffffff"), 5, 8, 0, 9, 21, 1.2), S.add(q);
    }
    b.add(S), b.userData.blades = S;
  } };
  function Q(b, S) {
    let R = b.userData;
    if (b.rotation.z = R.sway ? Math.sin(S * 1.5) * R.sway : 0, R.blades && (R.blades.rotation.z = -S * 1.2), R.swing && (R.swing.rotation.z = Math.sin(S * 1.8) * 0.2), R.bucket && (R.bucket.rotation.z = Math.sin(S * 1.6) * 0.14), R.flowers && R.flowers.forEach((q, Z) => q.rotation.z = Math.sin(S * 2 + Z) * 0.13), R.leaf && R.leaf.forEach((q, Z) => {
      let ne = q.userData;
      ne.x0 === void 0 && (ne.x0 = q.rotation.x, ne.z0 = q.rotation.z), q.rotation.x = ne.x0 + Math.sin(S * 2.1 + Z * 1.3) * 0.13, q.rotation.z = ne.z0 + Math.sin(S * 1.7 + Z * 0.9) * 0.16;
    }), R.sway && !R.leaf) {
      let q = 1 + Math.sin(S * 2.2) * 0.012;
      b.scale.y = b.scale.x * q;
    }
    if (R.fish) {
      let q = S % 3.4 / 1.1, Z = R.fish;
      Z.visible = q < 1, q < 1 && (Z.position.set(-16 + q * 32, 3 + Math.sin(q * Math.PI) * 20, 3), Z.rotation.z = 0.9 - q * 1.8);
    }
  }
  /* the app's own figures keep their shapes; here they get a softer skin and stand in the same light */
  let KMs = null;
  function matte(g, fig) {
    KMs = KMs || [0.82, 0.5].map((q) => { const k = s.KM.clone(); k.roughness = q; return k; });
    g.traverse((o) => { if (o.isMesh && o.material === s.KM) { o.material = KMs[fig ? 1 : 0]; o.castShadow = !fig; o.receiveShadow = !fig; } });
    return g;
  }
  let ee = {};
  function ue(b) {
    let S = b.s;
    if (ee[S]) return ee[S];
    let R = 36, q = (ne, z) => o(new t.SplineCurve(ne.map((Le) => new t.Vector2(Le[0], Le[1]))).getPoints(22).map((Le) => [Math.max(0, Le.x), Le.y]), z), Z = q(S === "tear" ? [[0, 0], [7, 0.6], [13, 4], [16, 10], [15.5, 17], [12, 25], [7, 33], [3, 39], [0, 42]] : S === "oval" ? [[0, 0], [7, 1], [12.5, 6], [15, 14], [15, 24], [12, 32], [6.5, 37], [0, 38.5]] : S === "peanut" ? [[0, 0], [7, 0.8], [13, 5], [14.5, 11], [12.5, 17], [10, 21], [11, 25], [13, 30], [12.4, 37], [7.5, 42], [0, 43.5]] : S === "kernel" ? [[0, 0], [8, 0.6], [11.5, 3], [13, 10], [15.5, 26], [14.5, 31], [9, 34.5], [0, 36]] : S === "chestnut" ? [[0, 0], [10, 1], [16.5, 6], [18.5, 14], [16, 23], [9, 30], [2.6, 33], [1.4, 37], [0, 38]] : [[0, 0], [8, 0.8], [14.5, 5], [17.4, 13], [17, 21], [13, 28.5], [7, 32.5], [0, 33.8]], R);
    return ee[S] = Z;
  }
  let ie = { tear: 15, oval: 22, kernel: 21, chestnut: 14, peanut: 31, kidney: 18, kidney2: 18 }, V = { tear: 15, oval: 14.6, kernel: 14.6, chestnut: 17.6, peanut: 12.6, kidney: 12.4, kidney2: 12.4 };
  function J(b) {
    let S = new t.Group(), R = new t.Group(), q = document.createElement("canvas");
    q.width = q.height = 256;
    let Z = new t.CanvasTexture(q);
    Z.encoding = t.sRGBEncoding;
    let ne = new t.Mesh(new t.PlaneGeometry(52, 52), new t.MeshBasicMaterial({ map: Z, transparent: true, alphaTest: 0.35, side: t.DoubleSide, toneMapped: false }));
    ne.position.set(0, 25, 2), ne.rotation.x = -0.32, R.add(ne), S.add(R);
    let z = new Image();
    return z.onload = () => {
      q.getContext("2d").drawImage(z, 2, 2, 252, 252), Z.needsUpdate = true;
    }, z.src = "data:image/svg+xml," + encodeURIComponent(b.img.replace("<svg ", '<svg width="256" height="256" ')), S.userData = { b: R, fe: [], ar: [] }, S;
  }
  function K(b) {
    if (b.img) return J(b);
    let S = new t.Group(), R = new t.Group(), q = r(b.c, { roughness: 0.32 });
    if (S.add(R), /^kidney/.test(b.s)) {
      let Oe = b.s === "kidney" ? 1 : -1, Ct = new t.TorusGeometry(13, 11.6, 18, 22, 1.9), Ut = a(R, Ct, q, 0, 8.5, 0, 1, 1, 0.95);
      Ut.rotation.z = Math.PI / 2 - 0.95 + Oe * 0.18, [-0.95, 0.95].forEach((nn) => {
        let Zt = Math.PI / 2 + nn + Oe * 0.18;
        a(R, i.ball, q, Math.cos(Zt) * 13, 8.5 + Math.sin(Zt) * 13, 0, 11.6, 11.6, 11);
      });
    } else a(R, ue(b), q);
    if (b.s === "chestnut" && a(R, o([[18.7, 14.5], [16.3, 23.4], [9.2, 30.5], [2.8, 33.4], [0, 34]]), r("#c98548", { roughness: 0.5 })), b.rim) {
      let Oe = a(R, i.tor, r(b.rim), 0, 19, 0, 14.6, 19, 8);
      Oe.rotation.y = Math.PI / 2;
    }
    let Z = ie[b.s] || 18, ne = V[b.s] || 16.4, z = r("#1d1a1a", { roughness: 0.2 });
    [-1, 1].forEach((Oe) => {
      a(R, i.ball, r("#ffffff", { roughness: 0.2 }), Oe * 5.4, Z, ne - 1.4, 3.9, 4.3, 2.6), a(R, i.ball, z, Oe * 5, Z - 0.2, ne + 0.6, 2.1, 2.5, 1.2), a(R, i.ball, r("#ffffff", { emissive: "#ffffff", emissiveIntensity: 0.5 }), Oe * 5 + 0.8, Z + 0.9, ne + 1.6, 0.7), a(R, i.ball, r("#ff8fa8"), Oe * 10, Z - 4.6, ne - 3.8, 2.5, 1.7, 1);
    });
    let Le = a(R, i.half, z, 0, Z - 4.4, ne - 0.2, 2.9, 2.6, 2.2);
    Le.rotation.z = Math.PI;
    let Ve = [-1, 1].map((Oe) => a(S, i.ball, r(b.c, { roughness: 0.5 }), Oe * 6.4, 1.6, 3, 4.6, 2.8, 6)), rt = [-1, 1].map((Oe) => {
      let Ct = new t.Group();
      Ct.position.set(Oe * (ne > 14 ? 14.5 : 12), Z - 6, 2);
      let Ut = a(Ct, i.ball, q, Oe * 3.5, -1.4, 0, 5, 2.6, 2.6);
      return Ut.rotation.z = Oe * -0.5, R.add(Ct), Ct;
    }), gt = new t.Box3().setFromObject(R).max.y, ot = new t.Group();
    return ot.position.set(1, gt - 4, 0), ot.rotation.z = -0.2, s.HAT[s.th()](ot), R.add(ot), S.userData = { b: R, fe: Ve, ar: rt }, matte(x(g(S)), 1);
  }
  let X = "", ce = null, Me = new t.PerspectiveCamera(42, 1, 8, 6e3), Re = null, De = 0, Ce = 0, nt = false, He = 0, pe = 0, Tt = [], mt = [], ct = [], je = [], Dt = [], vt = [], dt = [], ve = null, Pe = 0, Ie = 0, Ze = Math.min(2, window.devicePixelRatio || 1), ze = null, N = /* @__PURE__ */ new WeakMap(), I = -1, fe = null, ye = true, ke = 3.6, qe = (b) => (b - 50) * ke, Nt = (b) => (b - 70) * ke, yt = (b) => b / ke + 50, U = (b) => b / ke + 70, Te = 640, Ae = (b, S, R) => (R = Math.max(0, Math.min(1, (R - b) / (S - b))), R * R * (3 - 2 * R)), Ye = (b, S, R) => Math.max(S, Math.min(R, b)), de = (b, S, R) => new t.CatmullRomCurve3(b.map((q) => new t.Vector3(q[0], 0, q[1])), !!R).getSpacedPoints(S).map((q) => [q.x, q.z]), lt = de([[-70, -700], [-60, -560], [-150, -420], [-50, -310], [100, -245], [200, -130], [232, 20], [255, 150]], 70), ht = [268, 190, 128, 104], cn = (b, S, R, q, Z) => Math.exp(-((b - R) * (b - R) + (S - q) * (S - q)) / (2 * Z * Z));
  function en(b, S) {
    let R = 1e9;
    for (let Z = 0; Z < lt.length; Z++) {
      let ne = b - lt[Z][0], z = S - lt[Z][1], Le = ne * ne + z * z;
      Le < R && (R = Le);
    }
    R = Math.sqrt(R) - 20;
    let q = (Math.hypot((b - ht[0]) / ht[2], (S - ht[1]) / ht[3]) - 1) * ht[3];
    return Math.min(R, q);
  }
  let Ot = (b, S) => Te * (1 + 0.05 * Math.sin(Math.atan2(S, b) * 5 + 1) + 0.035 * Math.sin(Math.atan2(S, b) * 9 + 2));
  function xn(b, S) {
    let R = 84 * cn(b, S, -385, 235, 112) / 13, q = Math.floor(R);
    return R < 0.6 ? 0 : (q + Ae(0.72, 0.97, R - q)) * 13 * Ae(0.6, 1, R);
  }
  function tn(b, S) {
    let R = Math.hypot(b, S), q = en(b, S), Z = Ot(b, S) - R, ne = Ae(200, 330, R) * (7 + 6 * Math.sin(b * 0.017 + 1) * Math.sin(S * 0.019) + 4 * Math.sin(b * 0.041 + S * 0.03));
    return ne += 112 * cn(b, S, -345, -265, 105) + 92 * cn(b, S, 395, -350, 95) + xn(b, S), ne *= Ae(4, 80, q) * Ae(0, 130, Z), ne += 1.5, q < 16 && (ne = Math.min(ne, -13 + 14.5 * Ae(-6, 16, q))), Z < 46 && (ne = Math.min(ne, -34 + 35.5 * Ae(-60, 46, Z))), ne;
  }
  let Li = h(new t.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })), xi = s.KM.clone(), vi = { low: new t.IcosahedronGeometry(1, 2), ball: new t.SphereGeometry(1, 10, 8), cyl: new t.CylinderGeometry(1, 1, 1, 9) };
  vi.cyl.translate(0, 0.5, 0);
  let ri = (b) => {
    let S = {};
    for (let R in vi) S[R] = i[R], i[R] = vi[R];
    try {
      return b();
    } finally {
      Object.assign(i, S);
    }
  }, mn = (b, S, R, q) => {
    let Z = ri(() => u(b + "_l", S));
    Z.position.set(0, 0, 0), Z.updateMatrixWorld(true);
    let ne = new t.Matrix4(), z = new t.Quaternion(), Le = new t.Vector3(0, 1, 0), Ve = new t.Color();
    Z.traverse((rt) => {
      if (!rt.isMesh) return;
      let gt = new t.InstancedMesh(rt.geometry, q ? xi : rt.material, R.length);
      R.forEach((ot, Oe) => {
        let Ct = ot[2] || 1;
        ne.compose(new t.Vector3(ot[0], (ot[4] === void 0 ? tn(ot[0], ot[1]) : ot[4]) - 0.6, ot[1]), z.setFromAxisAngle(Le, ot[3] || 0), new t.Vector3(Ct, Ct, Ct)).multiply(rt.matrixWorld), gt.setMatrixAt(Oe, ne), q && gt.setColorAt(Oe, Ve.copy(f(q(Oe))));
      }), gt.frustumCulled = false, ce.add(gt);
    });
  }, wt = (b, S, R, q, Z, ne) => (b.position.set(S, ne === void 0 ? tn(S, R) - 0.6 : ne, R), b.scale.setScalar(q || 1), b.rotation.y = Z || 0, ce.add(b), b), bn = { flower(b) {
    a(b, new t.CylinderGeometry(0.7, 0.7, 9, 5), r("#4bab4c"), 0, 4.5, 0);
    let S = r("#ffffff", { roughness: 0.45 });
    for (let R = 0; R < 5; R++) a(b, i.peb, S, Math.cos(R * 1.257) * 2.6, 10.5, Math.sin(R * 1.257) * 2.6, 2.3, 2, 2.3);
  }, tulip(b) {
    a(b, new t.CylinderGeometry(0.8, 0.8, 12, 5), r("#4bab4c"), 0, 6, 0), a(b, i.peb, r("#5fc458"), 2.6, 5, 0, 1, 5, 2);
    let S = r("#ffffff", { roughness: 0.4 });
    a(b, i.peb, S, 0, 14, 0, 3.8, 5, 3.8), [0, 1, 2].forEach((R) => a(b, i.cone, S, Math.cos(R * 2.1) * 2, 16, Math.sin(R * 2.1) * 2, 1.7, 5, 1.7));
  }, grass(b) {
    [-2.4, 0, 2.4].forEach((S, R) => {
      let q = a(b, new t.ConeGeometry(1.1, 8 + R % 2 * 4, 4), r("#4aa63a"), S, 4, 0);
      q.rotation.z = -S * 0.1;
    });
  }, pad(b) {
    a(b, i.cyl, r("#3fb35a"), 0, 0, 0, 8, 0.9, 7), a(b, i.cyl, r("#58c96e"), 0, 0.5, 0, 6, 0.6, 5);
  }, lotus(b) {
    for (let S = 0; S < 8; S++) {
      let R = S * Math.PI / 4;
      a(b, i.peb, r(S % 2 ? "#ff9dc4" : "#ffc4dc"), Math.cos(R) * 3.4, 4, Math.sin(R) * 3.4, 2, 4.4, 2).rotation.set(Math.sin(R) * 0.5, 0, -Math.cos(R) * 0.5);
    }
    a(b, i.peb, r("#ffd23f"), 0, 4, 0, 2.2, 2.6, 2.2);
  }, duck(b) {
    let S = r("#ffffff", { roughness: 0.5 });
    a(b, i.ball, S, 0, 4, 0, 8, 5.4, 5.4);
    let R = a(b, i.cone, S, -7, 5, 0, 3, 7, 3);
    R.rotation.z = 0.9, a(b, i.ball, S, 6, 11, 0, 4.2), a(b, i.ball, r("#ff9a1f"), 10.4, 10.4, 0, 2.6, 1.2, 1.8), [-1, 1].forEach((q) => {
      a(b, i.ball, r("#222"), 7.8, 12.2, q * 3, 0.8), a(b, i.ball, r("#f0f0f0"), -1, 6, q * 4.4, 5, 3, 1.6);
    });
  }, sheep(b) {
    let S = r("#fffaf0", { roughness: 1 });
    [[0, 15, 0, 11], [-8, 14, 0, 8.5], [8, 15, 0, 8.5], [0, 21, 0, 8], [-4, 16, 6, 8], [4, 16, -6, 8], [4, 16, 6, 8], [-4, 16, -6, 8]].forEach((R) => a(b, i.low, S, R[0], R[1], R[2], R[3])), a(b, i.ball, r("#4b3f45"), 17, 19, 0, 6, 6.6, 5.4), a(b, i.low, S, 15, 25, 0, 5), [-1, 1].forEach((R) => {
      let q = a(b, i.ball, r("#4b3f45"), 15, 20, R * 6.4, 1.8, 1.5, 3.6);
      q.rotation.x = R * 0.4, a(b, i.ball, r("#fff"), 21, 21, R * 2.6, 1.7), a(b, i.ball, r("#111"), 22.2, 21, R * 2.7, 0.9), [-6, 7].forEach((Z) => a(b, i.cyl, r("#4b3f45"), Z, 0, R * 5, 1.9, 9, 1.9));
    });
  }, balloon(b) {
    let S = ["#ff5a5f", "#ffd23f", "#4db4ff", "#ffffff"], R = [[0, -34], [7, -32], [24, -10], [31, 10], [29, 24], [18, 38], [0, 43]].map((Z) => new t.Vector2(Z[0], Z[1])), q = new t.SplineCurve(R).getPoints(14).map((Z) => new t.Vector2(Math.max(0, Z.x), Z.y));
    for (let Z = 0; Z < 8; Z++) a(b, new t.LatheGeometry(q, 4, Z * Math.PI / 4, Math.PI / 4), r(S[Z % 4], { roughness: 0.5 }), 0, 62, 0);
    a(b, i.box, r("#b5702f"), 0, 0, 0, 15, 12, 15), a(b, i.box, r("#e0a562"), 0, 11, 0, 17, 3, 17), [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach((Z) => a(b, i.cyl, r("#7a4a22"), Z[0], 12, Z[1], 0.6, 18, 0.6));
  }, pier(b) {
    for (let S = 0; S < 9; S++) a(b, i.box, r(S % 2 ? "#c98a4b" : "#dba268"), 0, 6, S * 9, 26, 3, 8);
    [0, 34, 70].forEach((S) => [-13, 13].forEach((R) => a(b, i.cyl, r("#7a4a22"), R, -12, S, 2, 28, 2)));
  }, gate(b) {
    [-44, 44].forEach((S) => {
      a(b, i.box, r("#f4dfb2"), S, 0, 0, 17, 8, 17), a(b, i.cyl, r("#d8432f"), S, 6, 0, 6, 62, 6);
    }), a(b, i.box, r("#d8432f"), 0, 58, 0, 112, 8, 10), a(b, i.box, r("#b5702f"), 0, 67, 0, 128, 5, 26), a(b, i.cone, r("#e08a2e"), 0, 71, 0, 70, 22, 24);
    for (let S = 0; S < 7; S++) a(b, i.ball, r(["#ffd23f", "#ff6b8a", "#4db4ff", "#8be36b"][S % 4]), -33 + S * 11, 52 - Math.sin((S + 0.5) / 7 * Math.PI) * 8, 8, 3.4);
  }, big(b) {
    for (let R = 0; R < 5; R++) a(b, i.cone, r("#7a4b28"), Math.cos(R * 1.26) * 9, -2, Math.sin(R * 1.26) * 9, 8, 20, 8).rotation.set(-Math.sin(R * 1.26) * 0.4, 0, Math.cos(R * 1.26) * 0.4);
    a(b, i.cyl, r("#8a5730"), 0, 0, 0, 10, 58, 10);
    let S = a(b, i.cyl, r("#8a5730"), 0, 46, 0, 4, 46, 4);
    S.rotation.z = -1.25, [[0, 84, 0, 34], [-28, 70, 6, 25], [30, 72, 2, 27], [2, 72, 26, 25], [-4, 76, -26, 24], [10, 104, 0, 23], [-16, 98, 8, 20]].forEach((R, q) => a(b, i.low, r(["#3fae5c", "#58c46a", "#2f9a4e"][q % 3]), R[0], R[1], R[2], R[3]));
    for (let R = 0; R < 22; R++) a(b, i.peb, r(R % 2 ? "#ff9dc4" : "#ffe07a"), Math.cos(R * 2.4) * (24 + R % 5 * 6), 66 + R % 7 * 7, Math.sin(R * 2.4) * (24 + R % 4 * 5), 2.8);
  }, swing(b) {
    let S = new t.Group();
    S.position.set(38, 57, 0), [-6, 6].forEach((R) => a(S, i.cyl, r("#e9dcc0"), 0, -40, R, 0.7, 40, 0.7)), a(S, i.box, r("#ff7a4d"), 0, -43, 0, 9, 3, 18), b.add(S), b.userData.swing = S;
  }, boat(b) {
    n.boat(b);
  }, palms(b) {
    n.palm(b);
  }, fruit(b) {
    n.fruit(b);
  }, bamboo(b) {
    n.bamboo(b);
  }, rock(b) {
    a(b, i.low, r("#b9b6c2", { flatShading: true }), 0, 3, 0, 11, 8, 9), a(b, i.low, r("#cfccd6", { flatShading: true }), 9, 2, 4, 6, 5, 6);
  }, ricep(b) {
    for (let S = 0; S < 4; S++) {
      let R = S * 1.7;
      a(b, new t.ConeGeometry(1.3, 13, 4), r(S % 2 ? "#e5c23c" : "#a9cf4a"), Math.cos(R) * 2.6, 6, Math.sin(R) * 2.6).rotation.set(Math.sin(R) * 0.25, 0, -Math.cos(R) * 0.25);
    }
    a(b, i.peb, r("#ffd95a"), 0, 13, 0, 2.8, 2, 2.8);
  } }, _e = { x: 0, z: 26, yaw: 0, d: 470 }, _t = { x: 0, z: 26, yaw: 0, d: 470 }, Pn = 0, Hn = 0, tr = 0, P = null, W = null, j = (b) => 0.36 + 0.5 * Ae(190, 1150, b) + 0.42 * Ae(1150, maxD(), b), maxD = () => Math.max(1500, 1420 / (2 * Math.tan(Me.fov * Math.PI / 360) * Math.min(1, Me.aspect)));
  function te() {
    let b = j(_e.d), S = Math.max(0, tn(_e.x, _e.z)) * 0.8 + 12, R = _e.x + Math.sin(_e.yaw) * Math.cos(b) * _e.d, q = _e.z + Math.cos(_e.yaw) * Math.cos(b) * _e.d, Z = S + Math.sin(b) * _e.d;
    Z = Math.max(Z, tn(R, q) + 26), Me.position.set(R, Z, q), Me.lookAt(_e.x, S + _e.d * 0.045, _e.z), Me.updateMatrixWorld();
  }
  let Be = new t.Vector3(), At = (b, S, R) => (Be.set(b, S, R).project(Me), [(Be.x + 1) / 2 * De, (1 - Be.y) / 2 * Ce, Be.z]);
  function Xe(b, S) {
    Be.set(b / De * 2 - 1, 1 - S / Ce * 2, 0.5).unproject(Me).sub(Me.position).normalize(), Be.y > -0.03 && (Be.y = -0.03);
    let R = Be.clone(), q = Me.position, Z = 0, ne = 0;
    for (let z = 0; z < 5; z++) ne = Math.min(1700, (Z - q.y) / R.y), Z = Math.max(0, tn(q.x + R.x * ne, q.z + R.z * ne));
    return [q.x + R.x * ne, q.z + R.z * ne];
  }
  let St = (b) => {
    let S = Math.hypot(b.x, b.z), R = Te * 0.94;
    S > R && (b.x *= R / S, b.z *= R / S);
  };
  /* ================= the island, natural look ================= */
  const L4 = TN.Leaves, P4 = TN.Parts, KD = TN.kinds, NEW = {}, MAPN = TN.light ? 193 : 257, WR = 800;
  /* paths: [points, half width] */
  const RING = de([[0, 205], [-150, 190], [-245, 70], [-235, -100], [-130, -190], [10, -190], [112, -150], [160, -50], [150, 70], [100, 165]], 110, 1),
    PATHS = [[RING, 11], [de([[0, 205], [6, 300], [-10, 420], [4, 560]], 60), 13], [de([[112, -150], [124, -152]], 4), 9], [de([[190, -207], [260, -262], [330, -255], [372, -300], [392, -340]], 60), 9], [de([[-235, -100], [-285, -150], [-330, -180], [-350, -250]], 50), 9], [de([[-245, 70], [-300, 120], [-320, 170]], 30), 8], [de([[150, 70], [165, 120], [172, 150]], 20), 9]];
  function pathD(x, z) { let r = 1e9; for (const [L, w] of PATHS) { let q = 1e9; for (let i = 0; i < L.length; i++) { const dx = x - L[i][0], dz = z - L[i][1], e = dx * dx + dz * dz; if (e < q) q = e; } r = Math.min(r, Math.sqrt(q) - w); } return r; }
  let mapTex = null, TM = null, uC = { value: null }, uMap = { value: null }, grass = null, blobs = null, shT = 0, dirty = 2, uSn = { value: null }, snowAt = [];
  const GL = `uniform sampler2D uMap,uCo;vec2 mUV(vec2 p){return ((p+${WR}.)/${2 * WR}.*${MAPN - 1}.+.5)/${MAPN}.;}
vec4 lay(vec2 p){vec2 u=mUV(p);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(-40.,60.,-60.,60.);return texture2D(uMap,u);}
`, SNW = `uniform sampler2D uSn;float drift(vec2 p,float w,float w2){vec2 u=p/1240.+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return texture2D(uSn,u).r*1.25+(w2-.5)*.30+(w-.5)*.10;}
`, GC = `vec3 grassCol(vec2 p,out float dry){float a=texture2D(uG2,p/870.).r,b=texture2D(uG2,p/210.+.37).r;vec3 c=mix(vec3(.80,.86,.82),vec3(1.02,1.02,.95),smoothstep(.25,.6,a*.5+b*.5));c=mix(c,vec3(1.20,1.13,1.04),smoothstep(.5,.85,b)*.75);dry=smoothstep(.6,.92,a);return c*vec3(1.08,.98,1.)*mix(vec3(1.),vec3(1.12,1.02,.9),dry);}
float terr(vec2 p){vec2 q=p-vec2(-385.,235.);return 84.*exp(-dot(q,q)/25088.)/13.;}
`;
  function mats() {
    if (TM) return TM; const { COMMON, END, WIND } = TN.glsl, u = { uMap, uC, uSn }, soft = TN.light ? {} : { SOFT: 1 };
    TM = {};
    TM.ground = TN.mat({ u, d: soft, v: `varying vec3 vN,vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`, f: `varying vec3 vN,vW;${COMMON}${GL}${GC}${SNW}
void main(){vec2 p=vW.xz;vec4 m=lay(p);float cd=length(cameraPosition-vW);
 vec4 a=texture2D(uG1,p/46.),a2=texture2D(uG1,vec2(p.y,-p.x)/131.+.21);float w=texture2D(uG2,p/88.).r,w2=texture2D(uG2,p/330.+.6).r;
 vec3 n=normalize(vN);float dry;vec3 mc=grassCol(p,dry);vec3 lawn=pow(texture2D(uCo,p/176.).rgb,vec3(2.2)),lawn2=pow(texture2D(uCo,vec2(p.y,-p.x)/251.+.3).rgb,vec3(2.2));
 lawn=mix(lawn,lawn2,smoothstep(.42,.58,w2)*.85);float yard=1.-smoothstep(120.,215.,length((p-vec2(5.,10.))*vec2(1.,1.1)));lawn=mix(lawn,vec3(.104,.252,.036),mix(.60,.74,yard));vec3 g=lawn*mc*1.2;float tf=clamp(lawn.g*2.6,0.,1.);
 float bh=tf*1.5;
 /* trodden path: bare earth, pebbles, worn grass beside it */
 float e=m.a+(w-.5)*8.+(tf-.5)*2.5;float pa=1.-smoothstep(-2.4,1.4,e);
 vec3 so=mix(${TN.hx('#94693d')},${TN.hx('#d2a56c')},smoothstep(.1,.5,a.g*.6+a2.g*.4));so=mix(so,${TN.hx('#cdb08a')}*(.6+a.g*.6),smoothstep(.56,.7,a.g)*.7);so*=(.88+.24*w2)*mix(.66,1.,smoothstep(1.5,-4.5,e));
 g*=mix(.62,1.,smoothstep(-1.,5.,e));
 vec3 c=mix(g,so,pa);bh=mix(bh,a.g*1.6,pa);
 /* rice terraces */
 float R=terr(p),st=floor(R),fr=R-st;float land=smoothstep(8.,40.,m.b)*smoothstep(4.,20.,m.g);
 if(R>.55&&land>0.){float tread=1.-smoothstep(.60,.70,fr);float edge=smoothstep(.0,.05,fr)*tread;vec3 pd=mix(${TN.hx('#8f7a3a')},${TN.hx('#c2a24a')},a.g+.2*w);pd=mix(pd,${TN.hx('#8ea24a')},smoothstep(.45,.7,w2)*.6);vec3 bank=lawn*.95;vec3 t=mix(bank,pd,R<1.?0.:edge);c=mix(c,t,(1.-pa)*smoothstep(.55,.75,R)*land);}
 /* flower field: dark tilled rows */
 vec2 q=p-vec2(300.,-198.);if(q.x>0.&&q.x<258.&&q.y>0.&&q.y<152.&&m.g>12.&&m.b>28.){float rw=abs(fract((q.y-8.)/17.+.5)-.5);float s=smoothstep(.36,.26,rw+(a.g-.5)*.12)*smoothstep(0.,14.,min(min(q.x,258.-q.x),min(q.y,152.-q.y)));c=mix(c,mix(${TN.hx('#5e452c')},${TN.hx('#94714a')},a.g),s*.85);}
 /* banks, beach, bed under water */
 float sd=min(m.b*.5,40.);float bk=1.-smoothstep(1.,8.,m.g+(w-.5)*9.);vec3 mud=mix(${TN.hx('#6f5b3d')},${TN.hx('#b8a47c')},a.g);c=mix(c,mud,bk*(1.-pa));bh=mix(bh,a.g*2.,bk);
 float be=1.-smoothstep(10.,24.,m.b+(w-.5)*20.+(tf-.5)*7.);vec3 sa=mix(${TN.hx('#d3b782')},${TN.hx('#f3e4bd')},a.b*.6+w*.4);c=mix(c,sa,be);bh=mix(bh,a.b*.7,be);
 float wet=1.-smoothstep(.4,3.2,vW.y+(w-.5)*1.2);c*=mix(vec3(1.),vec3(.60,.56,.50),wet*max(be,bk));
 if(vW.y<.2){vec3 bed=mix(${TN.hx('#a8946a')},${TN.hx('#dccb9d')},a.b*.5+a2.g*.5);bed=mix(bed,${TN.hx('#5d6b46')},smoothstep(.5,.75,w2)*.5);c=mix(c,bed,smoothstep(.2,-3.,vW.y));float ca=1.-abs(texture2D(uG2,p/70.+uT*.012).r-texture2D(uG2,p/63.-uT*.010+.5).r)*5.;c*=1.+max(ca,0.)*max(ca,0.)*.45*(1.-uNight)*exp(vW.y*.12);}
 /* steep places show stone */
 float ro=smoothstep(.80,.62,n.y+(a.a-.5)*.2)*(1.-smoothstep(.3,.6,R)*land);c=mix(c,mix(${TN.hx('#5c5d57')},${TN.hx('#b9b4a6')},a.a),ro*.8);
 /* season on the ground */
 float sno=0.;if(uSnow>0.){float d=drift(p,w,w2)*smoothstep(8.,26.,m.b)*smoothstep(1.,9.,m.g);float tip=(clamp(lawn.g*3.2,0.,1.)-.45)*.13*(1.-pa);sno=smoothstep(.34,.40,d-tip)*uSnow;float th=smoothstep(.34,.82,d);
  c*=1.-.30*smoothstep(.18,.36,d)*(1.-sno);vec3 sn=mix(vec3(.50,.64,.86),vec3(.90,.94,.99),smoothstep(.05,.75,th));c=mix(c,sn,sno*.97);bh*=1.-sno;n=bump(n,vW,(1.-(1.-th)*(1.-th))*9.*sno);}
 if(uPetal.r+uPetal.g>.01){float s=smoothstep(.5,.62,w2*.6+w*.4)*smoothstep(.62,.7,a.r)*(1.-wet);c=mix(c,uPetal*(.7+.4*a2.r),s*.85);}
 n=bump(n,vW,bh*FOOT(p/46.)*.8);
 float nl=max(dot(n,uSun),0.),sh=shade(vW+vec3(0.,.6,0.)+normalize(vN)*1.2)*cloudSh(p);
 vec3 o=c*(uSunC*nl*sh+amb(n)*(.72+.28*sh));vec3 v=normalize(cameraPosition-vW);o+=c*vec3(1.,1.1,.4)*uSunC*sh*(1.-pa)*(1.-be)*.12*pow(clamp(dot(-v,uSun)+.2,0.,1.),2.);
 gl_FragColor=vec4(airy(o,vW),1.);${END}}` });
    const water = pool => TN.mat({ u, d: Object.assign({}, soft, pool ? { POOL: 1 } : {}), p: { transparent: true, depthWrite: false }, v: `varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`, f: `varying vec3 vW;uniform sampler2D uWv;${COMMON}${GL}
void main(){vec2 p=vW.xz;vec3 E=cameraPosition-vW;float l=length(E);vec3 v=E/l;
 #ifdef POOL
 float dp=7.,sea=0.;
 #else
 vec4 m=lay(p);float dp=max(0.,-m.r),sea=smoothstep(-4.,-30.,m.b);
 #endif
 vec3 q1=texture2D(uWv,mat2(.94,.34,-.34,.94)*p/271.+uT*vec2(.005,.007)).rgb,q2=texture2D(uWv,mat2(.31,.95,-.95,.31)*p/163.+uT*vec2(-.008,.005)).rgb,q3=texture2D(uWv,mat2(.71,-.70,.70,.71)*p/67.+uT*vec2(.015,-.011)).rgb;float gust=smoothstep(.3,.75,texture2D(uG2,p/713.+uT*.003).r);float wa=q1.r,wb=q2.r,wc=q3.r;
 vec2 sl=(q1.gb-.502)*1.2+vec2(q2.b,-q2.g)*0.+vec2(q2.b-.502,.502-q2.g)*1.1+(q3.gb-.502)*.7*smoothstep(900.,200.,l);sl*=.45+.75*gust;
 vec3 n=normalize(vec3(-sl.x,1.9-.7*sea,-sl.y));n=normalize(mix(n,vec3(0.,1.,0.),smoothstep(500.,2200.,l)*.9));
 vec3 body=mix(${TN.hx('#8fbfae')},${TN.hx('#468d97')},smoothstep(.5,7.,dp));body=mix(body,${TN.hx('#33768f')},smoothstep(6.,26.,dp));float cu=q1.r*.5+q2.r*.5;body*=mix(.84+.34*smoothstep(.3,.7,cu),1.,smoothstep(500.,1500.,l)*.8);float big=texture2D(uG2,p/1500.+.1).r;body*=.92+.16*big;
 float sh=shade(vW+vec3(0.,1.,0.))*cloudSh(p);vec3 c=body*(uSunC*max(uSun.y,0.)*(.35+.65*sh)*.52+uSky*.66);
 float fr=.03+.75*pow(1.-max(dot(n,v),0.),4.5);vec3 r=reflect(-v,n);r.y=abs(r.y);c=mix(c,skyCol(r),fr);
 float sp=pow(max(dot(r,uSun),0.),220.)*2.2+pow(max(dot(r,uSun),0.),30.)*.10;c+=uSunC*sp*sh*mix(1.,.10,smoothstep(250.,1500.,l));
 float al=1.-exp(-dp*.20);al=max(al,fr)*smoothstep(0.,.5,dp+.1);
 #ifndef POOL
 float ln=dp+(wa-.5)*1.6;float f=smoothstep(1.7,1.1,ln)*smoothstep(.15,.6,ln)*(.55+.45*smoothstep(.3,.6,wc));f=max(f,smoothstep(3.4,2.9,ln)*smoothstep(2.3,2.7,ln)*smoothstep(.45,.6,wb)*.6);float ph=fract(uT*.075+big*2.);f+=sea*0.+smoothstep(.0,1.,1.-abs(ln-(9.*(1.-ph)))*1.3)*smoothstep(.38,.62,wc*.5+wa*.5)*sin(ph*3.14)*step(m.b,-2.+18.)*smoothstep(26.,12.,m.g*0.+dp+8.)*step(12.,m.g);
 vec3 fo=vec3(.95,.98,1.)*(uSunC*.27*(.4+.6*sh)+uSky*.5);c=mix(c,fo,clamp(f,0.,1.));al=max(al,clamp(f,0.,1.)*.95);
 #endif
 gl_FragColor=vec4(airy(c,vW),al);${END}}` });
    TM.water = water(false); TM.pool = water(true);
    TM.grass = TN.mat({ u, side: 2, a2c: 1, v: `varying vec2 vU;varying vec3 vC,vW;varying float vY;uniform sampler2D uG2;uniform vec3 uC;uniform float uT;uniform float uSnow;${GL}${GC}${SNW}${WIND}
void main(){vU=uv;float S=${TN.light ? '520.' : '680.'};vec2 o=vec2(instanceMatrix[3].x,instanceMatrix[3].z);vec2 q=mod(o-uC.xy,S)-S*.5+uC.xy;vec4 m=lay(q);float w=texture2D(uG2,q/88.).r,w2=texture2D(uG2,q/330.+.6).r;
 float k=(1.-smoothstep(S*.36,S*.49,length(q-uC.xy)))*smoothstep(1.,7.,m.a+(w-.5)*8.)*smoothstep(7.,13.,m.g)*smoothstep(20.,30.,m.b)*uC.z;float R=terr(q);k*=1.-smoothstep(.85,1.,R)*step(fract(R),.62);vec2 e=q-vec2(300.,-198.);if(e.x>0.&&e.x<258.&&e.y>0.&&e.y<152.)k*=.0;
 if(uSnow>0.)k*=1.-smoothstep(.38,.62,drift(q,w,w2))*.95;
 float tk=fract(sin(dot(o,vec2(12.9898,78.233)))*43758.5453);k*=step(1.-(.05+.26*smoothstep(.52,.74,w)*smoothstep(120.,200.,length(q-vec2(5.,10.)))+.45*smoothstep(16.,3.,m.a)*step(m.a,18.)+.5*smoothstep(30.,14.,m.g)),tk);k*=.62+.55*fract(tk*7.3);float dry;vC=grassCol(q,dry)*vec3(.100,.246,.032);vec3 p=mat3(instanceMatrix)*position*k;vY=clamp(position.y/9.,0.,1.);vec4 W=vec4(q.x+p.x,m.r-.5+p.y,q.y+p.z,1.);W.xyz+=wind(W.xyz,vY*vY*1.1*k);vW=W.xyz;if(k<.12)W.y-=400.;gl_Position=projectionMatrix*viewMatrix*W;}`, f: `varying vec2 vU;varying vec3 vC,vW;varying float vY;uniform sampler2D uLa;${COMMON}
void main(){vec4 t=texture2D(uLa,vU);vec2 s=vU*2048.;float l=max(0.,.5*log2(max(dot(dFdx(s),dFdx(s)),dot(dFdy(s),dFdy(s)))));float a=t.a*(1.+l*.2);a=(a-.5)/max(fwidth(a),.0001)+.5;a=min(a,smoothstep(-.02,.10,vY+(t.g-.3)*.12));if(a<.2)discard;float g=pow(t.g,2.2);vec3 c=vC*(.80+g*1.15)*mix(.86,1.12,vY);c=mix(c,c*vec3(1.18,1.08,.7),vY*.3);
 float sh=shade(vW+vec3(0.,2.,0.))*cloudSh(vW.xz);vec3 v=normalize(cameraPosition-vW);vec3 o=c*(uSunC*sh*uSun.y+amb(vec3(0.,1.,0.))*(.72+.28*sh));o+=c*vec3(1.1,1.2,.4)*uSunC*sh*vY*(.05+.32*pow(clamp(dot(-v,uSun)*.5+.5,0.,1.),3.));
 gl_FragColor=vec4(airy(o,vW),clamp(a,0.,1.));${END}}` });
    /* far limestone islands: stone with forest on every ledge */
    TM.karst = TN.mat({ v: `varying vec3 vN,vW;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`, f: `varying vec3 vN,vW;${COMMON}
void main(){vec3 n=normalize(vN);vec2 u=abs(n.x)>abs(n.z)?vW.zy:vW.xy;float r=texture2D(uG2,u*vec2(1.,.5)/210.).a,g=texture2D(uG2,vW.xz/430.+vW.y/700.).r,t=texture2D(uG2,vW.xz/64.+vW.y/90.).r;
 vec3 c=mix(${TN.hx('#3f6b34')},${TN.hx('#86a24e')},smoothstep(.25,.75,g*.6+t*.4));float ro=smoothstep(.62,.40,n.y+(r-.5)*.30+(g-.5)*.2);c=mix(c,mix(${TN.hx('#7c7b70')},${TN.hx('#c9c2ae')},r),ro*.8);
 float sa=smoothstep(8.,3.,vW.y+(g-.5)*5.);c=mix(c,${TN.hx('#e0cc9c')},sa);n=normalize(n+vec3(t-.5,0.,g-.5)*.5*(1.-sa));float nl=max(dot(n,uSun),0.);vec3 o=c*(uSunC*nl*cloudSh(vW.xz)+amb(n));
 float l=length(cameraPosition-vW);o=mix(o,uMid*.80,(1.-uNight*.4)*(1.-exp(-max(l-900.,0.)/3600.)));gl_FragColor=vec4(airy(o,vW),1.);${END}}` });
    TM.blob = TN.mat({ p: { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }, v: `varying vec2 vU;varying vec3 vC;void main(){vU=uv*2.-1.;vC=instanceColor;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`, f: `varying vec2 vU;varying vec3 vC;void main(){float d=length(vU);gl_FragColor=vec4(.05,.09,.10,vC.r*smoothstep(1.,.25,d));}` });
    return TM;
  }
  /* ---- things people built, in real materials ---- */
  const once = {}, W1 = '#9b6f43', W2 = '#7c5533', LIME = '#efe2c4';
  const mk = (k, f) => () => { const s = once[k] || (once[k] = (() => { const l = new L4(), p = new P4(), o = f(l, p) || {}; return { l: l.empty ? null : l.geo(), p: p.empty ? null : p.geo(), o }; })()); const g = TN.group({ leaf: s.l, part: s.p }, s.o.two); if (s.o.more) s.o.more(g); return g; };
  const sub = (k, f) => mk(k, f)();
  function windowBox(P, x, y, z, ry) { const c = Math.cos(ry), s = Math.sin(ry), at = (a, b) => [x + c * a + s * b, z - s * a + c * b]; let q = at(0, .2); P.box(q[0], y, q[1], 11, 12, 1.6, '#4a3827', 1, [0, ry, 0]); q = at(0, .8); P.box(q[0], y + 1.2, q[1], 8.6, 9.6, 1.2, '#f3c878', 5, [0, ry, 0], { glow: .22 }); q = at(0, 1.3); P.box(q[0], y + 1, q[1], 1, 10, 1, W2, 1, [0, ry, 0]); P.box(q[0], y + 5.4, q[1], 9, 1, 1, W2, 1, [0, ry, 0], { g: 'x' }); [-1, 1].forEach(o => { q = at(o * 8, 1.6); P.box(q[0], y, q[1], 5.6, 12, .9, '#5b7f78', 1, [0, ry + o * .35, 0]); }); }
  NEW.nha = mk('nha', (L, P) => {
    P.box(0, -2, 0, 62, 6, 42, '#a59f92', 3, [0, 0, 0], { tile: 44 }); P.box(0, 3.5, 0, 54, 27, 34, LIME, 0, [0, 0, 0], { ao: 20 });
    [[-27, 17], [27, 17], [-27, -17], [27, -17], [-9, 17.4], [9, 17.4]].forEach(p => P.box(p[0], 2, p[1], 3, 29, 3, W2, 1)); [17.4, -17.4].forEach(z => P.box(0, 28, z, 58, 3, 2.6, W2, 1)); [27.2, -27.2].forEach(x => P.box(x, 28, 0, 2.6, 3, 36, W2, 1));
    P.box(0, 4, 17.8, 13, 21, 1.6, '#8a4f2c', 1, [0, 0, 0], { tile: 40 }); P.ball(4.2, 13, 19.2, .9, .9, .9, '#e4bf57'); windowBox(P, -18, 12, 17.2, 0); windowBox(P, 18, 12, 17.2, 0); windowBox(P, 27.4, 12, 0, Math.PI / 2); windowBox(P, -27.4, 12, 0, -Math.PI / 2);
    P.box(0, -.5, 25, 17, 2.4, 8, '#b3ac9d', 3); P.box(16, 36, -4, 9, 24, 9, '#a0705a', 3, [0, 0, 0], { tile: 30 }); P.box(16, 59, -4, 11, 2.4, 11, '#8d877b', 3);
    TN.thatch(L, P, 0, 29.5, 0, 78, 56, 27, { rows: 4 });
    [-22, -12, 13, 24].forEach((x, i) => L.stand(x, 0, 23.5, .2 * i, 11, 10, .1, i % 2 ? 9 : 5, [1, .3, i % 2 ? 2 : .1])); return { more: g => g.userData.smoke = [16, 64, -4] };
  });
  NEW.coixay = () => {
    const g = sub('mill', (L, P) => {
      P.lathe([[21, -2], [20.6, 5], [19.4, 6], [17.4, 18], [14.6, 34], [13.4, 46], [0, 46]], '#efe6d0', 0, 28, null, { ao: 14 }); P.lathe([[21.8, -2], [21.4, 5.4], [20, 6]], '#a39d8f', 3, 28); P.lathe([[14.4, 44], [15, 46], [13.2, 47]], W2, 1, 28);
      P.box(0, 0, 18.4, 11, 19, 4, W2, 1, [-.09, 0, 0]); P.box(0, 1, 20, 8.4, 16, 2, '#8a4f2c', 1, [-.09, 0, 0]); windowBox(P, 0, 26, 15.6, 0);
      TN.thatch(L, P, 0, 45, 0, 36, 36, 21, { rows: 3, ridge: .06 }); P.cyl(0, 43, 12, 1.6, 1.6, 7, W2, 1, [Math.PI / 2, 0, 0]); [0, 1, 2, 3, 4].forEach(i => L.stand(Math.cos(i * 1.3 + 2) * 23, -.6, Math.sin(i * 1.3 + 2) * 23, i, 13, 11, .1, i % 2 ? 9 : 5, [1, .3, i % 2 ? 2 : .1]));
    }), S = sub('blades', (L, P) => {
      P.ball(0, 0, 1.4, 2.8, 2.8, 2.4, '#8a5a34', 1); for (let i = 0; i < 4; i++) { const m = new t.Matrix4().makeRotationZ(i * Math.PI / 2), A = (x, y, z, w, h, d, c, tx) => { const b = new t.BoxGeometry(w, h, d); b.translate(0, h / 2, 0); P.add(b, c, tx, m.clone().multiply(new t.Matrix4().makeTranslation(x, y, z)), { g: w > h ? 'x' : undefined }); }; A(0, 0, 0, 1.8, 35, 1.6, W2, 1); A(9, 9, .1, 1, 25, 1, W1, 1); for (let k = 0; k < 7; k++) A(4.6, 9 + k * 4, .1, 10, .8, .9, W1, 1); const cl = new t.PlaneBufferGeometry(8.4, 23, 3, 6), q = cl.attributes.position; for (let k = 0; k < q.count; k++) q.setZ(k, 1.1 + 1.1 * Math.cos(q.getX(k) * .34) * Math.cos(q.getY(k) * .12)); cl.translate(4.8, 21.5, 0); cl.computeVertexNormals(); P.add(cl, i % 2 ? '#e2894e' : '#f4ecd8', 6, m); }
      return { two: 1 };
    }); S.position.set(0, 43, 19); g.add(S); g.userData.blades = S; return g;
  };
  NEW.gieng = () => {
    const g = sub('well', (L, P) => {
      for (let r = 0; r < 3; r++) for (let i = 0; i < 13; i++) { const a = (i + r * .5) / 13 * 6.283; P.stone(Math.cos(a) * 14.6, r * 5.2 + 1.2, Math.sin(a) * 14.6, 4.6, 3.4, i * 3 + r, ['#a8a193', '#b9b2a4', '#908b80'][(i + r * 2) % 3], 3, 1); } P.lathe([[12.6, 0], [12.6, 15], [15, 16.6], [17, 15.6], [17, 14.4]], '#b5ae9f', 3, 26); P.cyl(0, 9.5, 0, 12.4, 12.4, .6, '#2c6f7e', 5, [0, 0, 0], 24);
      [-16, 16].forEach(x => P.box(x, 0, 0, 3.2, 44, 3.2, W2, 1)); P.cyl(-18, 36, 0, 1.7, 1.7, 36, W1, 1, [0, 0, -Math.PI / 2]); P.box(0, 43, 0, 37, 2.4, 2.4, W2, 1); TN.thatch(L, P, 0, 42, 0, 50, 34, 15, { rows: 3, ridge: .6 }); [0, 1, 2].forEach(i => L.stand(Math.cos(i * 2 + 1) * 19, -.5, Math.sin(i * 2 + 1) * 19, i, 11, 9, .1, 5, [1, .3, .1]));
    }), R = sub('bucket', (L, P) => { P.cyl(0, -15, 0, .35, .35, 15, '#c8b48a', 2); P.lathe([[0, -23], [3.8, -23], [4.8, -15], [4.2, -15], [3.4, -22]], W1, 1, 14); return { two: 1 }; }); R.position.y = 36; g.add(R); g.userData.bucket = R; return g;
  };
  NEW.rao = mk('rao', (L, P) => { for (let i = 0; i < 9; i++) { const x = -32 + i * 8, h = 22 + Math.sin(i * 7) * 1.6; const sh = new t.Shape(); sh.moveTo(-2.7, -1); sh.lineTo(2.7, -1); sh.lineTo(2.7, h - 4); sh.lineTo(0, h); sh.lineTo(-2.7, h - 4); const g = new t.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: true, bevelSize: .25, bevelThickness: .25, bevelSegments: 1 }); P.add(g, i % 3 ? '#f2eada' : '#e6dbc4', 1, P.at(x, 0, Math.sin(i * 3) * .4 - .6, 0, 0, Math.sin(i * 5) * .03), { tile: 90 }); } [6, 15].forEach(y => P.box(0, y, -1.5, 73, 2.6, 1.4, '#d8c9a8', 1)); [-26, -6, 18].forEach((x, i) => L.stand(x, -.5, 2.5, .3 * i, 12, 11, .1, 9, [1, .4, 2])); });
  NEW.hoa = mk('hoa', (L, P) => { P.box(0, 0, -9, 46, 8.5, 2, W1, 1); P.box(0, 0, 9, 46, 8.5, 2, W1, 1);[-22, 22].forEach(x => P.box(x, 0, 0, 2, 8.5, 20, W1, 1)); P.box(0, 0, 0, 43, 7, 17, '#5b4330', 3); for (let i = 0; i < 9; i++) { const x = -19 + i * 4.8; L.stand(x, 6.4, i % 2 ? 4 : -4, i * .9, 14, 15, .08, i % 3 === 1 ? 13 : 9, [1, .7, 2]); L.stand(x, 6.4, i % 2 ? 4 : -4, i * .9 + 1.57, 14, 15, .08, i % 3 === 1 ? 13 : 9, [1, .7, 2]); L.stand(x + 2, 6.4, i % 2 ? -2 : 2, i, 10, 8, .15, 5, [.9, .4, .15]); } });
  NEW.xoai = () => TN.group(KD.mango()); NEW.chuoi = () => TN.group(KD.banana()); NEW.dua = () => TN.group(KD.palm(1));
  NEW.denlong = () => { const g = sub('lampPost', (L, P) => { P.tube([[0, -1, 0], [.4, 24, 0], [0, 47, 0]], [1.7, 1.2], W2, 4, 8, { v: 1.4 }); P.tube([[0, 45, 0], [6, 48.4, 0], [14, 46.6, 0]], [1.1, .8], W2, 4, 7); P.stone(0, .4, 0, 4.4, 2.6, 3, '#a39d90', 3, 1); }), S = sub('lamp', (L, P) => { const m = P.at(0, -13, 0); const pr = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI; pr.push([Math.sin(a) * 8.6 + .4, -Math.cos(a) * 9]); } for (let i = 0; i < 12; i++) { const g2 = new t.LatheGeometry(pr.map(p => new t.Vector2(p[0], p[1])), 4, i / 12 * 6.2832, 6.2832 / 12), q = g2.attributes.position; for (let k = 0; k < q.count; k++) { const a = Math.atan2(q.getX(k), q.getZ(k)), f = 1 - .07 * Math.pow(Math.abs(Math.cos(a * 6)), 3); q.setXYZ(k, q.getX(k) * f, q.getY(k), q.getZ(k) * f); } g2.computeVertexNormals(); P.add(g2, '#dc3a2c', 6, m, { glow: .30 }); } P.cyl(0, -5.4, 0, 3.6, 3, 2, '#c9973c'); P.cyl(0, -23, 0, 3, 3.6, 2, '#c9973c'); P.cyl(0, -4, 0, .3, .3, 5, '#4a3827', 2); for (let i = 0; i < 7; i++) P.cyl(Math.cos(i) * 1, -32, Math.sin(i) * 1, .35, .5, 9.4, '#e0ae45', 2, [0, 0, 0], 5); return { two: 1 }; }); S.position.set(13.4, 46, 0); g.add(S); g.userData.swing = S; return g; };
  NEW.bunhin = mk('scare', (L, P) => {
    P.tube([[0, -1, 0], [0, 48, 0]], [1.6, 1.3], W2, 4); P.tube([[-22, 34, 0], [0, 35, 0], [22, 34, 0]], [1.2, 1.2], W2, 4); P.lathe([[11.4, 16], [10.6, 22], [8.8, 32], [6, 37], [2.6, 39]], '#4d7ca8', 6, 16);[-1, 1].forEach(s => { P.tube([[s * 5, 35, 0], [s * 12, 34.4, 0], [s * 19, 33, 0]], [4.4, 4.8], '#4d7ca8', 6, 10); }); P.box(5, 21, 9.4, 6, 6, 1, '#d9a63e', 6, [0, .3, .1]); P.box(-4, 27, 8.6, 5, 5, 1, '#b8573f', 6, [0, -.3, -.12]); P.ball(0, 46, 0, 8, 8.4, 7.6, '#dcc08a', 6);[-2.8, 2.8].forEach(x => P.ball(x, 47, 7.1, 1.1, 1.3, .7, '#2a2320')); P.tube([[-3, 43.4, 7.2], [0, 42, 7.7], [3, 43.4, 7.2]], [.45, .45], '#7a3a2a', 5, 6); P.lathe([[17.5, 53], [17, 53.8], [9, 58], [0, 64.5]], '#d3ae62', 2, 26); P.lathe([[17.5, 53], [8, 56], [0, 60]], '#a98544', 2, 26);
    for (let i = 0; i < 6; i++) { const a = i * 1.05; L.card([Math.cos(a) * 9, 12, Math.sin(a) * 9], [Math.cos(a), .2, Math.sin(a)], 0, 9, 11, 15, [Math.cos(a), .4, Math.sin(a)], [1, .4, 0]); }[-1, 1].forEach(s => [0, 1.57].forEach(a => L.card([s * 24, 31, 0], [Math.cos(a), .1, Math.sin(a)], s * -.9, 8, 10, 15, [0, .8, .5], [1, .6, 0]))); return { two: 1 };
  });
  NEW.ao = () => {
    const g = sub('pond', (L, P) => { for (let i = 0; i < 19; i++) { const a = i / 19 * 6.283; P.stone(Math.cos(a) * 35, .6, Math.sin(a) * 23, 4.6 + (i * 7 % 5) * .5, 3.4 + (i * 3 % 4) * .5, i + 2, ['#a59f92', '#8f8a7e', '#bab3a5'][i % 3], 3, 1); } P.cyl(0, -.8, 0, 35, 35, 1, '#6f6a4c', 3, [0, 0, 0], 26); P.p.forEach((v, i) => { }); [[1, 24], [2.2, 24], [4.4, 26], [5.4, 27]].forEach(([a, r], i) => { L.stand(Math.cos(a) * r * 1.22, 0, Math.sin(a) * r * .8, a, 13, 19 - i, .06, i % 2 ? 5 : 12, [1, .8, .1]); L.stand(Math.cos(a) * r * 1.22, 0, Math.sin(a) * r * .8, a + 1.5, 13, 19 - i, .06, i % 2 ? 5 : 12, [1, .8, .1]); }); }),
      wa = new t.Mesh(new t.CircleGeometry(1, 36), mats().pool); wa.geometry.rotateX(-Math.PI / 2); wa.scale.set(34, 1, 22); wa.position.y = 1.4; g.add(wa);
    [[-13, 6, .85], [13, -5, .8], [9, 9, .6]].forEach(([x, z, k], i) => { const o = TN.group(KD.lily()); o.position.set(x, 1.6, z); o.scale.setScalar(k * .8); g.add(o); if (i < 2) { const q = TN.group(KD.lotus()); q.position.set(x + 2, 1.8, z); q.scale.setScalar(1.05); g.add(q); } });
    const S = sub('fish', (L, P) => { P.ball(0, 0, 0, 6, 2.9, 2.2, '#ef7a22', 5); P.ball(1.5, .9, 0, 3.2, 2.3, 2.1, '#f7ead8', 5); P.add(new t.ConeGeometry(2.8, 5.6, 8), '#f29a3a', 5, P.at(-7.4, .3, 0, 0, 0, -Math.PI / 2, 1, 1, .3)); P.ball(3.8, .8, 1.8, .7, .7, .5, '#201a18');P.ball(3.8, .8, -1.8, .7, .7, .5, '#201a18'); }); g.add(S); g.userData.fish = S; return g;
  };
  /* scenery only */
  const SC = {
    pier: mk('pier4', (L, P) => { for (let i = 0; i < 13; i++) P.box(Math.sin(i * 5) * .7, 5.6 + Math.sin(i * 3) * .2, i * 6, 26, 2, 5.3, i % 3 ? '#a98355' : '#94704a', 1, [0, Math.sin(i * 7) * .02, 0]); [-10, 10].forEach(x => P.box(x, 3.4, 36, 2.4, 2.4, 78, W2, 1)); [0, 25, 50, 73].forEach((z, i) => [-13, 13].forEach(x => P.cyl(x, -12, z, 2, 1.7, 26 + (i * 5 + x) % 4, '#6b5138', 4))); }),
    bridge: mk('bridge4', (L, P) => { const Y = u => 6 + Math.sin(u * Math.PI) * 17; for (let i = 0; i < 19; i++) { const u = (i + .5) / 19; P.box(-50 + u * 100, Y(u), 0, 5.1, 2, 29, i % 3 ? '#a98355' : '#8f6c46', 1, [0, Math.sin(i * 7) * .02, Math.cos(u * Math.PI) * .5], { g: 'z' }); }[-13, 13].forEach(z => { const a = [], b = [], c = []; for (let i = 0; i <= 14; i++) { const u = i / 14; a.push([-50 + u * 100, Y(u) - 1.4, z]); b.push([-50 + u * 100, Y(u) + 17, z]); c.push([-50 + u * 100, Y(u) + 9, z]); } P.tube(a, [2, 2], '#7c6040', 4, 8, { v: 5 }); P.tube(b, [1.5, 1.5], '#a3ad5c', 5, 8); P.tube(c, [.9, .9], '#97a453', 5, 7); for (let i = 0; i <= 6; i++) { const u = i / 6; P.cyl(-50 + u * 100, Y(u) - 4, z, 1.7, 1.5, 24, '#8f9c4c', 5); for (const h of [6, 14]) P.cyl(-50 + u * 100, Y(u) - 4 + h, z, 1.95, 1.95, .8, '#d5d9a0', 5); } }); }),
    stall: mk('stall4', (L, P) => {
      P.box(0, 0, 0, 46, 15, 20, W1, 1, [0, 0, 0], { ao: 10 }); P.box(0, 15, 1, 50, 1.8, 24, '#8a6540', 1);[[-23, -10], [23, -10], [-23, 12], [23, 12]].forEach(p => P.cyl(p[0], 0, p[1], 1.4, 1.2, p[1] > 0 ? 40 : 47, W2, 4));
      const n = 8, W = 60; for (let i = 0; i < n; i++) { const g = new t.PlaneBufferGeometry(W / n, 38, 3, 8), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const u = q.getY(k) / 38 + .5, x = q.getX(k) / (W / n), z = 19 - u * 34; q.setXYZ(k, -W / 2 + (i + .5 + x) * W / n, 38 + u * 9 - Math.sin(u * Math.PI) * 1.8 + (u < .12 ? -(1 - u / .12) * (4.6 - 2.6 * Math.pow(Math.abs(x) * 2, 3)) : 0), z + (u < .12 ? -(.12 - u) * 20 : 0)); } g.computeVertexNormals(); P.add(g, i % 2 ? '#f2eadb' : '#c9473a', 6, null, { tile: 30 }); }
      [['#e8872a', -16], ['#d23a30', -5], ['#e7c23a', 6], ['#8fae3c', 17]].forEach(([c, x], j) => { P.lathe([[0, 0], [4.2, 0], [5.6, 4], [5.2, 4.2]], '#b98d52', 2, 12, P.at(x, 16.6, 4)); for (let i = 0; i < 9; i++) P.ball(x + Math.cos(i * 2.4) * (i ? 3 : 0), 20.6 + (i > 5 ? 1.8 : 0), 4 + Math.sin(i * 2.4) * (i ? 3 : 0), 1.9, 1.8, 1.9, c, 5, [0, 0, 0], { w: 9, h: 7 }); }); return { two: 1 };
    }),
    gate: mk('gate4', (L, P) => {
      [-44, 44].forEach(x => { P.box(x, -2, 0, 18, 9, 18, '#a7a194', 3); P.cyl(x, 6, 0, 5.4, 4.8, 60, '#9c4030', 1, [0, 0, 0], 16); P.cyl(x, 6, 0, 6.6, 6, 4, '#c9a350', 3, [0, 0, 0], 16); }); P.box(0, 56, 0, 112, 7, 8, '#8f3a2c', 1); P.box(0, 64, 0, 104, 3, 20, W2, 1);
      const g = [], n = 12; for (const s of [-1, 1]) { const pg = new t.PlaneBufferGeometry(132, 26, 154, 5), q = pg.attributes.position; for (let k = 0; k < q.count; k++) { const x = q.getX(k), u = q.getY(k) / 26 + .5; q.setXYZ(k, x, 66 + 17 * Math.pow(u, 1.35) + Math.pow(Math.abs(x) / 66, 4) * 9 * (1 - u * .4) + Math.abs(Math.sin(x * .52)) * 1.5, s * (17 - u * 16.4)); } pg.computeVertexNormals(); P.add(pg, '#b5563a', 0, null, { tile: 40 }); } P.box(0, 82, 0, 126, 4, 4, '#7c3b2a', 0);[-1, 1].forEach(s => P.tube([[s * 60, 83, 0], [s * 67, 88, 0], [s * 70, 95, 0]], [2.4, .5], '#7c3b2a', 3, 7));
      for (let i = 0; i < 7; i++) { const x = -33 + i * 11, y = 50 - Math.sin((i + .5) / 7 * Math.PI) * 7; P.cyl(x, y, 6, .2, .2, 57 - y, '#4a3827', 2, [0, 0, 0], 5); P.ball(x, y - 3, 6, 3.6, 3.8, 3.6, ['#e0b53c', '#d5503f', '#4f86b8', '#7c9c45'][i % 4], 6, [0, 0, 0], { glow: .3 }); } return { two: 1 };
    }),
    hay: mk('hay4', (L, P) => { const m = P.at(-15, 12, 0, 0, 0, -Math.PI / 2); P.add(new t.CylinderGeometry(13, 13, 30, 22, 1).translate(0, 15, 0), '#cda852', 2, m, { g: 'x', tile: 40 }); for (let i = 0; i < 6; i++) { const g = new t.TorusGeometry(2 + i * 2, .55, 4, 20); P.add(g, '#a9843a', 2, P.at(15.2, 12, 0, 0, Math.PI / 2, 0)); P.add(g, '#a9843a', 2, P.at(-15.2, 12, 0, 0, Math.PI / 2, 0)); } for (let i = 0; i < 9; i++) { const a = i * .7; L.stand(-14 + i * 3.4, -.5, 11 * (i % 2 ? 1 : -1), a, 9, 5, .2, 8, [1, .2, 0]); } }),
    light: () => {
      const g = sub('lh4', (L, P) => { const R = y => 17 - y * .125; for (let i = 0; i < 5; i++) { P.lathe([[R(i * 13), i * 13], [R(i * 13 + 13), i * 13 + 13]], i % 2 ? '#c8402f' : '#f1ebde', 0, 28, null, { ao: i ? 0 : 12 }); } P.lathe([[20, -3], [19.6, 3], [17.4, 4.6]], '#9c968a', 3, 24); P.lathe([[8.4, 64], [13.6, 65], [13.6, 67.4], [0, 67.4]], '#7d766b', 3, 26); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; P.cyl(Math.cos(a) * 12.8, 67, Math.sin(a) * 12.8, .35, .35, 6, '#4b4742', 5, [0, 0, 0], 5); } P.add(new t.TorusGeometry(12.8, .45, 5, 30), '#4b4742', 5, P.at(0, 73, 0, Math.PI / 2, 0, 0)); P.cyl(0, 67, 0, 6.6, 6.6, 11, '#ffe9ae', 5, [0, 0, 0], 16, { glow: .7 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; P.cyl(Math.cos(a) * 7, 67, Math.sin(a) * 7, .5, .5, 11.4, '#4b4742', 5, [0, 0, 0], 5); } P.lathe([[9.6, 78], [8.6, 80], [5.6, 85], [1.6, 88], [0, 89]], '#b23a2b', 5, 22); P.ball(0, 90, 0, 1.6, 1.6, 1.6, '#4b4742'); P.box(0, 3, 16, 8.6, 14, 2, '#5d4630', 1); windowBox(P, 0, 34, 12.6, 0); for (let i = 0; i < 8; i++) { const a = i * .785 + .3; P.stone(Math.cos(a) * 25, -1, Math.sin(a) * 25, 6 + i % 3 * 2, 5, i + 9, '#8f8b80', 3, 1); } });
      const E = new t.Group(); E.position.y = 73;[-1, 1].forEach(C => { const c1 = new t.ConeGeometry(11, 66, 14, 1, true), Y = new t.Mesh(c1, new t.MeshBasicMaterial({ color: 16773800, transparent: true, opacity: .2, depthWrite: false, side: 2 })); Y.rotation.z = C * Math.PI / 2; Y.position.x = C * 38; E.add(Y); }); g.add(E); g.userData.turn = E; return g;
    },
    sheep: mk('sheep4', (L, P) => { const w = '#f3ecdd'; [[0, 15, 0, 11.4], [-8, 14.4, 0, 9], [8, 15, 0, 9], [0, 19, 0, 9], [-5, 15, 5, 8], [5, 15.4, -5, 8], [5, 15.4, 5, 8], [-5, 15, -5, 8]].forEach((r, i) => P.stone(r[0], r[1], r[2], r[3], r[3] * .92, i + 1, w, 7, 2)); P.ball(17.5, 18.6, 0, 6.4, 5, 4.2, '#4a4042', 6, [0, 0, -.45]); P.stone(14.4, 23, 0, 5, 4, 3, w, 7, 2);[-1, 1].forEach(s => { P.ball(14, 20, s * 6, 1.5, 1.1, 3.4, '#4a4042', 6, [s * .5, 0, 0]); P.ball(20.4, 20.4, s * 3.1, 1.2, 1.3, .9, '#f7f3ea'); P.ball(21, 20.4, s * 3.5, .65, .8, .5, '#1b1614');[-6.5, 7].forEach(x => P.cyl(x, 0, s * 4.6, 1.5, 1.9, 9, '#4a4042', 6)); }); }),
    duck: mk('duck4', (L, P) => { const w = '#f6f1e4'; P.ball(0, 3.6, 0, 8.4, 4.8, 5, w, 7); P.ball(-7.6, 5.6, 0, 3.4, 2.2, 2.4, w, 7, [0, 0, -.7]); P.tube([[4.6, 4, 0], [6.6, 8, 0], [6.4, 11.4, 0]], [2.7, 2.2], w, 7, 9); P.ball(6.8, 12, 0, 3.4, 3.1, 3, w, 7); P.ball(10.4, 11.5, 0, 2.5, .8, 1.5, '#e58a24');[-1, 1].forEach(s => { P.ball(7.9, 12.9, s * 2.4, .6, .7, .5, '#1b1614'); P.ball(-1.6, 5.2, s * 4, 5.4, 2.8, 1.4, '#e8e0cd', 6, [0, 0, .12]); }); }),
    boat: mk('boat4', (L, P) => {
      const pos = [], I = [], n = 14, m = 8, sec = (u, v) => { const x = -25 + u * 52, w = 9.6 * Math.pow(Math.sin(Math.min(1, u * .94 + .1) * 2.9 + .12), .62), a = (v - .5) * Math.PI, keel = -3.2 - 0 + Math.pow(Math.abs(u - .45) * 1.7, 3) * 7, top = 7 + Math.pow(Math.abs(u - .4) * 1.55, 2) * 6; return [x + (u > .8 ? (u - .8) * 14 * (Math.cos(a)) : 0) * 0, top + (keel - top) * Math.pow(Math.cos(a), .7), Math.sin(a) * w]; };
      for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) pos.push(...sec(i / n, j / m)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new t.BufferGeometry(); g.setAttribute('position', new t.Float32BufferAttribute(pos, 3)); g.setIndex(I); g.computeVertexNormals(); P.add(g, '#a3432f', 1, null, { g: 'x', tile: 150 });[0, 1].forEach(s => { const r = []; for (let i = 0; i <= n; i++) r.push(sec(i / n, s)); P.tube(r, [.9, .9], '#dcbf8c', 1, 6); }); for (const x of [-12, 0, 12]) P.box(x, 4.2, 0, 4, 1.2, 15, W1, 1); P.box(-1, .6, 0, 40, 1, 11, '#8a6540', 1); P.tube([[4, 0, 0], [4.4, 28, 0], [4, 56, 0]], [1.1, .7], W2, 4); P.tube([[4, 11, 0], [-19, 12.4, 0]], [.7, .6], W2, 4);
      const sail = (x0, y0, x1, y1, x2, y2, c, bl) => { const p = [], ix = [], k = 9; for (let i = 0; i <= k; i++) for (let j = 0; j <= i; j++) { const a = i / k, b = i ? j / i : 0, u = 1 - a, v = a * (1 - b), w = a * b; p.push(x2 * u + x0 * v + x1 * w, y2 * u + y0 * v + y1 * w, bl * 27 * Math.max(0, u * v + v * w + w * u) * .8); } for (let i = 0; i < k; i++) for (let j = 0; j <= i; j++) { const a = i * (i + 1) / 2 + j, b = a + i + 1; ix.push(a, b, b + 1); if (j < i) ix.push(a, b + 1, a + 1); } const q = new t.BufferGeometry(); q.setAttribute('position', new t.Float32BufferAttribute(p, 3)); q.setIndex(ix); q.computeVertexNormals(); P.add(q, c, 6, null, { tile: 34 }); }; sail(-18, 13, 3.4, 12, 3.2, 54, '#f3ead6', 1); sail(5.4, 12, 25, 11, 4.6, 48, '#d9a247', 1); return { two: 1 };
    }),
    balloon: mk('bal4', (L, P) => {
      const C = ['#cf4b3e', '#ecc04e', '#3f86b5', '#f1ead9'], pr = [[5.4, -34], [8, -30], [18, -16], [26.6, -2], [31, 12], [29.6, 25], [23, 35], [12, 41.6], [0, 43.6]], c = new t.SplineCurve(pr.map(p => new t.Vector2(p[0], p[1]))).getPoints(22); for (let i = 0; i < 16; i++) { const g = new t.LatheGeometry(c.map(p => new t.Vector2(Math.max(0, p.x), p.y)), 6, i * Math.PI / 8, Math.PI / 8), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const x = q.getX(k), z = q.getZ(k), a = Math.atan2(x, z), f = .955 + .075 * Math.pow(Math.abs(Math.sin(a * 8)), .7); q.setXYZ(k, x * f, q.getY(k), z * f); } g.computeVertexNormals(); P.add(g, C[(i >> 1) % 4], 6, P.at(0, 62, 0), { tile: 40, glow: .04 }); }
      const w = (y, s, h, c2) => P.box(0, y, 0, s, h, s, c2, 2, [0, 0, 0], { tile: 16 }); w(0, 14, 11, '#a9763f'); w(10.4, 16, 2.2, '#7d5128'); w(-.4, 14.8, 1.4, '#7d5128'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; P.tube([[Math.cos(a) * 7.4, 12, Math.sin(a) * 7.4], [Math.cos(a) * 5.6, 29, Math.sin(a) * 5.6]], [.28, .28], '#6d5a40', 2, 4); } P.cyl(0, 21, 0, 1.5, 1.2, 4, '#77736b'); P.ball(0, 27.4, 0, 1.3, 3, 1.3, '#ffc65a', 5, [0, 0, 0], { glow: 2 }); return { two: 1 };
    }),
    swing: () => { const g = new t.Group(), S = sub('swing4', (L, P) => { [-6.5, 6.5].forEach(z => P.tube([[0, 0, z], [.3, -20, z], [0, -41, z]], [.5, .5], '#c4ad7c', 2, 6, { v: 4 })); P.box(0, -43, 0, 8, 1.8, 18, W1, 1); }); S.position.set(38, 60, 0); g.add(S); g.userData.swing = S; return g; }
  };
  function karstShape(seed, hgt) {
    const R = rndK(seed * 97 + 5), nr = TN.light ? 12 : 18, na = TN.light ? 36 : 56, pos = [], I = [], pk = []; for (let i = 0; i < 6; i++) { const a = R() * 6.283, d = i ? .16 + R() * .42 : .08; pk.push([Math.cos(a) * d * 1.35, Math.sin(a) * d * .7, .12 + R() * .16, i ? .42 + R() * .42 : 1]); }
    const H = (x, z) => { let h = 0; for (const [a, b, s, k] of pk) { const d = Math.hypot(x - a, z - b), t = Math.atan2(z - b, x - a), ri = 1 + .20 * Math.sin(t * 5 + a * 9) + .10 * Math.sin(t * 11 + b * 20); h = Math.max(h, k * Math.exp(-Math.pow(d / (s * 1.75 * ri), 1.35))); } return h; };
    for (let r = 0; r <= nr; r++) for (let a = 0; a < na; a++) { const t = a / na * 6.2832, e = 1 + .16 * Math.sin(t * 2 + seed) + .09 * Math.sin(t * 5 - seed * 2) + .04 * Math.sin(t * 11 + seed), q = r / nr, x = Math.cos(t) * q * e * 1.35, z = Math.sin(t) * q * e * .8, edge = 1 - Math.pow(q, 5); pos.push(x, (H(x, z) * hgt + .05 + .02 * Math.sin(x * 19 + seed) * Math.sin(z * 23)) * edge - (1 - edge) * .06, z); }
    for (let r = 0; r < nr; r++) for (let a = 0; a < na; a++) { const b = (a + 1) % na, i0 = r * na + a, i1 = r * na + b, j0 = i0 + na, j1 = i1 + na; I.push(i0, i1, j0, i1, j1, j0); }
    const g = new t.BufferGeometry(); g.setAttribute('position', new t.Float32BufferAttribute(pos, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const rndK = s => TN.rnd(s);
  /* the ground: finer squares on the rice terraces */
  function groundMesh() {
    const axis = (a, b, f0, f1, big, fine) => { const r = [a]; while (r[r.length - 1] < b) { const x = r[r.length - 1]; r.push(x + (x > f0 && x < f1 ? fine : big)); } return r; }, B = TN.light ? 11 : 7.4, F = TN.light ? 5.5 : 3.6, X = axis(-790, 790, -540, -235, B, F), Z = axis(-790, 790, 85, 385, B, F), nx = X.length, nz = Z.length, p = new Float32Array(nx * nz * 3), I = [];
    for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++) { p[k++] = X[i]; p[k++] = tn(X[i], Z[j]); p[k++] = Z[j]; }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + nx; if (Math.max(p[a * 3 + 1], p[b * 3 + 1], p[a * 3 + 4], p[b * 3 + 4]) < -31) continue; (i + j) % 2 ? I.push(a, b, a + 1, a + 1, b, b + 1) : I.push(a, b, b + 1, a, b + 1, a + 1); }
    const g = new t.BufferGeometry(); g.setAttribute('position', new t.BufferAttribute(p, 3)); g.setIndex(I); g.computeVertexNormals(); const m = new t.Mesh(g, mats().ground); m.castShadow = true; m.customDepthMaterial = TN.M.propD; m.frustumCulled = false; return m;
  }
  let groundG = null;
  function w() {
    if (ce) ce.traverse(o => { if (o.isInstancedMesh) o.dispose(); });
    ce = new t.Scene(); vt = []; ct = []; je = []; Dt = []; dt = []; fe = null; blobs = null;
    const th = s.th(), snow = s.TH[th].snow ? 1 : 0, U4 = TN.U; snowAt = []; TN.sunlight(ce, ve, 720); U4.uSnow.value = snow; U4.uPetal.value.set(0, 0, 0); if (th === 'tet') U4.uPetal.value.copy(TN.lin('#f7a8bf'));
    m.toneMappingExposure = ve ? .95 : .86; { const f = new t.DirectionalLight(0xfff1dd, ve ? .55 : .95); f.position.set(.15, .5, 1); ce.add(f); figL = f; }
    let b = /* @__PURE__ */ (() => { let $ = 77; return () => ($ = ($ * 16807 + 11) % 2147483647, $ / 2147483647); })();
    if (!uMap.value) uMap.value = TN.map(MAPN, (i, j) => { const x = -WR + 2 * WR * i / (MAPN - 1), z = -WR + 2 * WR * j / (MAPN - 1); return [tn(x, z), Ye(en(x, z) - 6, -60, 60), Ye(Ot(x, z) - Math.hypot(x, z) - 34, -120, 200), Ye(pathD(x, z), -20, 60)]; });
    ce.add(TN.sky()); groundG = groundG || groundMesh(); ce.add(groundG);
    { const g = new t.CircleGeometry(5000, 64); g.rotateX(-Math.PI / 2); const o = new t.Mesh(g, mats().water); o.frustumCulled = false; o.renderOrder = 2; ce.add(o); }
    const free = (x, z, bank, pd = 9) => en(x, z) > bank && Ot(x, z) - Math.hypot(x, z) > 60 && xn(x, z) < 4 && pathD(x, z) > pd, Y = tn, many = (g, l, tint, cast) => { if (snow && cast !== false) l.forEach(e => snowAt.push([e[0], e[1], 25 * e[2]])); return TN.many(ce, g, l, Y, tint, cast); };
    const FL = ['#ff5f86', '#ffd24a', '#ff9a52', '#b58be8', '#ffffff', '#ff9ec6', '#ee4a4a', '#8db4f0'].map(TN.lin), lite = TN.light;
    /* tulips in rows */
    { const l = [], c = []; for (let r = 0; r < 9; r++) for (let i = 0; i < (lite ? 24 : 38); i++) { const x = 306 + i * (lite ? 10.4 : 6.6) + b() * 3, z = -190 + r * 17 + b() * 4 - 2; if (en(x, z) < 18 || Ot(x, z) - Math.hypot(x, z) < 60) continue; l.push([x, z, .82 + b() * .3, b() * 6]); c.push(FL[r % 8]); } many(KD.tulip(), l, i => c[i], false); }
    /* wild flowers in drifts */
    { const l = [], c = []; for (let i = 0; i < 3000 && l.length < (lite ? 170 : 420); i++) { const a = b() * 6.283, r = Math.sqrt(b()) * 600, x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.sin(x * .016) + Math.sin(z * .019 + 1) + b() * .5 < .55 || !free(x, z, 22, 3) || Math.hypot(x, z) < 50) continue; l.push([x, z, .7 + b() * .55, b() * 6]); c.push(FL[(Math.sin(x * .01) * 3 + Math.cos(z * .013) * 3 + 8 + b() * 1.5 | 0) % 8]); } many(KD.meadow(), l, i => c[i], false); }
    /* ripe rice on the terraces */
    { const l = []; for (let i = 0; i < 9000 && l.length < (lite ? 500 : 1300); i++) { const x = -385 + (b() - .5) * 330, z = 235 + (b() - .5) * 330, R = 84 * cn(x, z, -385, 235, 112) / 13, f = R - Math.floor(R); if (R < 1.02 || f < .07 || f > .60 || Ot(x, z) - Math.hypot(x, z) < 50 || pathD(x, z) < 4) continue; l.push([x, z, .72 + b() * .3, b() * 6]); } const c = [0, 1, 2, 3].map(i => new t.Color(.80 + i * .05, .66 + i * .03, .42 + i * .03)); many(KD.rice(), l, i => c[i & 3], false); }
    /* trees: same places as before, real kinds */
    const kind = { xtree: ['fir'], bush: ['bush'], tree: ['tree0', 'tree1', 'tree2'], mai: ['mai'], dao: ['dao'], fern: ['fernTree'], palm: ['palm0'] }, shape = { fir: () => KD.fir(), bush: () => KD.bush(), tree0: () => KD.tree(0), tree1: () => KD.tree(1), tree2: () => KD.tree(2), mai: () => KD.blossom('#ffd02e'), dao: () => KD.blossom('#ff8fb4'), fernTree: () => KD.fernTree(), palm0: () => KD.palm(0) }, Zn = s.TH[th].trees, fn = {}, Qt = [];
    for (let $ = 0; $ < 1500 && Qt.length < 62; $++) { const a = b() * 6.283, r = 285 + b() * 300, x = Math.cos(a) * r, z = Math.sin(a) * r; if (!free(x, z, 34, 12) || Math.hypot(x + 345, z + 265) < 75 || Math.hypot(x - 395, z + 350) < 70 || (x > 285 && z > -225 && z < 0) || Math.hypot(x + 300, z + 30) < 85 || (Math.abs(x) < 150 && z > 250) || Math.hypot(x - 150, z - 430) < 100 || Qt.some(h => Math.hypot(h[0] - x, h[1] - z) < 34)) continue; Qt.push([x, z]); const k = Zn[$ % 3], v = kind[k]; if (!v) { mn(k, n[k], [[x, z, 1 + b() * .55, b() * 6]]); continue; } const q = v[Qt.length % v.length]; (fn[q] = fn[q] || []).push([x, z, 1 + b() * .5, b() * 6]); }
    for (const k in fn) { const g = shape[k](); many(g, fn[k], g.tint ? () => g.tint : null); if (k === 'fir' && snow) many(KD.dress(), fn[k], null, false); }
    /* a green wood between them, so the hills are not bare */
    { const l = [[], [], []], u = [], f = []; for (let i = 0; i < 2600; i++) { const a = b() * 6.283, r = 250 + b() * 340, x = Math.cos(a) * r, z = Math.sin(a) * r, q = Math.sin(x * .021 + 2) + Math.sin(z * .017 - 1); if (q < .5 || !free(x, z, 26, 16) || Math.hypot(x - 395, z + 350) < 66 || Math.hypot(x + 345, z + 265) < 88 || (x > 285 && z > -232 && z < 4) || (Math.abs(x) < 165 && z > 240) || Math.hypot(x - 160, z - 430) < 105 || Math.hypot(x + 300, z + 30) < 90) continue; const near = Qt.concat(u).some(h => Math.hypot(h[0] - x, h[1] - z) < 27); if (!near && u.length < (lite ? 16 : 44)) { u.push([x, z]); l[u.length % 3].push([x, z, .8 + b() * .55, b() * 6]); } else if (f.length < (lite ? 90 : 260)) f.push([x, z, .5 + b() * .6, b() * 6]); } l.forEach((q, i) => many(KD.tree(i), q)); many(KD.fern(), f, null, false); }
    many(KD.fruit(), [0, 1, 2, 3].flatMap($ => [0, 1, 2].map(o => [-345 + $ * 36, -68 + o * 38, 1 + ($ * 3 + o) % 4 * .07, $ + o])).filter($ => free($[0], $[1], 20)));
    { const l = []; for (let $ = 0; $ < 16; $++) { const x = -250 + b() * 170, z = -520 + b() * 130; en(x, z) > 22 && Ot(x, z) - Math.hypot(x, z) > 40 && l.push([x, z, 1.05 + b() * .4, b() * 6]); } many(KD.bamboo(), l); }
    { const l = [[], []]; for (let $ = 0; $ < 40; $++) { const a = $ / 40 * 6.283, r = Ot(Math.cos(a) * 600, Math.sin(a) * 600) - 52 - $ % 3 * 9, x = Math.cos(a) * r, z = Math.sin(a) * r; $ % 3 !== 1 && en(x, z) > 26 && Math.abs(x) > 50 && l[$ & 1].push([x, z, .95 + $ % 4 * .12, $ * 2]); } l.forEach((q, i) => many(KD.palm(i), q)); }
    /* stones and reeds along the water */
    { const l = [[], []], r = []; lt.forEach(($, i) => { if (i < 8) return; const e = lt[Math.min(69, i + 1)], dx = e[0] - $[0], dz = e[1] - $[1], h = Math.hypot(dx, dz) || 1; for (const o of [-1, 1]) { const k = b(); if (k < .34) l[i & 1].push([$[0] - dz / h * (22 + b() * 5) * o, $[1] + dx / h * (22 + b() * 5) * o, .3 + b() * .55, b() * 6, -.6]); else if (k < .72) r.push([$[0] - dz / h * 24 * o + b() * 6, $[1] + dx / h * 24 * o + b() * 6, .55 + b() * .4, b() * 6]); } }); for (let i = 0; i < 44; i++) { const a = i * .1428 + b() * .1, k = b(), x = ht[0] + Math.cos(a) * (ht[2] + 3 + b() * 5), z = ht[1] + Math.sin(a) * (ht[3] + 3 + b() * 5); if (Math.hypot(x - 166, z - 152) < 34) continue; k < .5 ? l[i & 1].push([x, z, .35 + b() * .6, b() * 6, -.4]) : k < .85 && r.push([x, z, .6 + b() * .45, b() * 6]); } const ok = q => q.filter(e => pathD(e[0], e[1]) > 6 && Math.hypot(e[0] - 158, e[1] + 181) > 46); l.forEach((q, i) => many(KD.stones(i), ok(q))); many(KD.reed(), ok(r), null, false); }
    { const l = [], c = []; for (let $ = 0; $ < 38; $++) { const a = b() * 6.283, r = .76 + b() * .15, x = ht[0] + Math.cos(a) * r * ht[2], z = ht[1] + Math.sin(a) * r * ht[3]; if (Math.abs(z - 150) < 26 && x < 240) continue; l.push([x, z, .75 + b() * .5, b() * 6, .3]); if ($ % 3 === 0) c.push([x + 3, z, 1.05 + b() * .3, b() * 3, .4]); } TN.many(ce, KD.lily(), l, Y, null, false).forEach(o => o.renderOrder = 3); many(KD.lotus(), c, null, false); }
    /* built things */
    const geoOf = f => { const g = f(), o = { part: null, leaf: null }; g.children.forEach(c => c.isMesh && (o[c.material === TN.M.leaf ? 'leaf' : 'part'] = c.geometry)); return o; };
    many(geoOf(NEW.nha), [[-88, 330, 1.35, .5], [84, 322, 1.25, -.5], [108, 430, 1.3, -.8], [-96, 446, 1.2, .75]]);
    wt(SC.bridge(), 158, -181, 1.02, Math.atan2(.64, .77), -1); wt(SC.pier(), 166, 152, .86, Math.PI / 2, 0); wt(SC.stall(), 182, 392, 1.2, -.9); wt(NEW.gieng(), -140, 392, 1.2, .4); many(geoOf(SC.hay), [[-190, 350, 1.2, .6], [-206, 384, 1.2, 1.4], [214, 440, 1.1, .3]]); wt(SC.gate(), 5, 524, 1.1);
    { const at = RING.filter(($, i) => i % 14 === 5).map(($, i) => { const x = Math.hypot($[0], $[1]); return [$[0] * (1 + 20 / x), $[1] * (1 + 20 / x), 1, i]; }), lp = NEW.denlong(), one = lp.children[0]; many({ part: one.geometry }, at); at.forEach((e, i) => { const g = new t.Group(), q = NEW.denlong().userData.swing; g.add(q); wt(g, e[0], e[1], 1, e[3]); dt.push({ o: q, f(o, k) { o.rotation.z = Math.sin(k * 1.4 + i) * .09; } }); }); }
    [[400, -352, 2.3, -.7], [462, -262, 1.4, -.9]].forEach(a => dt.push({ o: wt(NEW.coixay(), ...a), f(o, k) { o.userData.blades.rotation.z = -k * .55; } }));
    wt(TN.group(KD.big()), -345, -265, 1.35, .6); dt.push({ o: wt(SC.swing(), -345, -265, 1.35, .6), f($, k) { $.userData.swing.rotation.x = Math.sin(k * 1.5) * .32; } });
    { const g = wt(SC.light(), 575, 120, 1.5, 0, Math.max(0, tn(575, 120)) - 1); dt.push({ o: g, f(o, k) { o.userData.turn.rotation.y = k * .7; o.userData.turn.visible = !!ve; } }); }
    /* what moves; r = size of its soft shadow */
    const move = (o, r, f) => { o.traverse(c => c.castShadow = false); dt.push({ o, f, r }); };
    [[0, .05, .5], [2.2, -.06, .62]].forEach(([$, v, r], i) => move(wt(SC.boat(), 0, 0, 1.25), 0, (o, k) => { const a = $ + k * v; o.position.set(ht[0] + 20 + Math.cos(a) * ht[2] * r, .6 + Math.sin(k * 1.4 + i) * .7, ht[1] + Math.sin(a) * ht[3] * r); o.rotation.set(Math.sin(k * 1.1 + i) * .05, -a - Math.PI / 2 * (v > 0 ? 1 : -1), 0); }));
    for (let $ = 0; $ < 5; $++) move(wt(SC.duck(), 0, 0, $ ? .72 : 1), 0, (o, k) => { const a = k * .13 - $ * .17; o.position.set(ht[0] - 6 + Math.cos(a) * 66, -.4 + Math.sin(k * 3 + $) * .35, ht[1] + Math.sin(a) * 46); o.rotation.y = -a - Math.PI / 2; });
    for (let $ = 0; $ < 6; $++) { const x0 = 150 + $ % 3 * 34, z0 = 470 + ($ > 2 ? 34 : 0), e = $ * 1.9; move(wt(SC.sheep(), x0, z0, .9), 17, (o, k) => { const a = k * .11 + e, x = x0 + Math.cos(a) * 22, z = z0 + Math.sin(a * 1.4) * 14, on = Math.sin(k * .5 + e) > -.2; o.position.set(x, tn(x, z) - .6 + (on ? Math.abs(Math.sin(k * 6 + e)) * 1.2 : 0), z); o.rotation.y = Math.atan2(-Math.cos(a * 1.4) * 19.6, -Math.sin(a) * 22); }); }
    [[0, 330, 210, .05, 1.5], [2.6, 430, 270, -.035, 1.8], [4.3, 240, 320, .045, 1.2]].forEach(([$, r, y, v, k]) => move(wt(SC.balloon(), 0, 0, k), -34 * k, (o, q) => { const a = $ + q * v; o.position.set(Math.cos(a) * r, y + Math.sin(q * .6 + $) * 14, Math.sin(a) * r - 60); o.rotation.y = q * .1; o.visible = o.position.distanceTo(Me.position) > 340; }));
    /* far islands in the haze */
    { const L = [], m4 = new t.Matrix4(), q = new t.Quaternion(), up = new t.Vector3(0, 1, 0); [[14, 1330, 175, 60, .2], [13, 2050, 330, 110, .6], [12, 3000, 620, 180, .35]].forEach(([n, r, w, dw, o], k) => { for (let i = 0; i < n; i++) { const a = (i + o + Math.sin(i * 7 + k) * .28) / n * 6.283, d = r + Math.sin(i * 5 + k * 3) * r * .10; if (k === 0 && (i % 3 === 1 || Math.abs(Math.sin(a)) < .25 && i % 2)) continue; L.push([Math.cos(a) * d, Math.sin(a) * d, w + Math.sin(i * 3 + k) * dw, -a + 1.57 + Math.sin(i * 9) * .4]); } }); [[1, .62], [4, .80], [7, .52]].forEach(([sd, h], k) => { const l = L.filter((e, i) => i % 3 === k), im = new t.InstancedMesh(karstShape(sd, h), mats().karst, l.length); l.forEach((e, i) => im.setMatrixAt(i, m4.compose(new t.Vector3(e[0], -2, e[1]), q.setFromAxisAngle(up, e[3]), new t.Vector3(e[2], e[2], e[2])))); im.frustumCulled = false; ce.add(im); });
      const I2 = [[-1000, 150], [960, -560], [700, 900], [-760, 960]], im = new t.InstancedMesh(karstShape(3, .20), mats().karst, 4); I2.forEach((e, i) => im.setMatrixAt(i, m4.compose(new t.Vector3(e[0], -3, e[1]), q.setFromAxisAngle(up, i), new t.Vector3(130, 110, 100)))); im.frustumCulled = false; ce.add(im); TN.many(ce, KD.palm(0), I2.flatMap(([x, z]) => [0, 1, 2, 3].map(e => [x - 42 + e * 26, z + 14 + e % 2 * 20, 1.35 + e % 3 * .2, e * 2, 27])), Y, null, false); TN.many(ce, KD.bush(), I2.flatMap(([x, z]) => [0, 1, 2, 3, 4].map(e => [x - 50 + e * 22, z - 4 + e % 2 * 40, 1.7, e, 20])), Y, null, false); }
    if (!ve) { const g = new t.RingGeometry(830, 905, 90, 1, 0, Math.PI), rb = TN.mat({ p: { transparent: true, depthWrite: false }, v: 'varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', f: 'varying vec2 vP;void main(){float k=(length(vP)-830.)/75.;vec3 c=clamp(vec3(abs(k*6.-2.2)-1.,2.-abs(k*6.-3.2),2.-abs(k*6.-1.6)),0.,1.);c=mix(vec3(.75,.35,.9),vec3(1.,.35,.3),k);c.g=max(c.g,1.-abs(k-.5)*2.4);gl_FragColor=vec4(c,.20*sin(k*3.14159)*smoothstep(0.,260.,vP.y));}' }), o = new t.Mesh(g, rb); o.position.set(-150, -40, -1250); ce.add(o); }
    else for (let $ = 0; $ < 150; $++) { const a = b() * 6.283, h = .12 + b() * 1.2; f0(a, h, 4 + b() * 7); }
    function f0(a, h, k) { const o = new t.Mesh(i.ball, starM || (starM = new t.MeshBasicMaterial({ color: 0xfff6cf }))); o.position.set(Math.cos(a) * Math.cos(h) * 4300, Math.sin(h) * 4300, Math.sin(a) * Math.cos(h) * 4300); o.scale.setScalar(k); ce.add(o); }
    /* butterflies by day, fireflies by night */
    const Vn = ['#e4648f', '#e9a02c', '#5b9bd6', '#9a78cf', '#e07a45', '#f0e6c8'];
    for (let $ = 0; $ < (ve ? 14 : 8); $++) { const o = new t.Group(); if (ve) o.add(new t.Mesh(i.ball, new t.MeshBasicMaterial({ color: 0xf4ff9a }))), o.children[0].scale.setScalar(1.4); else { const bd = new P4(); bd.ball(0, 0, 0, .6, .6, 3.4, '#3b2a20'); o.add(TN.mesh(bd, 0, false)); o.userData.w = [-1, 1].map(x => { const e = new t.Group(), q = new P4(), sh = new t.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(1, 4.6, 6.8, 7, 7.6, 4); sh.bezierCurveTo(7.8, 1.6, 5, .6, 4, .2); sh.bezierCurveTo(6, -1, 6, -4.6, 3.4, -5); sh.bezierCurveTo(1.4, -5, .4, -2, 0, 0); const g = new t.ShapeGeometry(sh, 5); g.rotateX(-Math.PI / 2); g.scale(x, 1, 1); q.add(g, Vn[$ % 6], 6, null, { tile: 9 }); e.add(TN.mesh(q, 1, false)); o.add(e); return e; }); } o.userData.p = $ * 2.1; ce.add(o); ct.push(o); }
    /* grass around the place you look at */
    { const L = new L4(); [0, 1, 2].forEach(k => L.stand(Math.cos(k * 2.1) * 2.6, 0, Math.sin(k * 2.1) * 2.6, k * 1.05 + .3, 13, 9.5 + k, .10, 7, [1, 1, 0])); const N = lite ? 1300 : 4600, im = new t.InstancedMesh(L.geo(), mats().grass, N), m4 = new t.Matrix4(), q = new t.Quaternion(), up = new t.Vector3(0, 1, 0), S = lite ? 520 : 680, k = Math.ceil(Math.sqrt(N)); for (let $ = 0; $ < N; $++) { const e = .72 + b() * .5; im.setMatrixAt($, m4.compose(new t.Vector3(($ % k + b()) / k * S, 0, (($ / k | 0) + b()) / k * S), q.setFromAxisAngle(up, b() * 6.28), new t.Vector3(e, e * (.75 + b() * .5), e))); } im.frustumCulled = false; ce.add(im); grass = im; uC.value = uC.value || new t.Vector3(); }
    { const g = new t.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2); blobs = new t.InstancedMesh(g, mats().blob, 48); blobs.setColorAt(0, new t.Color(1, 1, 1)); blobs.frustumCulled = false; blobs.renderOrder = 1; ce.add(blobs); }
    fe = a(ce, new t.TorusGeometry(1, .05, 8, 48), new t.MeshBasicMaterial({ color: 16769114, toneMapped: false }), 0, 0, 0, 30); fe.rotation.x = Math.PI / 2; fe.visible = false; dirty = 3;
  }
  let starM = null, figL = null;
  const bM = new t.Matrix4(), bQ = new t.Quaternion(), bV = new t.Vector3(), bS = new t.Vector3(), bC = new t.Color();
  function softShadows() { let k = 0; const put = (x, z, y, r, a) => { if (k >= 48) return; const e = 6, hx = (tn(x - e, z) - tn(x + e, z)) / (2 * e), hz = (tn(x, z - e) - tn(x, z + e)) / (2 * e); bV.set(hx, 1, hz).normalize(); bQ.setFromUnitVectors(new t.Vector3(0, 1, 0), bV); blobs.setMatrixAt(k, bM.compose(bV.set(x, y, z), bQ, bS.set(r, 1, r))); blobs.setColorAt(k++, bC.setRGB(a, a, a)); };
    let bi = 0; dt.forEach(z => { if (!z.r) return; const p = z.o.position; if (z.r > 0) put(p.x + 4, p.z + 3, Math.max(0, tn(p.x, p.z)) + .7, z.r, .5); else { const h = p.y, L = TN.U.uSun.value, x = p.x - L.x / L.y * h, q = p.z - L.z / L.y * h, g = Math.max(0, tn(x, q)); TN.U.uBal.value[bi++].set(p.x - L.x / L.y * (h - g), p.z - L.z / L.y * (h - g), -z.r * 1.15, z.o.visible ? .42 : 0); } });
    mt.forEach(z => { const g = Math.max(1, tn(z.x, z.y)), h = z.o.position.y - g; put(z.x + 3 + h * .5, z.y + 3 + h * .3, g + .7, 24 + h * .15, Math.max(.16, .74 - h * .014)); }); Dt.forEach(z => put(z.o.position.x + 1, z.o.position.z + 1, z.o.position.y + .5, 7, .3));
    blobs.count = k; blobs.instanceMatrix.needsUpdate = true; if (blobs.instanceColor) blobs.instanceColor.needsUpdate = true; }
  /* shop pictures: each thing is drawn once, by day, just before the garden's own picture; the shop then moves the drawing */
  const pics = {}, picQ = []; let picS = null, picC = null;
  function pic(id, px, f) { if (pics[id]) return f(pics[id]); if (NEW[id]) picQ.push([id, px, f]); }
  function drawPics() {
    if (!picQ.length) return; const U = TN.U, KEEP = ['uSun', 'uSunC', 'uSky', 'uGnd', 'uTop', 'uMid', 'uHaze'], was = KEEP.map(k => U[k].value.clone()), nt0 = U.uNight.value, sn = U.uSnow.value, pe0 = U.uPetal.value.clone(), sun = TN.sun, ex = m.toneMappingExposure, X0 = 9000;
    if (!picS) { picC = new t.OrthographicCamera(-1, 1, 1, -1, 1, 1200); }
    picS = new t.Scene(); TN.sunlight(picS, false, 60).castShadow = false; U.uSnow.value = 0; U.uPetal.value.set(0, 0, 0); m.toneMappingExposure = 1; m.setScissorTest(true);
    for (let n = 0; n < 2 && picQ.length; n++) {
      const [id, want, f] = picQ.shift(); if (pics[id]) { f(pics[id]); n--; continue; } const px = Math.min(want, v.width, v.height), o = NEW[id](), g = new t.Group(); o.rotation.y = -.42; g.add(o); g.position.set(X0, 0, 0); picS.add(g); g.updateMatrixWorld(true);
      const bx = new t.Box3().setFromObject(g), s3 = bx.getSize(new t.Vector3()), c = bx.getCenter(new t.Vector3()), r = Math.max(s3.x, s3.y * .95 + s3.z * .4) * .5; picC.left = picC.bottom = -r; picC.right = picC.top = r; picC.updateProjectionMatrix(); picC.position.set(c.x, c.y + 500 * Math.sin(.36), c.z + 500 * Math.cos(.36)); picC.lookAt(c);
      const q = px / m.getPixelRatio(); m.setViewport(0, 0, q, q); m.setScissor(0, 0, q, q); m.render(picS, picC); const e = document.createElement('canvas'); e.width = e.height = want; e.getContext('2d').drawImage(v, 0, v.height - px, px, px, 0, 0, want, want); picS.remove(g); f(pics[id] = e);
    }
    m.setScissorTest(false); m.setViewport(0, 0, De, Ce); m.setScissor(0, 0, De, Ce); KEEP.forEach((k, i) => U[k].value.copy(was[i])); U.uNight.value = nt0; U.uSnow.value = sn; U.uPetal.value.copy(pe0); TN.sun = sun; if (sun) U.uShN.value = sun.shadow.mapSize.x; m.toneMappingExposure = ex;
  }
  /* one picture: the big shadow is drawn again only when something was put down or moved */
  function draw(R, S) {
    TN.U.uT.value = e.reduce ? 3 : R % 3600; const q = _e.d * .13; uC.value.set(_e.x + Math.sin(_e.yaw) * q, _e.z + Math.cos(_e.yaw) * q, 1 - Ae(640, 980, _e.d)); grass.visible = uC.value.z > .02; softShadows();
    ce.children[0].isMesh; skyM = skyM && skyM.parent === ce ? skyM : ce.children.find(o => o.material === TN.M.sky); skyM.position.copy(Me.position); figL.position.set(Math.sin(_e.yaw), .55, Math.cos(_e.yaw)); shT += S; const mv = Tt.some(z => z.hold || z.b < 1 || z.lift > .3 || z.wig > 0); if (mv && shT > .1) dirty = Math.max(dirty, 1);
    drawPics(); if (dirty && !mv && TN.U.uSnow.value) paintSnow();
    if (dirty) { const two = dirty > 1; dirty = mv ? 1 : dirty > 2 ? 1 : 0; shT = 0; m.shadowMap.needsUpdate = true; if (two) { m.render(ce, Me); TN.syncShadow(); } }
    m.render(ce, Me); TN.syncShadow();
  }
  /* snow lies where wind and shade leave it: round trunks, along fences and walls; the open lawn stays green */
  let snC = null;
  function paintSnow() {
    const N = 512, S = N / 1240; if (!snC) { snC = document.createElement('canvas'); snC.width = snC.height = N; uSn.value = new t.CanvasTexture(snC); uSn.value.flipY = false; uSn.value.generateMipmaps = false; uSn.value.minFilter = t.LinearFilter; }
    const g = snC.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, N, N); g.globalCompositeOperation = 'lighter';
    const L = TN.U.uSun.value, l = Math.hypot(L.x, L.z) || 1, sx = -L.x / l, sz = -L.z / l, puff = (x, z, r, a) => { const X = (x + 620) * S, Z = (z + 620) * S, R = r * S, q = g.createRadialGradient(X, Z, 0, X, Z, R); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(.45, `rgba(255,255,255,${a * .72})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(X - R, Z - R, 2 * R, 2 * R); };
    snowAt.forEach(([x, z, r], i) => { if (i % 5 === 3) return; const k = .8 + (i * 37 % 11) * .05; { const q = i * 2.4; puff(x + sx * r * .35, z + sz * r * .35, r * 1.4 * k, .6); puff(x + sx * r + Math.cos(q) * r * .7, z + sz * r + Math.sin(q) * r * .7, r * .9 * k, .42); } });
    Tt.forEach(e => { if (e.mv) return; const id = e.k && (e.k.i || e.k.id); if (id === 'rao') for (let i = -3; i < 4; i++) { const c = Math.cos(e.o.rotation.y), s = Math.sin(e.o.rotation.y); puff(e.o.position.x + c * i * 11 + sx * 5, e.o.position.z - s * i * 11 + sz * 5, 19 + (i & 1) * 5, .5); } else puff(e.o.position.x + sx * 12, e.o.position.z + sz * 12, 27, .5); });
    uSn.value.needsUpdate = true;
  }
  let skyM = null;
  function E(b, S) {
    ze = S, Re = b;
    let R = b.clientWidth, q = b.clientHeight, Z = e.night(), ne = Z !== ve || s.th() !== X || !ce, z = R !== De || q !== Ce;
    X = s.th(), De = R, Ce = q, ve = Z, (z || ne) && (m.setPixelRatio(Ze), m.setSize(De, Ce, false), Me.aspect = De / Ce, Me.fov = De < Ce ? 50 : 40, Me.updateProjectionMatrix()), ne && (w(), Tt = [], mt = []), Tt.forEach((Ve) => ce.remove(Ve.o)), Tt = S.garden().map((Ve, rt) => {
      let gt = new t.Group(), ot = NEW[Ve.id] ? NEW[Ve.id]() : matte(u("I" + Ve.id, H[Ve.id]));
      gt.add(ot), ce.add(gt);
      let Oe = !ne && !N.has(Ve);
      if (N.set(Ve, 1), !ot.userData.sz) {
        let Ct = new t.Box3().setFromObject(ot);
        ot.userData.sz = [Math.max(Ct.max.x - Ct.min.x, 20), Math.max(Ct.max.y, 16)];
      }
      return { o: gt, m: ot, g: Ve, b: Oe ? 0 : 1, ph: rt * 1.7, sz: ot.userData.sz };
    }), I >= Tt.length && (I = -1);
    let Le = S.chars();
    mt = mt.filter((Ve) => {
      let rt = Le.some((gt) => gt.id === Ve.c.id && (gt.v || "") === Ve.v);
      return rt || ce.remove(Ve.o), rt;
    }), Le.forEach((Ve, rt) => {
      let gt = mt.find((ot) => ot.c.id === Ve.id);
      if (!gt) {
        let ot = K(Ve), Oe = rt * 2.4, Ct = 50 + rt * 37 % 120, Ut = Math.cos(Oe) * Ct, nn = 20 + Math.sin(Oe) * Ct;
        ce.add(ot), gt = { c: Ve, v: Ve.v || "", o: ot, x: Ut, y: nn, tx: Ut, ty: nn, wait: Math.random() * 2, ph: Math.random() * 6, jump: 0, face: 0 }, mt.push(gt);
      }
    }), dirty = 2, b.prepend(v), b.classList.add("g3"), Fe(b), ye && (ye = false, e.reduce || (_e.d = 1500, _e.yaw = -0.75, W = { t: 0, T: 3.4, a: { ..._e }, b: { x: 0, z: 26, yaw: 0, d: 470 } })), Ft(performance.now(), 0);
  }
  let C = /* @__PURE__ */ new WeakSet(), Y = /* @__PURE__ */ new Map(), F = null;
  function ae(b, S) {
    let R = null, q = 1e9, Z = (ne, z, Le, Ve) => {
      let rt = At(ne.x, ne.y, ne.z);
      if (rt[2] > 1) return;
      let gt = At(ne.x, ne.y + Le, ne.z), ot = Me.position.distanceTo(ne), Oe = Ce / 2 / Math.tan(Me.fov * Math.PI / 360) / ot, Ct = Math.max(19, z * Oe * 0.5);
      b > rt[0] - Ct && b < rt[0] + Ct && S < rt[1] + 10 && S > Math.min(gt[1], rt[1] - 34) - 4 && ot < q && (q = ot, R = Ve);
    };
    return Tt.forEach((ne, z) => Z(ne.o.position, ne.sz[0] * 0.86, ne.sz[1], { i: z })), mt.forEach((ne) => Z(ne.o.position, 34, 42, { c: ne.c.id })), R;
  }
  function Fe(b) {
    if (C.has(b)) return;
    C.add(b);
    let S = (Z) => {
      let ne = b.getBoundingClientRect();
      return [Z.clientX - ne.left, Z.clientY - ne.top];
    };
    b.addEventListener("pointerdown", (Z) => {
      if (Z.target.closest("button")) return;
      let ne = S(Z);
      P = W = null, Pn = Hn = tr = 0, Object.assign(_t, _e);
      try {
        b.setPointerCapture(Z.pointerId);
      } catch {
      }
      if (Y.set(Z.pointerId, ne), Y.size === 1) {
        let z = ae(...ne);
        F = { p0: ne, k: z, mv: 0, t: performance.now(), g: Xe(...ne), l: ne };
      } else {
        F && F.drag && ze.drop && ze.drop(F.k.i, true), F = { two: 1 };
        let z = [...Y.values()];
        F.s = R(z);
      }
      Z.preventDefault();
    });
    let R = (Z) => ({ d: Math.hypot(Z[0][0] - Z[1][0], Z[0][1] - Z[1][1]), a: Math.atan2(Z[1][1] - Z[0][1], Z[1][0] - Z[0][0]), x: (Z[0][0] + Z[1][0]) / 2, y: (Z[0][1] + Z[1][1]) / 2 });
    b.addEventListener("pointermove", (Z) => {
      if (!Y.has(Z.pointerId) || !F) return;
      let ne = S(Z);
      if (Y.set(Z.pointerId, ne), F.two) {
        if (Y.size < 2) return;
        let Ct = R([...Y.values()].slice(0, 2)), Ut = F.s, nn = Ct.a - Ut.a;
        nn > Math.PI && (nn -= Math.PI * 2), nn < -Math.PI && (nn += Math.PI * 2), _e.d = Ye(_e.d * Ut.d / Math.max(20, Ct.d), 170, maxD()), _e.yaw += nn;
        let Zt = _e.d / Ce * 1.1, ln = (Ct.x - Ut.x) * Zt, wn = (Ct.y - Ut.y) * Zt * 1.5;
        _e.x -= ln * Math.cos(_e.yaw) + wn * Math.sin(_e.yaw), _e.z -= -ln * Math.sin(_e.yaw) + wn * Math.cos(_e.yaw), St(_e), Object.assign(_t, _e), F.s = Ct;
        return;
      }
      if (F.mv = Math.max(F.mv, Math.hypot(ne[0] - F.p0[0], ne[1] - F.p0[1])), F.mv < 7) return;
      if (F.k && F.k.i !== void 0) {
        F.drag = 1, F.at = ne;
        return;
      }
      let z = performance.now(), Le = _e.d / Ce * 1.05, Ve = (ne[0] - F.l[0]) * Le, rt = (ne[1] - F.l[1]) * Le / Math.max(0.42, Math.sin(j(_e.d))), gt = -(Ve * Math.cos(_e.yaw) + rt * Math.sin(_e.yaw)), ot = -(-Ve * Math.sin(_e.yaw) + rt * Math.cos(_e.yaw)), Oe = Math.max(6, z - F.t) / 1e3;
      _e.x += gt, _e.z += ot, Pn = Pn * 0.55 + gt / Oe * 0.45, Hn = Hn * 0.55 + ot / Oe * 0.45, F.l = ne, F.t = z, St(_e), Object.assign(_t, _e);
    });
    let q = (Z) => {
      if (!Y.has(Z.pointerId) || (Y.delete(Z.pointerId), !F)) return;
      let ne = F;
      if (ne.two) {
        Y.size || (F = null);
        return;
      }
      if (F = null, ne.drag) {
        Tt[ne.k.i] && (Tt[ne.k.i].hold = 0), dirty = 2, ze.drop(ne.k.i, true);
        return;
      }
      if (ne.mv >= 7) {
        performance.now() - ne.t > 90 && (Pn = Hn = 0);
        return;
      }
      if (Pn = Hn = 0, ne.k && ne.k.c !== void 0) {
        ze.tapChar(ne.k.c);
        return;
      }
      if (ne.k) {
        I = I === ne.k.i ? -1 : ne.k.i, Ge(ne.k.i), ze.tapItem(ne.k.i, I >= 0);
        return;
      }
      I >= 0 && (I = -1, ze.tapItem(-1, false));
      let z = Xe(...ne.p0);
      Math.hypot(...z) < Te * 0.9 && en(...z) > 12 && (Se(z[0], z[1]), ze.tapGround());
    };
    b.addEventListener("pointerup", q), b.addEventListener("pointercancel", q), b.addEventListener("wheel", (Z) => {
      Z.preventDefault(), P = W = null, Z.ctrlKey || !Z.shiftKey ? _t.d = Ye(_t.d * Math.exp(Z.deltaY * 12e-4), 170, maxD()) : _t.yaw += Z.deltaY * 2e-3;
    }, { passive: false });
  }
  let xt = [[0, 26, 0, 470], [200, 130, -0.35, 360], [330, -110, -0.9, 420], [395, -330, -1.7, 430], [40, -330, -2.9, 620], [-345, -255, -3.9, 440], [-380, 220, -4.9, 450], [10, 360, -5.7, 420], [0, 26, -6.283, 470]];
  function it() {
    I = -1, Pn = Hn = 0, _e.yaw = (_e.yaw % 6.2832 + 6.2832) % 6.2832, _e.yaw > 3.1416 && (_e.yaw -= 6.2832), P = { t: 0, T: 26, l: [[_e.x, _e.z, _e.yaw, _e.d], ...xt.slice(1)] };
  }
  let zt = (b, S, R, q, Z) => 0.5 * (2 * S + (-b + R) * Z + (2 * b - 5 * S + 4 * R - q) * Z * Z + (-b + 3 * S - 3 * R + q) * Z * Z * Z);
  function Ft(b, S) {
    let R = b / 1e3, q = e.reduce;
    if (P) {
      P.t += S;
      let z = P.l.length - 1, Le = Math.min(0.9999, P.t / P.T), Ve = Le < 0.06 ? Le * Le / 0.12 : Le > 0.94 ? 1 - (1 - Le) * (1 - Le) / 0.12 - 0 : Le, rt = Ye(Ve, 0, 0.9999) * z, gt = Math.floor(rt), ot = P.l, Oe = (Ut) => ot[Ye(Ut, 0, z)], Ct = [0, 1, 2, 3].map((Ut) => zt(Oe(gt - 1)[Ut], Oe(gt)[Ut], Oe(gt + 1)[Ut], Oe(gt + 2)[Ut], rt - gt));
      _e.x = Ct[0], _e.z = Ct[1], _e.yaw = Ct[2], _e.d = Ct[3], P.t >= P.T && (P = null, _e.yaw = 0, ze.landed && ze.landed()), Object.assign(_t, _e);
    } else if (W) {
      W.t += S;
      let z = Math.min(1, W.t / W.T), Le = 1 - Math.pow(1 - z, 3);
      ["x", "z", "yaw", "d"].forEach((Ve) => _e[Ve] = W.a[Ve] + (W.b[Ve] - W.a[Ve]) * Le), z === 1 && (W = null), Object.assign(_t, _e);
    } else if (!Y.size) {
      if (Math.hypot(Pn, Hn) > 4) {
        _e.x += Pn * S, _e.z += Hn * S;
        let Ve = Math.pow(0.045, S);
        Pn *= Ve, Hn *= Ve, St(_e), _t.x = _e.x, _t.z = _e.z;
      }
      let Le = Math.min(1, S * 9);
      _e.x += (_t.x - _e.x) * Le, _e.z += (_t.z - _e.z) * Le, _e.yaw += (_t.yaw - _e.yaw) * Math.min(1, S * 6), _e.d += (_t.d - _e.d) * Le;
    }
    if (F && F.drag) {
      let z = F.at, Le = 54, Ve = z[0] < Le ? -1 : z[0] > De - Le ? 1 : 0, rt = z[1] < Le + 20 ? -1 : z[1] > Ce - Le ? 1 : 0;
      if (Ve || rt) {
        let gt = _e.d * 0.75 * S;
        _e.x += (Ve * Math.cos(_e.yaw) + rt * Math.sin(_e.yaw)) * gt, _e.z += (-Ve * Math.sin(_e.yaw) + rt * Math.cos(_e.yaw)) * gt, St(_e), Object.assign(_t, _e);
      }
    }
    if (te(), F && F.drag && Tt[F.k.i]) {
      let z = Xe(...F.at), Le = Tt[F.k.i];
      Math.hypot(...z) < Te * 0.92 && en(...z) > 10 && (Le.g.x = yt(z[0]), Le.g.y = U(z[1])), Le.hold = 1;
    }
    Tt.forEach((z) => {
      let Le = z.g, Ve = qe(Le.x), rt = Nt(Le.y), gt = z.m.userData;
      z.b = Math.min(1, z.b + S * 1.8);
      let ot = z.b < 1 ? 1 - Math.pow(1 - z.b, 3) * Math.cos(z.b * 9) : 1, Oe = 1.12 * Math.max(0.01, ot);
      if (z.o.scale.setScalar(Oe), z.lift = (z.lift || 0) + ((z.hold ? 16 : 0) - (z.lift || 0)) * Math.min(1, S * 12), z.o.position.set(Ve, Math.max(0.5, tn(Ve, rt)) + z.lift + (z.b < 1 ? (1 - ot) * 0 : 0), rt), z.wig > 0 ? (z.wig -= S, z.m.rotation.z = Math.sin(z.wig * 22) * 0.14 * z.wig) : z.m.rotation.z = 0, q) return;
      let Ct = R + z.ph, Ut = z.m.rotation.z;
      if (Q(z.m, Ct), z.m.rotation.z += Ut, gt.smoke && Math.random() < S * 1.6 && je.length < 14) {
        let nn = a(ce, i.ball, new t.MeshStandardMaterial({ color: 16777215, transparent: true, opacity: 0.75, roughness: 1 }), 0, 0, 0, 2);
        nn.position.set(...gt.smoke).multiplyScalar(Oe).add(z.o.position), je.push({ o: nn, l: 0, k: Oe });
      }
    });
    let Z = Tt[I];
    fe.visible = !!Z;
    let ne = null;
    if (Z) {
      let z = Z.o.position;
      fe.position.set(z.x, z.y + 2, z.z), fe.scale.setScalar(Z.sz[0] * 0.62 * (1 + Math.sin(R * 5) * 0.04));
      let Le = At(z.x, z.y + Z.sz[1] * 1.12 + 8, z.z);
      ne = [Le[0], Le[1]];
    }
    ze.mark && ze.mark(ne, I), je = je.filter((z) => (z.l += S / 2.6, z.l >= 1 ? (ce.remove(z.o), z.o.material.dispose(), false) : (z.o.position.y += S * 15 * z.k, z.o.position.x += S * 5 * z.k, z.o.scale.setScalar(z.k * (3 + z.l * 7)), z.o.material.opacity = 0.7 * (1 - z.l), true))), mt.forEach((z) => {
      let Le = z.o.userData, Ve = z.tx - z.x, rt = z.ty - z.y, gt = Math.hypot(Ve, rt), ot = gt > 2 && !q;
      if (ot) {
        let ln = Math.min(gt, S * (z.run ? 120 : 42));
        z.x += Ve / gt * ln, z.y += rt / gt * ln;
        let wn = (Ve * Math.cos(_e.yaw) - rt * Math.sin(_e.yaw)) / gt;
        z.face += (Ye(wn, -1, 1) * 0.85 - z.face) * Math.min(1, S * 6);
      } else if (z.run = 0, z.face *= 1 - Math.min(1, S * 3), z.wait -= S, z.wait < 0 && !q) {
        z.wait = 1.2 + Math.random() * 3.5;
        for (let ln = 0; ln < 6; ln++) {
          let wn = Math.random() * 6.283, nr = Math.sqrt(Math.random()) * (Math.random() < 0.2 ? 185 : 135);
          if (z.tx = Math.cos(wn) * nr, z.ty = 20 + Math.sin(wn) * nr, en(z.tx, z.ty) > 18) break;
        }
      }
      z.jump = Math.max(0, z.jump - S * 1.5);
      let Oe = (R + z.ph) * (z.run ? 13 : 8.5), Ct = ot ? Math.abs(Math.sin(Oe)) : 0, Ut = 1, nn = Math.sin((1 - z.jump) * Math.PI) * (z.jump > 0 ? 34 : 0);
      z.o.position.set(z.x, Math.max(1, tn(z.x, z.y)) + Ct * 7 + nn, z.y), z.o.rotation.y = _e.yaw + z.face + (z.jump > 0 ? (1 - z.jump) * Math.PI * 2 : 0);
      let Zt = ot ? 1 + Ct * 0.07 - 0.03 : 1 + Math.sin(R * 2.4 + z.ph) * 0.018;
      z.o.scale.set(Ut * (2 - Zt), Ut * Zt, Ut * (2 - Zt)), Le.b.rotation.z = ot ? Math.sin(Oe) * 0.07 : Math.sin(R * 1.3 + z.ph) * 0.03, Le.fe.forEach((ln, wn) => {
        ln.position.z = 3 + (ot ? Math.sin(Oe + wn * Math.PI) * 4 : 0), ln.position.y = 1.6 + (ot ? Math.max(0, Math.sin(Oe + wn * Math.PI)) * 3 : 0);
      }), Le.ar.forEach((ln, wn) => ln.rotation.z = z.jump > 0 ? (wn ? 1 : -1) * 1.3 : ot ? Math.sin(Oe + wn * Math.PI) * 0.5 : Math.sin(R * 2 + z.ph) * 0.1);
    }), dt.forEach((z) => {
      (!q || !z.d) && (z.f(z.o, R), z.d = 1);
    }), q || (vt.forEach((z) => {
      let Le = z.userData;
      Le.a += Le.v * S, z.position.x = Math.cos(Le.a) * Le.r, z.position.z = Math.sin(Le.a) * Le.r - 200, z.rotation.y = _e.yaw, z.visible = z.position.distanceTo(Me.position) > 520;
    }), ct.forEach((z, Le) => {
      let Ve = R * 0.32 + z.userData.p, rt = _e.x + Math.sin(Ve * 1.3 + Le) * _e.d * 0.3, gt = _e.z + Math.sin(Ve * 1.9 + Le * 2) * _e.d * 0.3;
      z.position.set(rt, Math.max(0, tn(rt, gt)) + 26 + Math.sin(R * 2 + Le) * 9, gt), z.userData.w ? (z.userData.w.forEach((ot, Oe) => ot.rotation.z = (Oe ? 1 : -1) * (0.2 + Math.abs(Math.sin(R * 11 + Le)) * 1.05)), z.rotation.y = Math.cos(Ve * 1.3 + Le) * 1.2) : z.scale.setScalar(0.6 + Math.abs(Math.sin(R * 1.7 + Le)) * 0.8);
    })), Dt = Dt.filter((z) => {
      z.l += S;
      let Le = z.l < 0.5 ? 1 - Math.pow(1 - z.l * 2, 3) * Math.cos(z.l * 16) : z.l > 14 ? Math.max(0, 1 - (z.l - 14) * 2) : 1;
      return z.l > 14.5 ? (ce.remove(z.o), false) : (z.o.scale.setScalar(z.s * Math.max(0.01, Le)), z.o.rotation.z = Math.sin(R * 2 + z.s) * 0.1, true);
    }), draw(R, S);
  }
  function lighter(ms) {
    if (ms <= 24) return; const low = TN.light ? .75 : 1;
    if (Ze > low) Ze = Math.max(low, Ze - (ms > 40 ? .5 : .25)), m.setPixelRatio(Ze), m.setSize(De, Ce, false);
    else if (grass && grass.count > 500) grass.count >>= 1;
    else if (!TN.light) TN.slow();
  }
  function _n(b) {
    if (!nt) return;
    He = requestAnimationFrame(_n);
    let S = Math.max(0, Math.min(0.05, (b - pe) / 1e3)), R = b - pe;
    pe = b, !(!Re || !Re.isConnected || e.paused()) && (Ft(b, S), R < 200 && (Ie += R, ++Pe === 45 && (lighter(Ie / 45), Pe = 0, Ie = 0)));
  }
  function Se(b, S) {
    let R = new t.Group(), q = ["#ff5a8a", "#ffd23f", "#9b6bff", "#ff8a3d", "#ffffff"][Math.random() * 5 | 0];
    a(R, i.cyl, r("#49a84e"), 0, 0, 0, 1.1, 14, 1.1), a(R, i.ball, r("#6fcf5a"), 3.4, 5, 0, 4, 1.2, 2);
    for (let Z = 0; Z < 6; Z++) {
      let ne = Z * Math.PI / 3;
      a(R, i.ball, r(q, { roughness: 0.4 }), Math.cos(ne) * 4.6, 17 + Math.sin(ne) * 4.6, 1, 3.4, 3.4, 1.8);
    }
    return a(R, i.ball, r("#ff9a1f"), 0, 17, 2.4, 2.9), R.position.set(b, Math.max(1, tn(b, S)), S), R.rotation.y = _e.yaw, ce.add(R), Dt.length > 24 && (Dt[0].l = Math.max(14, Dt[0].l)), Dt.push({ o: R, l: 0, s: 1.35 }), mt.slice().sort((Z, ne) => Math.hypot(Z.x - b, Z.y - S) - Math.hypot(ne.x - b, ne.y - S)).slice(0, 3).forEach((Z, ne) => {
      Z.tx = b + (ne - 0.9) * 34, Z.ty = S + 22 + ne * 5, Z.run = 1, Z.wait = 2.5;
    }), true;
  }
  function Ge(b) {
    Tt[b] && (Tt[b].wig = 1);
  }
  function Mt() {
    for (let b = 0; b < 40; b++) {
      let S = b * 2.4, R = b * 7, q = _e.x + Math.cos(S) * R, Z = _e.z + Math.sin(S) * R;
      if (Math.hypot(q, Z) < Te * 0.85 && en(q, Z) > 26 && !Tt.some((ne) => Math.hypot(qe(ne.g.x) - q, Nt(ne.g.y) - Z) < 46)) return { x: yt(q), y: U(Z) };
    }
    return { x: yt(_e.x), y: U(_e.z) };
  }
  function rn(b) {
    Object.keys(H).forEach((S) => u("I" + S, H[S])), s.TH[s.th()].trees.forEach((S) => u(S, n[S])), s.cloud(false);
  }
  return { mount: E, prep: rn, bean: K, items: H, act: Q, touch: Se, start() {
    nt || (nt = true, pe = performance.now(), He = requestAnimationFrame(_n));
  }, stop() {
    nt = false, cancelAnimationFrame(He);
  }, canvas: v, pic, wiggle: Ge, spot: Mt, fly: it, touring: () => !!P, unsel() {
    I = -1;
  }, at: (b, S) => ae(b, S), turn(b) {
    P = W = null, _t.yaw += b;
  }, zoom(b) {
    P = W = null, _t.d = Ye(_t.d * b, 170, maxD());
  }, look(b, S, R) {
    P = null, Pn = Hn = 0, W = { t: 0, T: 0.9, a: { ..._e }, b: { x: qe(b), z: Nt(S), yaw: _e.yaw, d: R || Math.min(_e.d, 470) } };
  }, above() { P = null, Pn = Hn = 0; const up = _t.d > maxD() * 0.9; W = { t: 0, T: 1.8, a: { ..._e }, b: up ? { x: 0, z: 26, yaw: 0, d: 470 } : { x: 0, z: 10, yaw: 0, d: maxD() } }; return !up; }, home() {
    P = null, W = { t: 0, T: 1.6, a: { ..._e }, b: { x: 0, z: 26, yaw: 0, d: 470 } };
  }, stat: () => ({ calls: m.info.render.calls, tris: m.info.render.triangles, tex: m.info.memory.textures, geo: m.info.memory.geometries, ratio: Ze, C: _e }), jump(b) {
    let S = mt.find((R) => R.c.id === b);
    S && (S.jump = 1, S.tx = S.x, S.ty = S.y, S.wait = 1.5);
  }, lost(b) {
    v.addEventListener("webglcontextlost", (S) => {
      S.preventDefault(), b();
    });
  } };
};
})();
