// Cenas da home. Vanilla, sem dependências. O globo, o funil e os blocos 3D são os mesmos do painel
// (SnappCheckout/admin: dashboard/overview/scenes.ts e nav/objects.tsx).
// LAND: uma linha de latitude por item, de -56° em passos de 1,75°. Cada trecho é país + quantos pontos seguidos ("." = mar).
const LAND = "|.36CL2|.37CL2|.38CL1AR2|.40CL1AR2|.42AR3|.43CL1AR2.93NZ2|.45AR3.97NZ2|.46CL1AR2.90AU1.10NZ1|.47CL1AR4.103NZ1|.48CL1AR6.91AU1.12NZ2|.50AR7.90AU5.11NZ1|.51CL1AR6.91AU7|.52CL1AR6UY2.34ZA5.42AU4.5AU8|.53CL1AR6UY1BR2.34ZA5.42AU18|.54CL1AR7BR3.33ZA5LS1ZA1.42AU19|.56AR8BR3.32NA3ZA6.41AU20|.56CL2AR5PY2BR3.32NA3BW1ZA4SZ1.42AU20|.57CL1AR5PY3BR4.32NA2BW4ZA3MZ1.5MG2.34AU20|.58CL2AR1BO1AR1PY3BR7.30NA3BW4ZA2MZ2.4MG3.35AU19|.59CL1BO3PY3BR9.29NA4BW3ZW3MZ1.5MG2.36AU18.8NC1|.60CL1BO5BR10.28NA5BW3ZW3MZ2.4MG3.39AU14|.60PE1BO6BR10.28NA4AO2NA1ZM1ZW3MZ3.3MG3.40AU13.17FJ1|.59PE2BO5BR12.28AO6ZM4MZ2MW1MZ3.3MG2.41AU7.2AU2|.58PE4BO5BR12.28AO6ZM6MW1MZ3.4MG1.45AU3.3AU1|.58PE5BO2BR15.29AO5ZM3CD1ZM2MZ4.4MG1.46AU2.3AU1|.58PE4BR2BO1BR16.28AO5CD4ZM2MW1TZ3|.58PE3BR21.27AO5CD4ZM2TZ4.44ID1.1ID1.10ID1PG1.2PG1|.57PE4BR22.27AO2CD8TZ5.38ID3.15ID1PG4.5SB1|.57PE5BR21.27CD10TZ5.37ID1.8ID1.9ID2PG3.2PG2|.57EC1PE5BR18.28GA1CG2CD8TZ4KE2.35ID2.5ID1.2ID2.6ID4PG2|.57EC3PE2CO2BR14.31GA3CG1CD7RW1TZ3KE3.34ID2.3ID4.2ID1.6ID1.2ID1|.58EC2CO3BR12.34GA2CG3CD7UG2KE4SO1.32ID3.3ID5|.58CO7VE2BR2GY2BR4.34GQ1GA1CG3CD7UG2KE4SO2.31ID2MY1.3MY3ID2|.59CO6VE1BR3GY1SR2GF1BR1.34CM4CF1CG1CD7UG2KE2ET1KE1SO3.28ID2.1MY1.6MY1ID1|.59CO5VE4GY2SR2GF1.25LR1CI2GH2.3NG2CM3CF8SS4ET6SO2.26ID1.2MY2.7MY2|.58CO5VE5GY1.27LR2CI3GH2BJ1NG5CM2CF6SS5ET7SO2.17LK1.10TH1.13PH1|.55PA2.2CO2VE7.27SL1GN2CI2GH2TG1BJ1NG5CM1TD3CF2SD1SS5ET6--2SO1.15IN1.1LK1.9TH1.14PH1|.53CR2.4CO2VE3.1VE1.27GN4ML1BF2GH2BJ2NG5CM1TD4SD5SS1SD1ET4--1.1--2SO1.14IN2.14VN2.6PH1.1PH1|.52NI2.38GW1GN2ML3BF4NE1NG6TD5SD7ET4.18IN3.10MM1.1KH3VN1|.50GT1HN2NI1.37SN3ML5BF2NE7TD5SD8ET2ER1YE4.14IN3.10TH3KH2VN1.7PH1|.46MX1.1MX1GT2HN2.37SN2MR4ML6NE5TD6SD7ER1.2YE5.12IN4.9MM1TH3LA2.6PH1|.43MX6GT1.40MR5ML6NE6TD4SD8ER1.1SA3YE3OM2.9IN6.6MM2TH3LA1VN1.7PH1|.13US1.27MX5.3MX1.8HT1DO1.29MR5ML5DZ1NE6TD4SD8.2SA6OM3.8IN6.5MM2TH2LA1VN1.2CN1|.40MX5.3MX2.5CU1.31MR6ML4DZ4NE4TD3LY2SD6.1SA9OM2.6IN9.3MM4LA1VN3.1CN1|.40MX4.7CU2.34MA1EH1MR3ML3DZ6NE2TD2LY4EG5.2SA8AE1OM2.5IN10BD1.1IN1MM3CN2VN2CN4|.36MX1.1MX5.10BS1.32MA1EH1MR3ML1DZ7LY8EG5.1SA8.1AE1.6PK2IN9BD2IN1MM2CN11|.35MX1.1MX5US1.8US1.33MA2EH1MR1DZ8LY8EG5.1SA7.4IR2PK4IN13MM2CN11|.35MX6US1.8US1.34MA2DZ9LY8EG5SA7.1IR6PK5IN5NP2CN2BT1IN3CN12|.32MX1.1MX4US5.1US2.2US2.35MA2DZ8LY7EG5JO1SA4IQ1KW1.1IR5AF3PK3IN4NP1CN20|.31MX1.1MX1US1MX1US12.35MA3DZ6TN1LY3.2LY2EG1.4JO1SA2IQ3IR7AF3PK3IN2CN21.4JP1|.30US19.33MA4DZ4TN2.11IL1SY1IQ3IR8AF4PK2IN2CN20.4JP1|.28US21.33MA2DZ5TN1.10CY1.1SY2IQ3IR7AF5PK2IN1CN19.3KR1.2JP4|.27US21.32ES2.2DZ3TN1.5GR1.2TR4SY2IQ2IR7TM2AF4PK1CN21.2KR1.4JP2|.26US21.30PT1ES3.9GR2.1TR8IR2.2TM5UZ2TJ2CN20.3KP1.5JP1|.25US22.28PT1ES3.8AL1GR2TR8AM1AZ2.1TM4UZ3TJ1KG2CN19.1CN1KP2.5JP1|.24US23.26PT1ES4.4IT1.2AL1MK1BG1TR1.2TR1.3GE2RU1.1TM1KZ1TM1UZ3KZ2KG4CN10MN1CN9KP1.4JP1|.24US17CA2US3.28FR4.1IT1.2BA1RS1BG1RO1BG1.4RU4.1KZ2UZ3KZ7CN7MN6CN8RU2.3JP1|.23US16CA5US1CA3.24FR3IT3SI1HR1RS1RO3.2RU6.2KZ11CN4MN10CN7RU1|.22US15CA6US1CA1.4CA1.20FR3CH1AT3HU2RO2MD1UA3RU4KZ15CN2MN11CN6RU1|.21CA1US10CA10.1CA1.2CA2.19FR4DE2CZ2SK1UA7RU3KZ15MN11CN5RU5|.20CA24.20GB1.1FR1BE1DE2CZ1PL3UA4RU5KZ2RU1KZ10RU5MN1RU7CN2RU5|.18CA17.1CA8.16IE1GB3.1DE3PL3BY3RU10KZ6RU15CN2RU6.4RU1|.17CA16.1CA7.16IE1GB2.3DE1.2PL2LT1BY2RU11KZ3RU21.6RU2|.16CA14.3CA6.17GB1.5SE1.2LT1LV1RU35.6RU2|.7US2.6CA12.5CA5.22SE2.2EE1RU34.5RU2|.6US2.4US1CA12.5CA2.22NO2SE2.3RU36.2RU1|.4US7CA13.5CA1.7GL1.13NO2SE2.1FI2RU35.2RU3|.4US7CA13.5CA1.4GL2.13NO1SE2.1FI2RU38|.4US6CA14.1CA3.4GL3.4IS2.6NO1SE2FI2RU36|.3RU2US4CA14RU2CA2RU21.1RU1.1RU1|.1RU2US6CA5RU5CA2RU2CA1RU21.2RU2|.4US4.5CA5.1CA3.3GL6.8NO2.8RU18|.10CA4.2CA3.4GL5.18RU9.2RU2|.9CA2.1CA5.3GL6.12RU1.3RU8.2RU1|.10CA1.2CA2.3GL6.15RU4.3RU1|.8CA1.3CA2GL7.4NO1.10RU1|.10CA2.1GL5.4NO1";
// Centro de cada país citado nas cenas
const CENTERS = "AU134.4,-25.6 BR-53.1,-10.8 CA-100,57 CO-73.1,3.9 DE10.3,51.1 ES-3.6,40.3 GB-1.8,53 JP138,36.5 KR127.8,36.4 MX-102.6,23.9 PE-74.4,-9.2 PL19.3,52.1 PT-8.1,39.6 TR35.4,39 US-97,39";
(function () {
  "use strict";
  const doc = document, root = doc.documentElement, lang = root.lang.slice(0, 2);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el) => (el || doc).querySelector(s);
  const $$ = (s, el) => [...(el || doc).querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Números das cenas no formato do idioma; o texto do HTML já é o quadro final, o script só o atualiza.
  const locale = { pt: "pt-BR", en: "en-US", es: "es-AR" }[lang] || "pt-BR";
  const num = (v, d = 0) => v.toLocaleString(locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const usd = (v, d) => (lang === "en" ? "$" : "US$ ") + num(v, d);

  /* ───────── Canvas: só desenha visível, com a aba aberta e depois do carregamento ───────── */
  // O primeiro quadro sai na hora; o movimento espera o load para não disputar a thread com a primeira pintura.
  let started = false;
  const waiting = [];
  const start = () => setTimeout(() => { started = true; waiting.forEach(f => f()); }, 900);
  doc.readyState === "complete" ? start() : addEventListener("load", start);

  function stage(canvas, onResize, draw) {
    const ctx = canvas.getContext("2d");
    let frame = 0, visible = false, awake = 0, last = 0;
    const slow = matchMedia("(max-width:760px)").matches ? 30 : 0; // celular: ~30 quadros por segundo
    const loop = t => {
      frame = 0;
      if (t - last >= slow) { last = t; if (canvas.width) draw(ctx, t); }
      schedule();
    };
    function schedule() {
      if (!frame && visible && !doc.hidden && (reduced ? performance.now() < awake : started)) frame = requestAnimationFrame(loop);
    }
    const wake = () => { awake = performance.now() + 400; schedule(); };
    waiting.push(wake);
    new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect, d = Math.min(2, devicePixelRatio || 1);
      if (!width) return;
      canvas.width = Math.round(width * d); canvas.height = Math.round(height * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      onResize(width, height);
      draw(ctx, performance.now());
      wake();
    }).observe(canvas);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(canvas);
    doc.addEventListener("visibilitychange", wake);
    return wake;
  }

  /* ───────── Globo pontilhado (o mesmo da Visão Geral do painel) ───────── */
  const RAD = Math.PI / 180, TAU = Math.PI * 2;
  const centers = Object.fromEntries(CENTERS.split(" ").map(s => [s.slice(0, 2), s.slice(2).split(",").map(Number)]));
  let landDots = null;
  function land() {
    return landDots || (landDots = LAND.split("|").flatMap((row, i) => {
      const lat = -56 + i * 1.75, cols = Math.max(1, Math.round(360 / 1.75 * Math.cos(lat * RAD))), dots = [];
      let col = 0;
      for (const [, code, n] of row.matchAll(/([A-Z]{2}|\.)(\d+)/g))
        for (let k = 0; k < +n; k++, col++)
          if (code !== ".") dots.push({ lon: (-180 + 360 * col / cols) * RAD, sin: Math.sin(lat * RAD), cos: Math.cos(lat * RAD), code });
      return dots;
    }));
  }

  // o = { layout(w, h) → [x, y, raio], heat: {PAÍS: 0..1}, lon, lat, sway }
  function globe(canvas, o) {
    let cx = 0, cy = 0, R = 0, lon = o.lon, lat = o.lat, target = null, last = 0, picked = null, idleAt = 0;
    let pulses = [], arcs = [];
    // k > 1 levanta o ponto da superfície (arcos)
    const project = ([pl, pb], k = 1) => {
      const a = (pl - lon) * RAD, b = pb * RAD, s = lat * RAD;
      return {
        x: cx + R * k * Math.cos(b) * Math.sin(a),
        y: cy - R * k * (Math.cos(s) * Math.sin(b) - Math.sin(s) * Math.cos(b) * Math.cos(a)),
        z: Math.sin(s) * Math.sin(b) + Math.cos(s) * Math.cos(b) * Math.cos(a)
      };
    };
    const disc = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); };
    const vec = ([l, b]) => [Math.cos(b * RAD) * Math.cos(l * RAD), Math.cos(b * RAD) * Math.sin(l * RAD), Math.sin(b * RAD)];

    function draw(ctx, t) {
      const ease = reduced ? 1 : 1 - Math.exp(-Math.min(60, t - last) / (o.ease || 230));
      last = t;
      if (target) {
        const d = (target[0] - lon + 540) % 360 - 180;
        lon += d * ease; lat += (target[1] - lat) * ease;
        if (!o.steer && !picked && Math.abs(d) < .3) target = null;
      } else if (o.sway && !reduced && t > idleAt) {
        lon += (-34 + 30 * Math.sin(t / 9000 - 1) - lon) * ease * .1;
        lat += (o.lat - lat) * ease * .1;
      }
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      let g = ctx.createRadialGradient(cx, cy, R * .92, cx, cy, R * 1.22);
      g.addColorStop(0, "rgba(254,210,23,.17)"); g.addColorStop(1, "rgba(254,210,23,0)");
      ctx.fillStyle = g; disc(ctx, cx, cy, R * 1.22); ctx.fill();
      g = ctx.createRadialGradient(cx - R * .35, cy - R * .45, R * .1, cx, cy, R);
      g.addColorStop(0, "#35322a"); g.addColorStop(1, "#171510");
      ctx.fillStyle = g; disc(ctx, cx, cy, R); ctx.fill();

      // um caminho por cor e profundidade: milhares de pontos em poucas pinceladas
      const sin = Math.sin(lat * RAD), cos = Math.cos(lat * RAD), dot = R / 105, layers = new Map();
      for (const p of land()) {
        const a = p.lon - lon * RAD, z = sin * p.sin + cos * p.cos * Math.cos(a);
        if (z < .04) continue;
        const warm = o.heat[p.code] || 0;
        const level = picked === p.code ? 9 : warm ? 4 + Math.ceil(warm * 4) : 0;
        const key = level * 10 + Math.min(3, Math.floor(z * 4));
        let l = layers.get(key);
        if (!l) layers.set(key, l = []);
        l.push(cx + R * p.cos * Math.sin(a), cy - R * (cos * p.sin - sin * p.cos * Math.cos(a)));
      }
      for (const [key, pts] of layers) {
        const level = Math.floor(key / 10), z = (key % 10 + 1) / 4, r = dot * (level ? 1.28 : 1) * (.65 + .35 * z);
        ctx.fillStyle = level === 9 ? "#fff" : level ? `rgba(254,210,23,${(.42 + (level - 4) * .145) * (.5 + .5 * z)})` : `rgba(255,250,235,${.1 + .22 * z})`;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i += 2) { ctx.moveTo(pts[i] + r, pts[i + 1]); ctx.arc(pts[i], pts[i + 1], r, 0, TAU); }
        ctx.fill();
      }

      arcs = arcs.filter(a => t - a.at < 2100);
      for (const a of arcs) {
        const head = clamp((t - a.at) / 1300, 0, 1), tail = clamp((t - a.at - 500) / 1500, 0, 1), n = 28;
        ctx.lineWidth = 2; ctx.lineCap = "round";
        let prev = null;
        for (let i = 0; i <= n; i++) {
          const u = tail + (head - tail) * i / n, s1 = Math.sin((1 - u) * a.w) / Math.sin(a.w), s2 = Math.sin(u * a.w) / Math.sin(a.w);
          const v = a.a.map((c, j) => c * s1 + a.b[j] * s2);
          const p = project([Math.atan2(v[1], v[0]) / RAD, Math.asin(clamp(v[2], -1, 1)) / RAD], 1 + .34 * Math.sin(Math.PI * u) * Math.min(1, a.w));
          const seen = p.z > 0 || Math.hypot(p.x - cx, p.y - cy) > R;
          if (prev && seen) { ctx.strokeStyle = `rgba(254,210,23,${.1 + .9 * i / n})`; ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
          prev = seen ? p : null;
        }
        if (prev && head < 1) { ctx.fillStyle = "#fff"; disc(ctx, prev.x, prev.y, 3.4); ctx.fill(); }
        if (head === 1 && !a.hit) { a.hit = 1; pulses.push({ code: a.to, at: t }); }
      }
      pulses = pulses.filter(p => t - p.at < 1100);
      for (const p of pulses) {
        const at = project(centers[p.code]), k = clamp((t - p.at) / 1100, 0, 1);
        if (at.z < .05) continue;
        ctx.strokeStyle = `rgba(255,231,112,${1 - k})`; ctx.lineWidth = 2.5 * (1 - k) + .5;
        disc(ctx, at.x, at.y, R * (.02 + (o.ring || .25) * (1 - (1 - k) ** 3))); ctx.stroke();
      }
      if (o.after) o.after(c => project(centers[c]), t);
    }
    const wake = stage(canvas, (w, h) => { [cx, cy, R] = o.layout(w, h); }, draw);
    return {
      // vira só se o país estiver do outro lado
      look(c) { if (!picked && project(centers[c]).z < .35) target = [centers[c][0], clamp(centers[c][1], -46, 50)]; wake(); },
      pick(c) { picked = c; target = c ? [centers[c][0], clamp(centers[c][1], -46, 50)] : null; if (!c) idleAt = performance.now() + 1200; wake(); },
      turn(l, b) { target = [l, b]; wake(); },
      pulse(c) { pulses.push({ code: c, at: performance.now() }); wake(); },
      arc(from, to) {
        const a = vec(centers[from]), b = vec(centers[to]);
        arcs.push({ a, b, to, w: Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)), at: performance.now() }); wake();
      },
      point(c) { const p = project(centers[c]); return p.z > .05 ? p : null; }
    };
  }

  /* ───────── Blocos isométricos (a mesma construção das torres e teclas do painel) ───────── */
  const A = 70, B = 39, K = .24;
  const TONES = {
    gold: ["#fed217", "#e8bc00", "#a98900", "#ffe770"], cream: ["#ffe770", "#ecd04a", "#b89f25", "#fff3b5"],
    white: ["#ffffff", "#e3e2dd", "#a9a79f", "#ffffff"], black: ["#4e4c45", "#3a3832", "#23211d", "#7d7a70"]
  };
  const at = (x, y, a, b) => `${x + (a - x) * K} ${y + (b - y) * K}`;
  const TOP = `M${at(0, -B, A, 0)}L${at(A, 0, 0, -B)}Q${A} 0 ${at(A, 0, 0, B)}L${at(0, B, A, 0)}Q0 ${B} ${at(0, B, -A, 0)}L${at(-A, 0, 0, B)}Q${-A} 0 ${at(-A, 0, 0, -B)}L${at(0, -B, -A, 0)}Q0 ${-B} ${at(0, -B, A, 0)}Z`;
  const EDGE = A * (1 - K / 2);
  const block = (y, h, tone, inner = "") =>
    `<g transform="translate(0 ${y})"><g fill="url(#side-${tone})"><path d="${TOP}" transform="translate(0 ${h})"/><path d="M${-EDGE} 0H${EDGE}V${h}H${-EDGE}Z"/></g>` +
    `<path d="${TOP}" fill="url(#top-${tone})"/><path d="${TOP}" transform="scale(.96)" fill="none" stroke="${TONES[tone][3]}" stroke-width="2" opacity=".7"/>${inner}</g>`;
  const ground = `<g transform="scale(1.2)">${block(0, 9, "black")}</g>`;
  // logo deitada no topo do bloco; plate = fundo próprio para marca sem fundo
  const logo = (src, plate) => `<g transform="matrix(.7 .39 -.7 .39 0 -39)">` + (plate
    ? `<rect x="16" y="16" width="68" height="68" rx="16" fill="${plate}"/><image href="${src}" x="26" y="26" width="48" height="48"/>`
    : `<image href="${src}" x="16" y="16" width="68" height="68" clip-path="url(#iso-round)"/>`) + "</g>";

  doc.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(TONES).map(([k, [f, s, d, h]]) =>
    `<linearGradient id="side-${k}" gradientUnits="userSpaceOnUse" x1="${-A}" x2="${A}" y1="0" y2="0"><stop stop-color="${f}"/><stop offset=".43" stop-color="${s}"/><stop offset=".57" stop-color="${d}"/><stop offset="1" stop-color="${s}"/></linearGradient>` +
    `<linearGradient id="top-${k}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${h}"/><stop offset=".65" stop-color="${f}"/></linearGradient>` +
    `<linearGradient id="face-${k}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${h}"/><stop offset=".45" stop-color="${f}"/><stop offset="1" stop-color="${s}"/></linearGradient>`).join("")}` +
    `<linearGradient id="iso-pole" gradientUnits="userSpaceOnUse" x1="-6" x2="6" y1="0" y2="0"><stop stop-color="#fff"/><stop offset="1" stop-color="#b5b3aa"/></linearGradient>` +
    `<clipPath id="iso-floor"><path d="M-200-900H200V0H-200z"/><path d="${TOP}"/></clipPath><clipPath id="iso-round"><rect x="16" y="16" width="68" height="68" rx="16"/></clipPath></defs></svg>`);

  /* objetos do menu do painel */
  const STAND = "matrix(.72 .4 0 .98 -36 -69)";
  const plate = (d, tone, depth, inner = "") => "<g>" + Array.from({ length: depth }, (_, i) =>
    `<path d="${d}" fill-rule="evenodd" fill="${TONES[tone][2]}" transform="translate(${((depth - i) * .72).toFixed(2)} ${(-(depth - i) * .4).toFixed(2)}) ${STAND}"/>`).join("") +
    `<g transform="${STAND}"><path d="${d}" fill-rule="evenodd" fill="url(#face-${tone})" stroke="${TONES[tone][3]}" stroke-width="2"/>${inner}</g></g>`;
  const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  const hole = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const TAG = `M42-8Q50-16 58-8L88 22Q94 28 94 38V122Q94 134 82 134H18Q6 134 6 122V38Q6 28 12 22Z${hole(50, 22, 10)}`;
  const GEAR = "M" + Array.from({ length: 8 }, (_, i) => [[-.3, 37], [-.19, 50], [.19, 50], [.3, 37]].map(([k, r]) => {
    const a = (i + k) * TAU / 8; return `${(50 + r * Math.sin(a)).toFixed(1)} ${(50 - r * Math.cos(a)).toFixed(1)}`;
  }).join("L")).join("L") + "Z" + hole(50, 50, 17);
  const coin = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-24 0v9a24 13 0 0 0 48 0V0z" fill="#a98900"/><ellipse rx="24" ry="13" fill="url(#top-gold)"/><ellipse rx="15" ry="7.5" fill="none" stroke="#c9a200" stroke-width="2.5"/></g>`;
  const pan = (x, tone, cls, load = "") => `<g class="${cls}"><g transform="translate(${x} 0)"><path d="M0-58-25 6M0-58 25 6" stroke="#cfcdc4" stroke-width="3"/>` +
    `${load}<path d="M-29 6a29 25 0 0 0 58 0z" fill="url(#side-white)"/><path d="M-29 6a29 11 0 0 0 58 0" fill="none" stroke="#fff" stroke-width="2"/></g></g>`;
  const OBJ = {
    tower: () => block(-6, 58, "gold") + block(-34, 16, "cream") + block(-64, 18, "white"),
    bag: () => `<path d="M-44-24C-44-78-4-88-4-44" fill="none" stroke="#cfcdc4" stroke-width="7" stroke-linecap="round"/>` +
      block(-26, 88, "gold", `<path d="${TOP}" transform="scale(.86)" fill="#3a3000"/>`) + coin(16, -32) + coin(-20, -28) + coin(4, -16) +
      `<path d="M4 4C4-52 44-62 44-18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" transform="translate(0 8)"/>`,
    scale: () => `<g transform="translate(0 26) scale(.56)">${block(58, 26, "black")}</g><g transform="translate(0 12) scale(.36)">${block(66, 26, "gold")}</g>` +
      `<path d="M0-78V40" stroke="url(#iso-pole)" stroke-width="12" stroke-linecap="round"/>` +
      pan(-49, "black", "sc-l", `<ellipse cy="4" rx="20" ry="8" fill="#3a3832"/><ellipse cy="0" rx="20" ry="8" fill="#7d7a70"/>`) +
      pan(49, "gold", "sc-r", `<ellipse cy="4" rx="20" ry="8" fill="#a98900"/><ellipse cy="-1" rx="20" ry="8" fill="#e8bc00"/><ellipse cy="-6" rx="20" ry="8" fill="#fed217"/>`) +
      `<g class="sc-beam" fill="none" stroke-linecap="round"><path d="M-52-60Q0-80 52-60" stroke="#c9a200" stroke-width="11"/><path d="M-52-63Q0-83 52-63" stroke="#ffe770" stroke-width="6"/></g>` +
      `<circle cy="-76" r="14" fill="#fed217"/><circle cy="-76" r="6" fill="#3a3000"/>`,
    tag: () => `<g transform="translate(-4 -7) scale(1.08)"><g transform="translate(26 -6)">${plate(TAG, "white", 10)}</g><g transform="translate(-12 10)">` +
      plate(TAG, "gold", 16, `<path d="M32 58L74 82 32 106Z" fill="#171510" stroke="#171510" stroke-width="8" stroke-linejoin="round"/>`) + "</g></g>",
    board: () => `<g transform="translate(-7 -6) scale(1.08)">` + plate(rr(0, 0, 100, 136, 14), "gold", 14, `<path d="${rr(10, 16, 80, 110, 6)}" fill="#fff"/><path d="M44 46H78M44 70H78M44 94H70" stroke="#b5b3aa" stroke-width="8" stroke-linecap="round"/><path d="M20 46l5 5 9-11M20 70l5 5 9-11M20 94l5 5 9-11" stroke="#171510" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`) +
      `<g transform="translate(-6 3)">${plate(rr(28, -12, 44, 28, 9), "black", 8)}</g></g>`,
    gear: () => `<g transform="translate(-16 14) scale(1.5)">${plate(GEAR, "gold", 18, `<path d="${hole(50, 50, 26)}" fill="none" stroke="#fff" stroke-width="7"/>`)}</g>`
  };
  $$("[data-obj]").forEach(el => later(() => { el.innerHTML = `<svg viewBox="-78 -108 156 212" aria-hidden="true">${OBJ[el.dataset.obj]()}</svg>`; }));

  /* ───────── Topo: painel vivo ───────── */
  (function () {
    const app = $("[data-app]");
    if (!app) return;
    const hero = $(".hm-hero"), card = $(".app-hero", app), money = $("[data-money]", app), toast = $(".app-toast", app), tip = $(".app-tip", app);
    const rows = $$("[data-land]", app).map(el => ({ el, code: el.dataset.land, value: +el.dataset.v, sales: +el.dataset.n, name: el.getAttribute("aria-label"), out: $("b", el) }));
    const max = Math.max(...rows.map(r => r.value));
    let total = rows.reduce((s, r) => s + r.value, 0), sales = +$("[data-sales]", app).dataset.sales;
    const g = globe($("canvas", card), {
      lon: -52, lat: 24, sway: true, heat: Object.fromEntries(rows.map(r => [r.code, Math.sqrt(r.value / max)])),
      layout: (w, h) => w < 560 ? [w * .5, 236, Math.min(w * .4, 158)] : [w * .81, h * .45, Math.min(h * .49, w * .27)],
      after: project => { if (!tip.hidden && picked) { const p = project(picked.code); tip.style.transform = `translate(${p.x}px,${p.y}px)`; } }
    });

    /* funil: a altura da onda é quanta gente chegou */
    (function () {
      const stages = $$("[data-stage]", app).map(el => +el.dataset.stage);
      let w = 0, h = 0, top = 0;
      const level = i => Math.max(h * .24, (h - top) * Math.min(1, stages[i] / stages[0]) ** .62);
      const surface = (x, k) => {
        const pos = (x - k * 13) / (w / 5), i = clamp(Math.floor(pos + .5) - 1, 0, 4), s = clamp((pos - (i + 1) + .36) / .42, 0, 1), e = s ** 3 * (s * (6 * s - 15) + 10);
        return level(i) + (level(Math.min(4, i + 1)) - level(i)) * e + k * (4 + 12 * e * (1 - e));
      };
      stage($(".app-flow canvas", app), (a, b) => { w = a; h = b; top = b * .46; }, (ctx, t) => {
        ctx.clearRect(0, 0, w, h);
        ["#fed217", "#ffe05c", "#fff0ae"].map((c, k) => [c, k]).reverse().forEach(([c, k]) => {
          ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, h);
          for (let x = 0; x <= w + 3; x += 3) ctx.lineTo(x, h - surface(x, k) + Math.sin(x / 58 + t / 1150 + k * 1.9) * (1 + k * 1.1));
          ctx.lineTo(w, h); ctx.fill();
        });
      });
    })();

    /* gráfico: abas Receita e Vendas */
    const bars = $$(".app-bars i", app), tabs = $$("[data-tab]", app), big = $("[data-big]", app);
    let tab = "receita";
    const series = { receita: bars.map(b => +b.dataset.r), vendas: bars.map(b => +b.dataset.s) };
    const paint = () => {
      const s = series[tab], m = Math.max(...s);
      bars.forEach((b, i) => b.style.setProperty("--h", (s[i] / m).toFixed(3)));
      big.textContent = tab === "receita" ? usd(s[s.length - 1]) : num(s[s.length - 1]);
    };
    tabs.forEach(b => b.addEventListener("click", () => {
      tab = b.dataset.tab; tabs.forEach(o => o.setAttribute("aria-pressed", String(o === b))); paint();
    }));

    /* países: passar o mouse vira o globo */
    let picked = null;
    const pick = r => {
      picked = r; g.pick(r && r.code); tip.hidden = !r;
      if (r) { $("b", tip).textContent = usd(r.value); $("span", tip).textContent = `${r.name}, ${num(r.sales)}`; }
      rows.forEach(o => o.el.setAttribute("aria-pressed", String(o === r)));
    };
    rows.forEach(r => {
      r.el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") pick(r); });
      r.el.addEventListener("click", () => pick(picked === r && !matchMedia("(hover:hover)").matches ? null : r));
      r.el.addEventListener("blur", () => { if (picked === r) pick(null); });
    });
    $(".app-lands", app).addEventListener("pointerleave", () => pick(null));

    /* venda ao vivo: o globo vira, o país pulsa, a moeda voa até o faturamento e tudo soma */
    const PRICES = [27, 34, 71];
    let shown = total + .84, goal = shown, rolling = false;
    const write = v => { const i = Math.floor(v); money.firstElementChild.textContent = num(i); money.lastElementChild.textContent = (lang === "en" ? "." : ",") + String(Math.floor((v - i) * 100)).padStart(2, "0"); };
    // o HTML vem com os números no formato do português
    write(shown); paint();
    rows.forEach(r => { r.out.textContent = num(r.value); });
    $$("[data-stage]", app).forEach(el => { $("b", el).textContent = num(+el.dataset.stage); });
    function roll() {
      if (rolling) return;
      rolling = true;
      (function step() {
        shown += (goal - shown) * .14;
        if (goal - shown < .02) shown = goal;
        write(shown);
        if (shown < goal) requestAnimationFrame(step); else rolling = false;
      })();
    }
    function fly(from) {
      const a = card.getBoundingClientRect(), m = money.getBoundingClientRect(), k = a.width / card.offsetWidth || 1;
      const to = { x: (m.right - a.left) / k - 14, y: (m.top - a.top + m.height * .55) / k };
      const bend = { x: to.x + (from.x - to.x) * .3, y: Math.min(from.y, to.y) - 70 };
      for (let n = 0; n < 6; n++) {
        const c = doc.createElement("i"); c.className = "app-coin"; if (!n) c.textContent = "$";
        card.append(c);
        c.animate(Array.from({ length: 21 }, (_, s) => {
          const u = s / 20, r = 1 - u;
          return { transform: `translate(${r * r * from.x + 2 * r * u * bend.x + u * u * to.x}px,${r * r * from.y + 2 * r * u * bend.y + u * u * to.y}px) scale(${1 - n * .11})`, opacity: s ? (n ? .5 - n * .07 : 1) * Math.min(1, r / .14) : 0 };
        }), { duration: 900 - n * 20, delay: n * 22, easing: "cubic-bezier(.65,0,.35,1)" }).onfinish = () => c.remove();
      }
    }
    let turn = 0;
    function sell() {
      const r = rows[[0, 1, 4, 2, 0, 5, 3, 1, 6, 8, 7][turn % 11]], price = PRICES[turn++ % 3];
      g.look(r.code);
      setTimeout(() => {
        const p = g.point(r.code);
        $("b", toast).textContent = "+ " + usd(price); $("span", toast).textContent = r.name; $("img", toast).src = $("img", r.el).src;
        toast.classList.add("is-on"); setTimeout(() => toast.classList.remove("is-on"), 2300);
        g.pulse(r.code);
        if (p) fly(p);
        setTimeout(() => {
          r.value += price; r.sales++; r.out.textContent = num(r.value); sales++; total += price; goal += price; roll();
          $$("[data-sales]", app).forEach(el => { el.textContent = num(sales); });
          series.receita[series.receita.length - 1] += price; series.vendas[series.vendas.length - 1]++; paint();
        }, p ? 780 : 0);
      }, 650);
    }

    /* pausa: botão, fora da tela ou aba escondida */
    const btn = $(".app-pause", app);
    let stopped = reduced, seen = false;
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .15 }).observe(card);
    const label = () => { btn.setAttribute("aria-pressed", String(stopped)); btn.setAttribute("aria-label", btn.dataset[stopped ? "play" : "stop"]); };
    btn.addEventListener("click", () => { stopped = !stopped; label(); });
    btn.dataset.stop = btn.getAttribute("aria-label"); btn.dataset.play = btn.title; btn.removeAttribute("title"); label();
    setInterval(() => { if (started && seen && !stopped && !picked && !doc.hidden) sell(); }, 3400);

    /* o painel nasce inclinado e endireita com a rolagem; o título sai para trás dele */
    if (!reduced) {
      const text = $(".hm-hero__text", hero);
      onScroll(() => {
        const r = app.parentElement.getBoundingClientRect(), vh = innerHeight;
        const p = clamp(1 - (r.top - vh * .1) / (vh * .55), 0, 1);
        app.style.setProperty("--t", (1 - p).toFixed(4));
        const q = clamp(scrollY / (vh * .8), 0, 1);
        text.style.transform = q ? `translateY(${(q * 60).toFixed(1)}px) scale(${(1 - q * .06).toFixed(4)})` : "";
        text.style.opacity = (1 - q * 1.1).toFixed(3);
      });
    }
  })();

  /* ───────── Cada venda pode valer mais: a torre ganha um bloco por etapa ───────── */
  later(function () {
    const scene = $("[data-grow]");
    if (!scene) return;
    const part = (cls, y, h, tone) => `<g class="grow-b ${cls}"><g class="grow-in">${block(y, h, tone)}</g></g>`;
    $(".grow-art", scene).innerHTML = `<svg viewBox="-100 -312 200 392" aria-hidden="true"><g transform="scale(1.2)">${block(14, 9, "black")}</g>` +
      part("b0", -78, 90, "gold") + part("b1", -112, 26, "cream") + part("b2", -242, 122, "white") + "</svg>";
    if (reduced || !root.classList.contains("js-motion")) return;
    const steps = $$(".grow-step", scene), out = $("[data-total]", scene), TOTAL = [27, 34, 71];
    let now = 0, val = 27, raf = 0;
    const set = i => {
      now = i; scene.dataset.step = i;
      steps.forEach((s, j) => s.classList.toggle("is-on", j === i));
      cancelAnimationFrame(raf);
      const from = val, t0 = performance.now() + (TOTAL[i] > from ? 260 : 0);
      (function tick(t) {
        const p = clamp((t - t0) / 600, 0, 1);
        val = from + (TOTAL[i] - from) * (1 - (1 - p) ** 3); out.textContent = usd(Math.round(val));
        if (p < 1) raf = requestAnimationFrame(tick);
      })(performance.now());
    };
    set(0);
    onScroll(() => {
      const line = innerHeight * (innerWidth < 800 ? .78 : .62);
      let i = 0;
      steps.forEach((s, j) => { if (s.getBoundingClientRect().top < line) i = j; });
      if (i !== now) set(i);
    });
  });

  /* ───────── Mundo: o globo preso gira com a rolagem; cada venda voa até a sua conta ───────── */
  later(function () {
    const pin = $("[data-world]");
    if (!pin) return;
    const chips = $$("[data-cc]", pin).map(el => ({ el, code: el.dataset.cc, on: false }));
    const home = { pt: "BR", en: "US", es: "MX" }[lang] || "BR";
    const g = globe($("canvas", pin), {
      lon: -70, lat: -14, steer: true, ease: 160, ring: .09, heat: Object.fromEntries(chips.map(c => [c.code, .95])),
      layout: (w, h) => w < 760 ? [w * .5, h * .74, Math.min(w * .62, h * .36)] : [w * .5, h * .95, Math.min(w * .46, h * .6)],
      after: project => chips.forEach(c => {
        const p = project(c.code), edge = Math.min(p.x, pin.clientWidth - p.x) - 46; // some antes de ser cortado pela borda
        const k = clamp((p.z - .22) / .2, 0, 1) * clamp(edge / 24, 0, 1);
        c.on = k > .8;
        c.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; c.el.style.opacity = k.toFixed(2);
      })
    });
    if (reduced) return;
    onScroll(() => {
      const r = pin.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1);
      g.turn(-78 + p * 200, -14 + 16 * Math.sin(p * Math.PI)); // baixo no começo: o Brasil aparece
    });
    let seen = false, n = 0;
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .3 }).observe(pin.firstElementChild);
    setInterval(() => {
      if (!seen || doc.hidden) return;
      const on = chips.filter(c => c.on && c.code !== home);
      if (!on.length) return;
      const c = on[n++ % on.length];
      g.pulse(c.code); g.arc(c.code, home);
      c.el.classList.remove("is-sale"); void c.el.offsetWidth; c.el.classList.add("is-sale");
    }, 950);
  });

  /* ───────── Gateways: a altura da torre é quantas formas ele cobre; o filtro ergue quem aceita ───────── */
  later(function () {
    const scene = $("[data-gates]");
    if (!scene) return;
    const H = 170, items = $$("[data-m]", scene), pills = $$("[data-f]", scene);
    items.forEach(el => {
      $(".gate-art", el).innerHTML = `<svg viewBox="-90 ${-H - 56} 180 ${H + 116}" aria-hidden="true">${ground}<g clip-path="url(#iso-floor)"><g class="gate-rise">${block(-H, H + 14, "gold", logo(el.dataset.src))}</g></g></svg>`;
    });
    function show(f) {
      pills.forEach(p => p.setAttribute("aria-pressed", String(p.dataset.f === f)));
      items.forEach(el => {
        const m = el.dataset.m.split(" "), ok = f === "all" || m.includes(f);
        el.classList.toggle("is-off", !ok);
        el.style.setProperty("--y", H - (f === "all" ? 34 + (+el.dataset.n) * 27 : ok ? 128 : 10));
      });
    }
    pills.forEach(p => p.addEventListener("click", () => show(p.dataset.f)));
    if (reduced || !root.classList.contains("js-motion")) return show("all");
    items.forEach(el => el.style.setProperty("--y", H + 4));
    once(scene, .35, () => show("all"));
  });

  /* ───────── Integrações: teclas; a onda acompanha o mouse ───────── */
  later(function () {
    const scene = $("[data-keys]");
    if (!scene) return;
    const keys = $$("[data-src]", scene);
    keys.forEach((el, i) => {
      el.style.setProperty("--i", i);
      $(".key-art", el).innerHTML = `<svg viewBox="-88 -100 176 172" aria-hidden="true"><g transform="scale(1.16)">${block(12, 8, "white")}</g><g class="key-in"><g class="key-lift">${block(-50, 64, "black", logo(el.dataset.src, el.dataset.plate))}</g></g></svg>`;
    });
    once(scene, .25, () => scene.classList.add("is-lit"));
    if (reduced || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    let boxes = null;
    scene.addEventListener("pointermove", e => {
      boxes = boxes || keys.map(k => { const r = k.getBoundingClientRect(); return [r.left + r.width / 2 + scrollX, r.top + r.height / 2 + scrollY]; });
      keys.forEach((k, i) => {
        const d = Math.hypot(e.pageX - boxes[i][0], e.pageY - boxes[i][1]);
        k.style.setProperty("--lift", (-30 * Math.max(0, 1 - d / 260) ** 1.6).toFixed(1) + "px");
      });
    });
    scene.addEventListener("pointerleave", () => keys.forEach(k => k.style.removeProperty("--lift")));
    addEventListener("resize", () => { boxes = null; });
  });

  /* ───────── Preço: simulador da taxa inicial de 3% ───────── */
  later(function () {
    const box = $("[data-calc]");
    if (!box) return;
    const input = $("input", box), [cur, d] = lang === "pt" ? ["R$ ", 2] : lang === "en" ? ["$", 2] : ["US$ ", 2];
    $(".calc-art", box).innerHTML = `<svg viewBox="-92 -170 184 256" aria-hidden="true"><g transform="scale(1.2)">${block(20, 9, "black")}</g><g transform="translate(0 20)" clip-path="url(#iso-floor)"><g class="calc-rise">${block(-130, 150, "gold")}${block(-150, 8, "white")}</g></g></svg>`;
    const paint = () => {
      const v = +input.value, fee = Math.round(v * 3) / 100;
      box.style.setProperty("--p", (v - input.min) / (input.max - input.min)); box.style.setProperty("--r", Math.sqrt((v - input.min) / (input.max - input.min)));
      $("[data-v]", box).textContent = cur + num(v); $("[data-fee]", box).textContent = cur + num(fee, d); $("[data-net]", box).textContent = cur + num(v - fee, d);
      input.setAttribute("aria-valuetext", cur + num(v));
    };
    input.addEventListener("input", paint); paint();
  });

  /* ───────── Miudezas da página ───────── */
  // Roleta das formas de pagamento no título: só entra depois de a imagem carregar
  (function () {
    const pay = $(".hm-hero .pay");
    if (!pay || reduced) return;
    const I = "/v4/images/", M = {
      stripe: ["logo-stripe.svg", "Stripe"], whop: ["logo-whop.svg", "Whop"], paypal: ["PayPal_Logo_Icon_2014.svg", "PayPal", 1], cashapp: ["pay/tile-cashapp.svg", "Cash App"],
      klarna: ["pay/tile-klarna.svg", "Klarna"], pix: ["pay/tile-pix.svg", "Pix"], applepay: ["pay/tile-applepay.svg", "Apple Pay"], googlepay: ["pay/tile-googlepay.svg", "Google Pay"]
    };
    const seq = [["stripe", "paypal"], ["stripe", "cashapp"], ["whop", "paypal"], ["whop", "pix"], ["stripe", "klarna"], ["stripe", "applepay"], ["stripe", "googlepay"]];
    const tiles = $$(".tile", pay), want = [...seq[0]];
    let i = 0;
    function swap(j, k) {
      want[j] = k;
      const f = doc.createElement("span"), im = new Image();
      f.className = "face pre" + (M[k][2] ? " pad" : ""); im.alt = M[k][1]; f.append(im);
      im.onload = () => {
        if (want[j] !== k) return;
        const old = $(".face:not(.out)", tiles[j]);
        tiles[j].append(f); f.getBoundingClientRect();
        requestAnimationFrame(() => { if (old) old.classList.add("out"); f.classList.remove("pre"); });
        setTimeout(() => { if (old) old.remove(); }, 700);
      };
      im.src = I + M[k][0];
    }
    setInterval(() => {
      if (doc.hidden || !started) return;
      i = (i + 1) % seq.length;
      seq[i].forEach((k, j) => { if (k !== want[j]) setTimeout(() => swap(j, k), j * 140); });
    }, 2400);
  })();

  // Perguntas: uma aberta por vez
  const faq = $$(".hm-faq details");
  faq.forEach(d => d.addEventListener("toggle", () => { if (d.open) faq.forEach(o => { if (o !== d) o.open = false; }); }));

  // Rolagem suave só com mouse; no toque a nativa é melhor e o Lenis nem baixa
  if (matchMedia("(pointer:fine)").matches && !reduced) {
    const s = doc.createElement("script");
    s.src = "/v4/vendor/lenis.min.js?v=5202334ef3";
    s.onload = () => {
      const lenis = window.__lenis = new Lenis({ lerp: .1, wheelMultiplier: 1 });
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
      $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
        const id = a.getAttribute("href"), t = id.length > 1 ? $(id) : null;
        if (id !== "#" && !t) return;
        e.preventDefault(); lenis.scrollTo(t || 0, { duration: 1.4, offset: t ? -88 : 0 });
      }));
    };
    doc.head.append(s);
  }

  /* ───────── Apoio ───────── */
  // cada cena de baixo monta na sua própria tarefa: no celular o topo pinta e responde antes delas
  function later(fn) { setTimeout(fn, 0); }
  function once(el, threshold, fn) {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold });
    io.observe(el);
  }
  // um ouvinte de rolagem para todas as cenas, uma vez por quadro
  function onScroll(fn) {
    if (!onScroll.all) {
      onScroll.all = [];
      let tick = false;
      const run = () => { tick = false; onScroll.all.forEach(f => f()); };
      const ask = () => { if (!tick) { tick = true; requestAnimationFrame(run); } };
      addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    }
    onScroll.all.push(fn);
    requestAnimationFrame(fn);
  }
})();
