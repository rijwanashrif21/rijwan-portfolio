/* =====================================================================
   CONTENT: all your personal details live here. Change text, links and
   photos in this object; the page fills itself in from it.
   ===================================================================== */
const CONTENT = {
  name: "Rijwan Ashrif",
  role: "Visualizer",
  cardCode: "ID · 2026 · RA-01",
  tagline: "I bring your imagination to life. Shape attention through creativity, And turn ideas into visual impact.",
  strapText: "VISUALIZER • BRAND DESIGNER • UI/UX DESIGNER • ",

  bio: [
    "I’m Rijwan Ashrif, a visualiser. I turn ideas that only exist in your head into images you can see and feel.",
    "I care about composition, light and mood, so every frame has a clear story. If you have a concept and want to see it come alive, I’d love to build it with you.",
  ],
  strengths: ["Composition", "Manipulation", "Storytelling"],
  skills: ["Composition", "Image Manipulation", "Colour Grading", "Visual Storytelling", "Vector Tracing", "Creative Concept Development", "Photo Retouching", "Typography", "Lighting & Shadow", "Perspective & Depth", "Layout Design", "Branding & Identity", "Photo Compositing", "Advertising Design", "Cinematic Visuals", "AI-Assisted Design"],

  // short code + name + badge colour
  tools: [
    { code: "Ps", name: "Photoshop", color: "#31a8ff" },
    { code: "Ai", name: "Illustrator", color: "#ff9a00" },
    { code: "Fg", name: "Figma", color: "#a259ff" },
    { code: "Xd", name: "Adobe XD", color: "#ff61f6" },
    { code: "Lr", name: "Lightroom", color: "#31a8ff" },
    { code: "Cl", name: "Claude", color: "#d97757" },
    { code: "GP", name: "ChatGPT", color: "#10a37f" },
  ],

  photos: {
    card: "assets/me-side.webp",     // ID card photo
    normal: "assets/me-front.webp?v=2",  // About photo
    hero: "assets/me-mask.webp?v=2",     // Spider-Man version (same size + framing as normal)
  },

  /* WORK, newest first.
     image: "assets/work/your-file.webp" (leave "" to show a placeholder)
     link:  the Behance project URL
     wide:  true makes the tile span two columns */
  behance: "https://www.behance.net/rezwanrez",
  // link: paste each project's Behance URL here; until then a click opens your Behance profile
  work: [
    { title: "Purple Headphones", category: "Product manipulation", image: "assets/work/01-purple-headphones.webp", link: "" },
    { title: "AXE Twist Splash", category: "Product manipulation", image: "assets/work/02-axe-twist.webp", link: "" },
    { title: "7UP Jungle Vines", category: "Product manipulation", image: "assets/work/03-7up-jungle.webp", link: "" },
    { title: "Lipton Peach Ice Tea", category: "Product manipulation", image: "assets/work/04-lipton-peach.webp", link: "" },
    { title: "Vampire Blood Perfume", category: "Product manipulation", image: "assets/work/05-vampire-blood.webp", link: "" },
    { title: "Levitating Gaming PC", category: "Product manipulation", image: "assets/work/06-gaming-pc.webp", link: "" },
    { title: "Fanta in the Moss", category: "Product manipulation", image: "assets/work/07-fanta.webp", link: "" },
    { title: "Heinz Tomato Field", category: "Product manipulation", image: "assets/work/08-heinz-ketchup.webp", link: "" },
    { title: "Lay's Cheese", category: "Product manipulation", image: "assets/work/09-lays-cheese.webp", link: "" },
    { title: "Mountain Dew Green Mist", category: "Product manipulation", image: "assets/work/10-mountain-dew.webp", link: "" },
    { title: "Dabur Honey Meadow", category: "Product manipulation", image: "assets/work/11-dabur-honey.webp", link: "" },
    { title: "AXE in Amber Smoke", category: "Product manipulation", image: "assets/work/12-axe-roped.webp", link: "" },
  ],

  process: [
    { title: "Brief & mood", text: "We talk through the idea, then I build a moodboard so we agree on the feeling before a pixel moves." },
    { title: "Composition & build", text: "Layout, perspective and the main elements come together: cut-outs, 3D and manipulation." },
    { title: "Light & colour", text: "Lighting, shadows and the colour grade tie everything into one believable image." },
    { title: "Polish & deliver", text: "Final details, sharpening and exports in every size you need, ready to post or print." },
  ],

  /* CLIENTS: full-colour logos: dark theme assets/clients/png/<logo>.webp, light theme assets/clients/png/light/<logo>.webp; w/h = balanced display size in px */
  clients: [
    { name: "Shell", logo: "shell", w: 63, h: 56 },
    { name: "Mercedes-Benz", logo: "mercedes", w: 56, h: 56 },
    { name: "Nazar", logo: "nazar", w: 140, h: 21 },
    { name: "Miniso", logo: "miniso", w: 106, h: 34 },
    { name: "Nest", logo: "nest", w: 101, h: 36 },
    { name: "Max", logo: "max", w: 103, h: 35 },
    { name: "Shanta Holdings", logo: "shanta", w: 123, h: 29 },
    { name: "Smashed Burgers", logo: "smashed", w: 65, h: 55 },
    { name: "Rustic Eatery", logo: "rustic", w: 54, h: 56 },
    { name: "Phoenix Insurance", logo: "phoenix", w: 111, h: 32 },
    { name: "NCC Bank", logo: "ncc", w: 119, h: 30 },
    { name: "Berger", logo: "berger", w: 80, h: 45 },
    { name: "Cheese Puffs", logo: "cheesepuffs", w: 88, h: 41 },
    { name: "Meena Bazar", logo: "meenabazar", w: 115, h: 31 },
    { name: "Manzar", logo: "manzar", w: 105, h: 34 },
    { name: "SJWS", logo: "sjws", w: 70, h: 52 },
    { name: "Zurr", logo: "zurr", w: 109, h: 33 },
  ],

  /* TESTIMONIALS: placeholders. Replace with real quotes from real clients before sharing the site. */
  testimonials: [
    { quote: "Working with him has been a great experience. His creativity, attention to detail, and graphic design skills consistently deliver impressive results. A dedicated and passionate designer who is a valuable part of any team. It's always a pleasure having someone so passionate on the team.", name: "Abid Nafee", role: "Creative Lead, DigiFix" },
    { quote: "I've worked with Rijwan for over 3.5 years. His creativity, professionalism, and reliability always stand out. He consistently delivers quality work and perfectly understands our brand's vision. Highly recommended. Wishing him continued success!", name: "Adnan Shah", role: "Founder, CityMash Properties" },
    { quote: "I've known Rijwan since the beginning of his career and have always admired his creativity and dedication. His attention to detail and commitment consistently deliver outstanding design work. Highly recommended as a talented and reliable designer!", name: "Atihar Hossen Mahir", role: "CEO, Weabers" },
    { quote: "Rijwan is a talented designer with a great creative vision and an eye for detail. His dedication, professionalism, and ability to turn ideas into impactful designs make him a valuable creative partner. I highly recommend him!", name: "Tonmoy Hassan", role: "Visual Designer, Hulkspire" },
    { quote: "Rijwan is one of the greatest designer I have ever seen in my entire career. His innovation on creativity amazes me. He is a bit slow, but this type of work does not come fast paced. I highly recommend him.", name: "Zubaer Alam Bihim", role: "Independent Senior Software Developer" },
  ],

  email: "rezwanashrif000@gmail.com",
  whatsapp: "+8801972653041",
  socials: [
    { name: "Behance", url: "https://www.behance.net/rezwanrez" },
    { name: "Facebook", url: "https://www.facebook.com/rijwanashrif29" },
    { name: "X", url: "https://x.com/Zekrom34964682" },
    { name: "Pinterest", url: "https://www.pinterest.com/rezwanrez/" },
  ],

  collab: { label: "let’s collab" }, // the goo button opens WhatsApp
};

/* ===================================================================== */
// Always open at the top: don't restore the old scroll position on reload,
// and drop a leftover #section from the address (e.g. after clicking "Work").
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
toTop();
addEventListener("load", toTop);
addEventListener("pageshow", (e) => { if (e.persisted) toTop(); }); // back/forward cache

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const waUrl = `https://wa.me/${CONTENT.whatsapp.replace(/\D/g, "")}`;

/* ---------- Fill in content ---------- */
function fill() {
  $$('[data-content="name"]').forEach((el) => (el.textContent = CONTENT.name));
  $$('[data-content="tagline"]').forEach((el) => (el.textContent = CONTENT.tagline));
  const [first, ...rest] = CONTENT.name.split(" ");
  $("#navName").innerHTML = `${esc(first)}<span class="last"> ${esc(rest.join(" "))}</span>`;
  $("#heroName").innerHTML = CONTENT.name.split(" ").map((w) => `<span>${esc(w)}</span>`).join("");
  $("#tools").innerHTML = CONTENT.tools.map((t) => `<li class="tool" style="--tc:${t.color}"><b>${esc(t.code)}</b>${esc(t.name)}</li>`).join("");

  const strip = CONTENT.skills.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#strip").innerHTML = strip + strip + strip + strip; // repeated so the loop never shows a gap

  $("#workMore").href = CONTENT.behance;
  const ph = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>`;
  $("#workGrid").innerHTML = CONTENT.work.map((w, i) => `
    <a class="tile${w.wide ? " tile--wide" : ""}" href="${esc(w.link || CONTENT.behance)}" target="_blank" rel="noopener">
      ${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy" decoding="async" />`
                : `<div class="tile__ph" style="--px:${20 + (i * 37) % 60}%;--py:${15 + (i * 23) % 50}%">${ph}<span>Your work ${String(i + 1).padStart(2, "0")}</span></div>`}
      <div class="tile__meta"><div><div class="tile__cat">${esc(w.category)}</div><div class="tile__title">${esc(w.title)}</div></div><span class="tile__arrow">↗</span></div>
    </a>`).join("");

  $("#steps").innerHTML = CONTENT.process.map((s, i) => `<li class="step"><span class="step__n">0${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");

  $("#bio").innerHTML = CONTENT.bio.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#strengths").innerHTML = CONTENT.strengths.map((s, i) => `<li><b>0${i + 1}</b>${esc(s)}</li>`).join("");

  // full-colour logos; they pop up on hover (see style.css)
  const logos = CONTENT.clients.map((c) => `<li title="${esc(c.name)}"><span class="logo" style="--w:${c.w}px"><img class="logo-d" src="assets/clients/png/${c.logo}.webp?v=3" alt="${esc(c.name)}" width="${c.w}" height="${c.h}" decoding="async"><img class="logo-l" src="assets/clients/png/light/${c.logo}.webp?v=3" alt="${esc(c.name)}" width="${c.w}" height="${c.h}" decoding="async"></span></li>`);
  // one set + an identical copy (hidden from screen readers) so the loop never shows a gap
  const set = logos.join("");
  $("#clientGrid").innerHTML = set + set.replace(/<li /g, '<li aria-hidden="true" ');

  $("#quotes").innerHTML = CONTENT.testimonials.map((t) => `
    <figure class="quote"><blockquote>${esc(t.quote)}</blockquote>
      <figcaption><span class="avatar">${esc(t.name.trim()[0] || "")}</span><span><strong>${esc(t.name)}</strong><small>${esc(t.role)}</small></span></figcaption>
    </figure>`).join("");

  const email = $("#emailLink"); email.textContent = CONTENT.email; email.href = `mailto:${CONTENT.email}`;
  const wa = $("#waLink"); wa.textContent = CONTENT.whatsapp.replace(/^(\+880)(\d{4})(\d{6})$/, "$1 $2-$3"); wa.href = waUrl;
  $("#waBtn").href = waUrl;
  $("#socials").innerHTML = CONTENT.socials.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`).join("");
  $("#year").textContent = new Date().getFullYear();

  const copy = $("#copyEmail");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(CONTENT.email); }
    catch { const t = document.createElement("textarea"); t.value = CONTENT.email; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    copy.textContent = "Copied ✓"; copy.classList.add("done");
    setTimeout(() => { copy.textContent = "Copy"; copy.classList.remove("done"); }, 1800);
  });
}

/* ---------- Loader: timecode, under 1 s ---------- */
function runLoader(done) {
  const el = $("#loader"), tc = $("#loaderTc");
  if (reduceMotion) { el.classList.add("done"); return done(); }
  const start = performance.now(), dur = 850;
  const pad = (n) => String(n).padStart(2, "0");
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur), f = Math.floor(t * 72); // 3 seconds of 24 fps footage
    tc.textContent = `00:00:${pad(Math.floor(f / 24))}:${pad(f % 24)}`;
    if (t < 1) requestAnimationFrame(tick);
    else { el.classList.add("done"); done(); }
  };
  requestAnimationFrame(tick);
}

/* ---------- Nav hide on scroll + progress line ---------- */
function initScroll() {
  const nav = $("#nav"), bar = $("#progress");
  let lastY = scrollY, ticking = false;
  const update = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle("hide", y > lastY && y > 140);
    document.documentElement.classList.toggle("past-hero", y > innerHeight * 0.6);
    lastY = y; ticking = false;
    updateProcess();
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Process timeline: tilts flat + playhead + steps light up ---------- */
let processEls = null;
// Pin the Process section while scrolling through it. Off for reduced motion or very short screens.
function setPin() {
  const root = document.documentElement;
  const pin = !reduceMotion && innerHeight >= 600;
  root.classList.toggle("pin", pin);
  root.classList.remove("pin-tight");
  const wrap = $(".process__pin > .wrap");
  // if centring would push the heading under the top of the screen / navbar, top-align instead
  if (pin && wrap) {
    const naturalTop = innerWidth > 820 ? (innerHeight - 120 - wrap.offsetHeight) / 2 : 60 + wrap.offsetHeight > innerHeight ? 0 : 60;
    if (naturalTop < 24) root.classList.add("pin-tight");
  }
}
setPin();
addEventListener("resize", () => { setPin(); updateProcess(); });

// Photoshop canvas: layers switch on from Background up to FX as you scroll
const PS_STAGES = [
  { layer: "base", name: "Background", tool: "gradient", hint: "Setting the mood…" },
  { layer: "subject", name: "Subject cut-out", tool: "lasso", hint: "Cutting out and placing the subject…" },
  { layer: "grade", name: "Colour grade", tool: "adjust", hint: "Grading light and colour…" },
  { layer: "fx", name: "Light leaks + grain", tool: "brush", hint: "Final polish, ready to export ✓" },
];
function updateProcess() {
  if (!processEls) processEls = { sec: $("#process"), ps: $("#ps"), steps: $$(".step"), layers: $$(".ps__layer"), tools: $$(".ps__tool"), name: $("#psLayerName"), hint: $("#psHint") };
  const { sec, ps, steps, layers, tools, name, hint } = processEls;
  const pinned = document.documentElement.classList.contains("pin");
  let p = 1;
  if (pinned) {
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    if (r.bottom < -100 || r.top > vh + 100) return;
    const scrolled = clamp(-r.top / Math.max(1, sec.offsetHeight - vh), 0, 1);
    p = clamp((scrolled - 0.04) / 0.84, 0, 1);
  }
  const stage = Math.min(3, Math.floor(p * 4 + 0.0001));   // 0..3, which step we're on
  PS_STAGES.forEach((st, i) => {
    const on = i <= stage;
    ps.classList.toggle(`show-${st.layer}`, on);
    const li = layers.find((l) => l.dataset.layer === st.layer);
    li.classList.toggle("on", on); li.classList.toggle("active", i === stage);
  });
  const cur = PS_STAGES[stage];
  tools.forEach((t) => t.classList.toggle("active", t.dataset.tool === cur.tool));
  name.textContent = cur.name; hint.textContent = cur.hint;
  ps.dataset.stage = cur.layer;
  steps.forEach((st, i) => st.classList.toggle("current", i === stage)); // all 4 always visible; current one highlighted
}

/* =====================================================================
   EFFECT 1: Hanging ID card (Verlet rope, 12 segments)
   ===================================================================== */
const IDCard = (() => {
  const SEGMENTS = 12, GRAVITY = 0.55, DAMPING = 0.982, MAX_SPEED = 16, CLIP_GAP = 16;
  const stage = $("#stage"), card = $("#card"), inner = $(".card__inner"), holo = $(".card__holo"), strap = $("#strapPath"), hint = $("#hint");
  let W, H, anchor, segLen, pts = [], cons = [], drag = null, hasDragged = false, settled = 0, still = 0, running = false, visible = true, built = false;

  $("#cardName").textContent = CONTENT.name;
  $("#cardRole").textContent = CONTENT.role;
  $("#cardCode").textContent = CONTENT.cardCode;
  $("#cardPhoto").src = CONTENT.photos.card;
  $("#strapText").textContent = CONTENT.strapText.repeat(10);

  const anchorX = () => stage.clientWidth * (innerWidth > 820 ? 0.7 : 0.5); // desktop: further right

  function build(drop = true) {
    W = card.offsetWidth; H = card.offsetHeight;
    const sh = stage.clientHeight, mobile = innerWidth <= 820;
    const restTop = mobile ? 140 : clamp((sh - H) / 2 - 70, 100, 260); // desktop: a little higher
    const ropeLen = Math.max(60, restTop - CLIP_GAP + 20);
    anchor = { x: anchorX(), y: -20 };
    segLen = ropeLen / SEGMENTS;
    pts = []; cons = [];
    const doDrop = drop && !reduceMotion;
    const lift = doDrop ? ropeLen + H + 60 : 0, sway = doDrop ? 90 : 0;
    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS, x = anchor.x + sway * t, y = anchor.y + i * segLen - lift * t;
      pts.push({ x, y, px: x, py: y, w: i === 0 ? 0 : 1 });
    }
    const clip = pts[SEGMENTS], top = clip.y + CLIP_GAP, cx = clip.x + (doDrop ? 30 : 0);
    [[cx - W / 2, top], [cx + W / 2, top], [cx + W / 2, top + H], [cx - W / 2, top + H]]
      .forEach(([x, y]) => pts.push({ x, y, px: x, py: y, w: 0.35 }));
    const [TL, TR, BR, BL] = [SEGMENTS + 1, SEGMENTS + 2, SEGMENTS + 3, SEGMENTS + 4];
    for (let i = 0; i < SEGMENTS; i++) cons.push({ a: i, b: i + 1, len: segLen, stretchOnly: true }); // pulls only, never pushes
    const d = Math.hypot(W / 2, CLIP_GAP), diag = Math.hypot(W, H);
    cons.push({ a: SEGMENTS, b: TL, len: d }, { a: SEGMENTS, b: TR, len: d },
      { a: TL, b: TR, len: W }, { a: TR, b: BR, len: H }, { a: BR, b: BL, len: W }, { a: BL, b: TL, len: H },
      { a: TL, b: BR, len: diag }, { a: TR, b: BL, len: diag });
    built = true;
    if (reduceMotion) for (let i = 0; i < 400; i++) step(); // settle instantly, show it hanging still
    card.classList.add("ready");
    render(); start();
  }

  const corners = () => pts.slice(SEGMENTS + 1, SEGMENTS + 5);

  function solve() {
    for (const c of cons) {
      const A = pts[c.a], B = pts[c.b];
      const dx = B.x - A.x, dy = B.y - A.y, dist = Math.hypot(dx, dy) || 0.0001;
      if (c.stretchOnly && dist <= c.len) continue;
      const diff = (dist - c.len) / dist, wsum = A.w + B.w;
      if (!wsum) continue;
      A.x += dx * diff * (A.w / wsum); A.y += dy * diff * (A.w / wsum);
      B.x -= dx * diff * (B.w / wsum); B.y -= dy * diff * (B.w / wsum);
    }
  }

  function bilinear(u, v) {
    const [a, b, c, d] = corners();
    return {
      x: (1 - u) * (1 - v) * a.x + u * (1 - v) * b.x + u * v * c.x + (1 - u) * v * d.x,
      y: (1 - u) * (1 - v) * a.y + u * (1 - v) * b.y + u * v * c.y + (1 - u) * v * d.y,
      w: [(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v],
    };
  }

  function step() {
    let motion = 0;
    for (const p of pts) {
      if (!p.w) continue;
      const vx = clamp((p.x - p.px) * DAMPING, -MAX_SPEED, MAX_SPEED);
      const vy = clamp((p.y - p.py) * DAMPING, -MAX_SPEED, MAX_SPEED);
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + GRAVITY;
      motion += Math.abs(vx) + Math.abs(vy);
    }
    if (drag) {
      const g = bilinear(drag.u, drag.v), dx = drag.x - g.x, dy = drag.y - g.y;
      corners().forEach((p, i) => { const k = g.w[i] * 1.6; p.x += dx * k; p.y += dy * k; p.px = lerp(p.px, p.x, 0.25); p.py = lerp(p.py, p.y, 0.25); });
    }
    for (let i = 0; i < 14; i++) solve();
    return motion;
  }

  function render() {
    const [TL, TR, , BL] = corners();
    const ax = (TR.x - TL.x) / W, ay = (TR.y - TL.y) / W, bx = (BL.x - TL.x) / H, by = (BL.y - TL.y) / H;
    card.style.transform = `matrix(${ax},${ay},${bx},${by},${TL.x},${TL.y})`;
    const cxv = (TL.x - TL.px + TR.x - TR.px) / 2, cyv = (TL.y - TL.py + BL.y - BL.py) / 2;
    const ry = clamp(cxv * 2.2, -40, 40), rx = clamp(-cyv * 1.2, -25, 25);
    inner.style.transform = `perspective(900px) rotateY(${ry}deg) rotateX(${rx}deg)`;
    holo.style.setProperty("--gx", `${50 + ry * 1.5 + Math.atan2(ay, ax) * 60}%`);
    holo.style.setProperty("--gy", `${50 + rx * 1.5}%`);
    let d = `M ${pts[0].x} ${pts[0].y - 40} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < SEGMENTS; i++) d += ` Q ${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
    d += ` L ${pts[SEGMENTS].x} ${pts[SEGMENTS].y + 6}`;
    strap.setAttribute("d", d);
    if (!hasDragged) {
      const [, , BR, BL2] = corners();
      hint.style.left = `${(BR.x + BL2.x) / 2}px`; hint.style.top = `${Math.max(BR.y, BL2.y) + 22}px`;
      settled = Math.abs(cxv) + Math.abs(cyv) < 0.6 ? settled + 1 : 0;
      hint.classList.toggle("show", settled > 30 || reduceMotion);
    }
  }

  // run only while something moves; stop at rest, restart on drag
  function loop() {
    if (!running) return;
    const m = step(); render();
    still = !drag && m < 0.05 * pts.length ? still + 1 : 0;
    if ((still > 90 && settled > 30) || !visible) { running = false; return; }
    requestAnimationFrame(loop);
  }
  function start() { if (!running && built && visible) { running = true; still = 0; requestAnimationFrame(loop); } }

  const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  card.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const p = local(e), [TL, TR, , BL] = corners();
    const ux = TR.x - TL.x, uy = TR.y - TL.y, vx = BL.x - TL.x, vy = BL.y - TL.y, rx = p.x - TL.x, ry = p.y - TL.y;
    drag = { u: clamp((rx * ux + ry * uy) / (W * W), 0, 1), v: clamp((rx * vx + ry * vy) / (H * H), 0, 1), ...p };
    card.classList.add("dragging"); card.setPointerCapture(e.pointerId);
    if (!hasDragged) { hasDragged = true; hint.classList.remove("show"); }
    start();
  });
  card.addEventListener("pointermove", (e) => { if (drag) Object.assign(drag, local(e)); });
  const release = () => {
    if (!drag) return;
    drag = null; card.classList.remove("dragging");
    pts.forEach((p) => { p.px = lerp(p.px, p.x, 0.6); p.py = lerp(p.py, p.y, 0.6); }); // tame the throw so it stays on screen
  };
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);

  let lastW = innerWidth;
  addEventListener("resize", () => {
    if (!built) return;
    const wasMobile = lastW <= 820, isMobile = innerWidth <= 820; lastW = innerWidth;
    if (wasMobile !== isMobile) { build(false); return; }
    const nx = anchorX(), dx = nx - anchor.x;
    pts.forEach((p) => { p.x += dx; p.px += dx; }); anchor.x = nx; pts[0].x = pts[0].px = nx;
    render(); start();
  });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe($("#hero"));

  return { build };
})();

/* =====================================================================
   EFFECT 2: Superhero mask reveal
   ===================================================================== */
function initReveal() {
  const SIZE = 0.2, PRESS = 0.32, SMOOTH = 0.18;
  const wrap = $("#reveal"), frame = $("#revealFrame"), layer = $("#revealLayer"), ring = $("#revealRing");
  $("#revealNormal").src = CONTENT.photos.normal;
  $("#revealHero").src = CONTENT.photos.hero;
  let tx = .5, ty = .5, x = .5, y = .5, r = 0, tr = 0, raf = null;
  const tick = () => {
    const k = reduceMotion ? 1 : SMOOTH;
    x = lerp(x, tx, k); y = lerp(y, ty, k); r = lerp(r, tr, reduceMotion ? 1 : 0.12);
    const w = frame.clientWidth, h = frame.clientHeight;
    layer.style.setProperty("--mx", `${x * w}px`);
    layer.style.setProperty("--my", `${y * h}px`);
    layer.style.setProperty("--r", `${r}px`);
    ring.style.transform = `translate(${x * w}px, ${y * h}px) translate(-50%, -50%)`;
    ring.style.width = ring.style.height = `${r * 2}px`;
    raf = Math.abs(r - tr) > 0.3 || Math.abs(x - tx) > 0.001 || Math.abs(y - ty) > 0.001 ? requestAnimationFrame(tick) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const setPos = (e) => { const b = frame.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = (e.clientY - b.top) / b.height; };
  frame.addEventListener("pointerenter", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * SIZE; wrap.classList.add("active"); kick(); });
  frame.addEventListener("pointermove", (e) => { setPos(e); if (tr < frame.clientWidth * SIZE && (e.pointerType === "mouse" || e.buttons)) tr = frame.clientWidth * SIZE; kick(); });
  frame.addEventListener("pointerleave", () => { tr = 0; wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointerdown", (e) => { setPos(e); if (r < 1) { x = tx; y = ty; } tr = frame.clientWidth * PRESS; wrap.classList.add("active"); frame.setPointerCapture(e.pointerId); kick(); });
  frame.addEventListener("pointerup", (e) => { tr = e.pointerType === "mouse" ? frame.clientWidth * SIZE : 0; if (!tr) wrap.classList.remove("active"); kick(); });
  frame.addEventListener("pointercancel", () => { tr = 0; wrap.classList.remove("active"); kick(); });
}

/* =====================================================================
   EFFECT 4: Cursor follower ring (dot + ring + halo)
   ===================================================================== */
function initCursor() {
  if (!finePointer || reduceMotion) return;
  const root = $("#cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring"), halo = $(".cursor__halo");
  let mx = -100, my = -100, rx = mx, ry = my, hx = mx, hy = my, raf = null;
  const HOVER = "a, button, .card, .tile, [data-cursor]";
  const tick = () => {
    rx = lerp(rx, mx, 0.2); ry = lerp(ry, my, 0.2);
    hx = lerp(hx, mx, 0.12); hy = lerp(hy, my, 0.12);
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    halo.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
    raf = Math.abs(hx - mx) + Math.abs(hy - my) > 0.1 ? requestAnimationFrame(tick) : null;
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    const t = e.target instanceof Element ? e.target : null;
    root.classList.toggle("hover", !!t?.closest(HOVER));
    root.classList.toggle("hidden", !!t?.closest("[data-nocursor]"));
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => root.classList.add("hidden"));
  document.documentElement.addEventListener("pointerenter", () => root.classList.remove("hidden"));
}

/* =====================================================================
   EFFECT 3: 3D "let's collab" goo button (Venom Button by exteestudio, MIT)
   ===================================================================== */
function initCollab() {
  const frame = $("#venomFrame"), hit = $("#venomHit");
  hit.textContent = CONTENT.collab.label;
  hit.href = waUrl;
  hit.setAttribute("aria-label", `${CONTENT.collab.label} on WhatsApp`);
  let geo = null, ready = false, rect = null;

  // "?goo=1" in the address forces the 3D button and clears a saved "too slow" result
  const slowKey = "goo-slow-until", force = /[?&]goo=1\b/.test(location.search);
  let slow = false;
  try {
    if (force) localStorage.removeItem(slowKey);
    localStorage.removeItem("goo-slow"); // old key from the first version
    slow = Number(localStorage.getItem(slowKey) || 0) > Date.now();
  } catch {}
  if (!finePointer || reduceMotion || (slow && !force)) { frame.remove(); return; }

  // Warm up first (the first frames include shader compiling and are always slow),
  // then time 5 real goo frames. Median over 10 ms = too slow, use the CSS pill.
  // If the frame can't be measured (opened as a file, or inside a preview), keep the 3D.
  function gpuFastEnough() {
    if (force) return true;
    let v, cv;
    try { const w = frame.contentWindow; v = w.VenomButton; cv = w.document.getElementById("stage"); } catch { return true; }
    if (!v || !cv) return true;
    try {
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const sync = () => { probe.drawImage(cv, 0, 0, 1, 1); probe.getImageData(0, 0, 1, 1); };
      v._debug.paused = true;
      for (let i = 0; i < 4; i++) { v._debug.advance(1 / 240); sync(); } // warm-up, not timed
      const t = [];
      for (let i = 0; i < 5; i++) { const s = performance.now(); v._debug.advance(1 / 240); sync(); t.push(performance.now() - s); }
      v._debug.paused = false;
      t.sort((a, b) => a - b);
      console.info(`[goo] frame ${t[2].toFixed(1)} ms`);
      return t[2] < 10;
    } catch { try { v._debug.paused = false; } catch {} return true; }
  }

  const measure = () => { rect = frame.getBoundingClientRect(); };
  const place = () => {
    if (!geo || !ready) return;
    measure();
    Object.assign(hit.style, { left: `${rect.left + geo.cx - geo.hw}px`, top: `${rect.top + geo.cy - geo.hh}px`, width: `${geo.hw * 2}px`, height: `${geo.hh * 2}px` });
  };
  const send = (t, e) => {
    if (!ready || !rect || !frame.contentWindow) return;
    frame.contentWindow.postMessage({ venom: "ptr", t, x: e ? e.clientX - rect.left : 0, y: e ? e.clientY - rect.top : 0, pt: e ? e.pointerType : "mouse" }, "*");
  };
  addEventListener("pointermove", (e) => send("move", e), { passive: true });
  addEventListener("pointerdown", (e) => send("down", e), { passive: true });
  addEventListener("pointerup", (e) => send("up", e), { passive: true });
  document.documentElement.addEventListener("pointerleave", () => send("leave"));
  addEventListener("blur", () => send("leave"));
  addEventListener("resize", () => { measure(); send("layout"); place(); });

  addEventListener("message", (m) => {
    if (m.source !== frame.contentWindow || !m.data) return;
    const d = m.data;
    if (d.venom === "layout") { geo = d; place(); }
    if (d.venom === "ready") setTimeout(() => {
      if (!gpuFastEnough()) { frame.remove(); try { localStorage.setItem(slowKey, String(Date.now() + 864e5)); } catch {} return; } // retry after a day
      ready = true; measure(); document.documentElement.classList.add("goo-ready"); place();
    }, 400);
    if (d.venom === "engaged") document.documentElement.classList.toggle("venom-engaged", !!d.on);
  });

  // load the heavy 3D last: ~3.5 s after the page, when idle
  const go = () => { frame.src = `collab/venom.html?label=${encodeURIComponent(CONTENT.collab.label)}`; };
  setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2000 }) : go()), 3500);
}


/* ---------- Light / dark theme toggle ---------- */
function initTheme() {
  const btn = $("#themeToggle"), root = document.documentElement, meta = $('meta[name="theme-color"]');
  const apply = (light) => {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    btn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    btn.title = light ? "Dark theme" : "Light theme";
    if (meta) meta.content = light ? "#f5f3ef" : "#121110";
  };
  apply(false); // every visit starts in the dark theme
  btn.addEventListener("click", () => {
    const light = root.dataset.theme !== "light";
    root.classList.add("theme-anim");
    apply(light);
    setTimeout(() => root.classList.remove("theme-anim"), 500);
  });
}

/* ---------- Start ---------- */
fill();
initTheme();
initScroll();
initReveal();
initCursor();
runLoader(() => IDCard.build(true));
setPin(); // re-check now that the step cards exist
addEventListener("load", () => { setPin(); updateProcess(); });
addEventListener("load", initCollab);

/* Korataki Extra Bold: switch the hero name + card name over only once the font file has loaded */
(function () {
  if (!document.fonts || !document.fonts.load) return;
  document.fonts.load('800 40px "Korataki"').then(function (f) {
    if (f && f.length) document.documentElement.classList.add("has-korataki");
  }).catch(function () {});
})();
