(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const small = () => innerWidth < 700;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  const motion = hasGSAP && !reduce;
  document.documentElement.classList.add(motion ? "motion" : "still");
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  const safe = (fn) => { try { fn(); } catch (e) { if (window.console) console.warn(e); } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const debounce = (fn, ms) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.2v13.6L19 12z"/></svg>';

  const VIDEOS = [
    ["ntMooW2DwVw", "Showreel 2019", "Dirección, cámara, color y posproducción", 4],
    ["CGccljx4QxQ", "Suave, de Mauna: video lyric oficial", "Edición y letras animadas, 2020", 25],
    ["TLjHcX4UPHg", "UniChef: cheesecake de maracuyá", "Dirección, producción y edición, 2020", 40],
    ["SRH1ImvnXFI", "UniChef: pamplona de cerdo", "Dirección, producción y edición, 2020", 45],
    ["rtvkiEu0xyo", "UniChef: postre de pan", "Dirección, producción y edición, 2020", 40],
    ["3GLjAoBXZV8", "Desnúdame, de Alejo Djoy: detrás de cámaras", "Cámara y edición, 2019", 15],
    ["kZLIan0Hr-E", "Prueba de color: La reina de la noche", "Etalonaje, 2019", 2],
    ["NsDssGC4P4o", "Photoshop desde cero", "Clase en video, proyecto personal", 60]
  ];
  const DESIGN = [
    ["cali-encuentro", "Alcaldía de Cali", "Invitación a un encuentro cultural", 720, 720],
    ["jdmaray", "Jdmaray Cali SPA", "Banner web", 720, 274],
    ["koala", "Koala con gafas y pipa", "Ilustración vectorial", 720, 720],
    ["sulmajafra", "Sulmajafra", "Logo", 720, 720],
    ["yumbo-tuberculosis", "Alcaldía de Yumbo", "Pieza para un conversatorio de salud", 720, 720],
    ["another-reality", "Another Reality VR", "Logo", 720, 720],
    ["homecare", "Homecare Ebenezer", "Banner web", 720, 274],
    ["agua-marina", "Agua Marina Esthetic", "Pieza para redes", 720, 720],
    ["virtuosa", "Virtuosa", "Pieza promocional", 720, 720],
    ["logo-navideno", "Logo navideño", "Identidad de temporada", 720, 720]
  ];
  const PHOTOS = [["Food styling",[["14f4fb_43e7da2457144bdb97f9a6ac7f11142f~mv2.jpg",1.501],["14f4fb_a30e8b1221fd4e09ad001b8b2c9f19b4~mv2.jpg",1.501],["14f4fb_b1f7b460c59040178ef0342379f16f26~mv2.png",1.501]]],["Fotografía de producto",[["14f4fb_bde31a4c87be49a1882327dacb0882e0~mv2.jpg",1.501],["14f4fb_09129e6b1cc648ed8f0dd806ea46ac95~mv2.jpg",1.501]]],["Retratos de estudio",[["14f4fb_4f61d7e9e3cd4da6ad6e6f649d2d9d05~mv2_d_4000_4000_s_4_2.jpg",1.0],["14f4fb_6fb679a244ef48de9ea749cbeb6e7824~mv2_d_4000_4000_s_4_2.jpg",1.0],["14f4fb_d66070ef8db64e62a7b7abffa3099d80~mv2_d_4000_5547_s_4_2.jpg",0.72],["14f4fb_5fb74448bec44efebd9d63489a942e4d~mv2.jpg",1.501],["14f4fb_a60c3996c5c443b6be56e08c91807dc9~mv2.png",1.501]]],["Book de modelos",[["14f4fb_963a7a6446284302a798edcf8457cffd~mv2_d_3471_3471_s_4_2.jpg",1.0],["14f4fb_62c1344e52a441daaa100e3400a6cc19~mv2_d_3176_4000_s_4_2.jpg",0.794],["14f4fb_88875e89e124451b8dfd1ec60f0e7e69~mv2_d_5491_3928_s_4_2.jpg",1.399],["14f4fb_3e4d4dde8e184350aa6a5a52141ec414~mv2_d_4000_6000_s_4_2.png",0.666],["14f4fb_28502a138679481f89b571e599cf0fc4~mv2.jpg",1.501]]],["Actriz: Sabrina",[["14f4fb_cfb665c8cecc4a3f915d59ecc7372cdf~mv2.png",1.501],["14f4fb_ccfb094089134b27a65b8008ab140548~mv2.jpg",0.666],["14f4fb_8cd04cc0174b4bc2b5fdd33f7c95bcee~mv2.jpg",1.597],["14f4fb_74ff5ed1e6a641ec8530ebb424a29590~mv2.jpg",0.666],["14f4fb_f2b9a122bb454eb18d439cf4aa55f621~mv2.jpg",0.666]]],["Artista: KAPO",[["14f4fb_b9505e5b99434479a64c516219d4ba31~mv2_d_5357_3912_s_4_2.jpg",1.37],["14f4fb_df15ab106fbb4b519ddcc1f23d435086~mv2_d_4000_4144_s_4_2.jpg",0.965],["14f4fb_c3a9c9a9eeea40e5a1b147b81234a83a~mv2_d_3662_4000_s_4_2.jpg",0.915]]],["Artistas emergentes",[["14f4fb_e82cdeeb1f354ca38150280d46c711ec~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_ace77dbc01c8427cbdda217f9ab1fe14~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_6a425cecae704f25aca53f67560a9169~mv2_d_6000_4000_s_4_2.jpg",1.501]]],["Experimental",[["14f4fb_3c6ea1e81a93400bb35024d9af900c58~mv2.jpg",1.501],["14f4fb_c7c328c79ef0435592619f0cc7ccbe8d~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_545f729dd5a845bcbdd114895dd988a4~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_6663382b6a134ee6ae6cf16348bf9375~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_5f6933f6ec6348999c18eb538412b6b8~mv2.jpg",1.501]]],["Naturaleza",[["14f4fb_f2a7ed1846ad41fa86dce3758b73a792~mv2.jpg",1.501],["14f4fb_5a786c1258bf4c26a079ad85b25813af~mv2.jpg",1.501],["14f4fb_c50af1954a4340858f6b59d67f59b974~mv2.png",1.501],["14f4fb_fc5461752fc54ada9334b00b39dc4282~mv2.jpg",1.0],["14f4fb_6ed08e70b70a40ca8ed663a1067d5485~mv2_d_6000_4000_s_4_2.jpg",1.501]]]];
  const TRACKS = [
    ["Alone", "Acústico y soul cinematográfico", "14f4fb_cec3885e857446d5bb03641eed32c0d8.mp3"],
    ["Trapped", "Tensión y percusión de acción", "14f4fb_4dd9a047e1694fd799a5de974a745fe1.mp3"],
    ["Rock Your Reel", "Rock alternativo de alta energía", "14f4fb_6a5c635e24cd44c59d95766e10c3ae17.mp3"],
    ["Rain", "Ambient y synthwave", "14f4fb_f898bea04df24d778cc63caa54c0e8d9.mp3"],
    ["Hades", "Darkwave y synth industrial", "14f4fb_c3a196ceaa134db4bf63c7c7ead10845.wav"],
    ["Sauvage", "Beat global y fusión urbana", "14f4fb_84e760602c584506aeb3a5d417a9dcf1.mp3"]
  ];
  const ACC = { inicio: "#7DD3C8", proyectos: "#E5484D", automatas: "#7FFF50", experiencia: "#FFB547", formacion: "#2F6BFF", video: "#FF3EA5", diseno: "#7C5CFF", fotografia: "#F2F2F2", sonido: "#22D3EE", "hoja-de-vida": "#7DD3C8" };
  const WIX = "https://static.wixstatic.com/media/";
  const wix = (id, w, h, mode = "fill") => `${WIX}${id}/v1/${mode}/w_${w},h_${h},al_c,q_80/${id.replace(/~.*$/, "")}.jpg`;
  const yt = (id, n = "mqdefault") => `https://i.ytimg.com/vi/${id}/${n}.jpg`;
  const YTO = "https://www.youtube-nocookie.com";

  /* Un solo audio o video con sonido a la vez */
  const Media = {
    cur: null, stop: null,
    claim(kind, stop) { if (this.cur && this.cur !== kind && this.stop) this.stop(); this.cur = kind; this.stop = stop; },
    release(kind) { if (this.cur === kind) { this.cur = null; this.stop = null; } }
  };
  let quiet = false;

  /* Muro del inicio */
  const flipImgs = [];
  safe(() => {
    const T = (src, ar, vid) => ({ src, ar, vid });
    const LOG = ["clara", "espy", "unichef", "suave"].map((n) => T(`img/logros/${n}.jpg`, 16 / 9));
    const VID = VIDEOS.map(([id]) => T(yt(id), 16 / 9, id));
    const DES = DESIGN.map(([s, , , w, h]) => T(`img/diseno/${s}-sm.jpg`, w / h));
    const PH = PHOTOS.map(([, a]) => T(wix(a[0][0], 360, 450), 4 / 5));
    const PH2 = PHOTOS.filter(([, a]) => a.length > 1).map(([, a]) => T(wix(a[1][0], 480, 320), 3 / 2));
    const ROWS = [[LOG[0], VID[1], LOG[1], VID[2], LOG[2], VID[0], LOG[3], VID[3]], DES, PH, [VID[4], PH2[0], VID[5], PH2[1], VID[6], PH2[2], VID[7], PH2[3], PH2[4]].filter(Boolean)];
    $$(".wall .row").forEach((row, r) => {
      const lane = document.createElement("div");
      lane.className = "lane";
      for (let k = 0; k < 2; k++) ROWS[r].forEach((t) => {
        const s = document.createElement("span");
        s.className = "tile" + (t.vid ? " v" : "");
        s.style.aspectRatio = t.ar.toFixed(4);
        const im = new Image();
        im.alt = ""; im.decoding = "async"; im.src = t.src;
        im.addEventListener("error", () => { im.style.opacity = "0"; });
        if (t.vid) { im.dataset.flip = t.vid; flipImgs.push(im); }
        s.append(im); lane.append(s);
      });
      row.append(lane);
    });
  });

  /* Cintas que se pueden arrastrar, lanzar o detener */
  safe(() => {
    const W1 = ["Inteligencia artificial", "Diseño de marca", "Producción audiovisual", "Motion graphics", "Marketing", "E-learning", "Tecnología digital", "Creatividad"];
    const W2 = ["Creatividad", "Fotografía", "Diseño sonoro", "Animación", "Identidad de marca", "Automatización", "Contenidos de formación", "Innovación"];
    const make = (el, words, base) => {
      const track = $(".band-track", el);
      const unit = words.map((w) => `<span>${esc(w)}</span>`).join("");
      let half = 0, x = 0, v = base, drag = false, lx = 0, lt = 0, hover = false;
      const fill = () => {
        track.innerHTML = unit;
        let n = 1;
        while (track.scrollWidth < el.clientWidth * 1.15 && n < 12) { track.insertAdjacentHTML("beforeend", unit); n++; }
        track.innerHTML = track.innerHTML + track.innerHTML;
        half = track.scrollWidth / 2;
      };
      fill();
      addEventListener("resize", debounce(fill, 200));
      el.addEventListener("pointerdown", (e) => { drag = true; el.classList.add("drag"); try { el.setPointerCapture(e.pointerId); } catch (_) {} lx = e.clientX; lt = performance.now(); v = 0; });
      el.addEventListener("pointermove", (e) => {
        if (!drag) return;
        const now = performance.now(), dx = e.clientX - lx;
        x += dx; v = v * 0.5 + (dx / Math.max(8, now - lt)) * 1000 * 0.5;
        lx = e.clientX; lt = now;
      });
      const up = () => { if (!drag) return; drag = false; el.classList.remove("drag"); v = Math.max(-4800, Math.min(4800, v)); };
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("lostpointercapture", up);
      if (fine) { el.addEventListener("pointerenter", () => { hover = true; }); el.addEventListener("pointerleave", () => { hover = false; }); }
      return (dt, kick) => {
        if (!drag) {
          const goal = hover ? 0 : base + kick * Math.sign(base || 1);
          v += (goal - v) * Math.min(1, dt * (hover ? 7 : 1.5));
          x += v * dt;
        }
        if (half > 0) x = (((x % half) + half) % half) - half;
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      };
    };
    const b1 = $(".band.b1"), b2 = $(".band.b2");
    if (!b1 || !b2) return;
    const speed = reduce ? 0 : 1;
    const steps = [make(b1, W1, -70 * speed), make(b2, W2, 56 * speed)];
    let on = true, last = 0, sy = scrollY, kick = 0;
    const loop = (now) => {
      if (!on) { last = 0; return; }
      requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      const dy = scrollY - sy; sy = scrollY;
      if (dt > 0) kick += (Math.min(900, Math.abs(dy / dt) * 0.5) - kick) * 0.12;
      steps.forEach((f) => f(dt, reduce ? 0 : kick));
    };
    requestAnimationFrame(loop);
    new IntersectionObserver(([en]) => { const was = on; on = en.isIntersecting; if (on && !was) requestAnimationFrame(loop); }).observe($(".bands"));
  });

  /* Previas de YouTube en silencio: solo las que están en pantalla */
  const previews = [];
  let ytSeq = 0;
  const ytMap = new Map();
  addEventListener("message", (e) => {
    if (e.origin !== YTO) return;
    let d;
    try { d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (_) { return; }
    const c = d && ytMap.get(d.id);
    if (c) c.msg(d);
  });
  class Preview {
    constructor(box, id, start) { this.box = box; this.id = id; this.start = start || 0; this.f = null; this.want = false; this.state = -2; this.ready = false; this.vis = 0; }
    create() {
      const wid = ++ytSeq;
      this.wid = wid; ytMap.set(wid, this); this.ready = false; this.loaded = false; this.state = -2;
      const f = document.createElement("iframe");
      f.title = ""; f.tabIndex = -1; f.setAttribute("aria-hidden", "true");
      f.allow = "autoplay; encrypted-media"; f.referrerPolicy = "strict-origin-when-cross-origin";
      f.src = `${YTO}/embed/${this.id}?enablejsapi=1&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0&loop=1&playlist=${this.id}&start=${this.start}&origin=${encodeURIComponent(location.origin)}&widgetid=${wid}`;
      f.addEventListener("load", () => { this.loaded = true; this.listen(); });
      this.box.prepend(f); this.f = f;
    }
    listen() {
      let n = 0;
      clearInterval(this.li);
      this.li = setInterval(() => { if (this.ready || ++n > 40 || !this.f) return clearInterval(this.li); this.post({ event: "listening", id: this.wid, channel: "widget" }); }, 250);
    }
    post(o) { if (!this.f || !this.loaded) return; try { this.f.contentWindow.postMessage(JSON.stringify(o), YTO); } catch (_) {} }
    cmd(func, args = []) { this.post({ event: "command", func, args, id: this.wid, channel: "widget" }); }
    msg(d) {
      if (d.event === "onReady" || d.event === "initialDelivery") { if (!this.ready) { this.ready = true; this.cmd("mute"); if (!this.want) this.cmd("pauseVideo"); } }
      const st = d.event === "onStateChange" ? d.info : d.info && d.info.playerState;
      if (typeof st === "number" && st !== this.state) { this.state = st; this.onState(st); }
    }
    onState(st) {
      clearTimeout(this.tm);
      if (st === 1 && !this.want) { this.cmd("pauseVideo"); return; }
      if (st === 1) this.tm = setTimeout(() => this.box.classList.add("live"), 3000);
      else this.box.classList.remove("live");
      if (st === 0) { this.cmd("seekTo", [this.start, true]); this.cmd("playVideo"); }
    }
    play() { this.want = true; clearTimeout(this.kill); if (!this.f) this.create(); else this.cmd("playVideo"); }
    pause() {
      if (!this.want && !this.f) return;
      this.want = false; clearTimeout(this.tm); this.box.classList.remove("live");
      if (this.f) { this.cmd("pauseVideo"); clearTimeout(this.kill); this.kill = setTimeout(() => this.destroy(), 40000); }
    }
    destroy() { if (this.want || !this.f) return; ytMap.delete(this.wid); clearInterval(this.li); this.f.remove(); this.f = null; }
  }
  const maxLive = () => (small() ? 2 : innerWidth < 1100 ? 4 : 9);
  const schedule = () => {
    if (quiet || document.hidden || reduce) { previews.forEach((p) => p.pause()); return; }
    const vis = previews.filter((p) => p.vis >= 0.35).sort((a, b) => b.vis - a.vis);
    const allow = new Set(vis.slice(0, maxLive()));
    previews.forEach((p) => (allow.has(p) ? p.play() : p.pause()));
  };
  const pvIO = "IntersectionObserver" in window ? new IntersectionObserver((es) => { es.forEach((en) => { en.target._pv.vis = en.isIntersecting ? en.intersectionRatio : 0; }); schedule(); }, { threshold: [0, 0.2, 0.35, 0.6, 0.85, 1] }) : null;
  const addPreview = (box) => {
    if (!box || box._pv || !pvIO) return;
    const p = new Preview(box, box.dataset.preview, +box.dataset.start || 0);
    box._pv = p; previews.push(p); pvIO.observe(box);
  };
  document.addEventListener("visibilitychange", schedule);

  /* Sala de video: pared de pantallas */
  safe(() => {
    const wall = $("#tvwall");
    if (!wall) return;
    const GLOW = ["#FF3EA5", "#22D3EE", "#FFE45E", "#7C5CFF", "#FF7A45", "#38F28A", "#4D7CFF", "#FF4D6D"];
    VIDEOS.forEach(([id, title, tag, start], i) => {
      const tv = document.createElement("div");
      tv.className = "tv" + (i === 0 ? " big" : "");
      tv.style.setProperty("--glow", GLOW[i % GLOW.length]);
      tv.innerHTML = `<div class="tv-screen prev" data-preview="${id}" data-start="${start}"><img class="poster" src="${yt(id, i === 0 ? "maxresdefault" : "mqdefault")}" alt="" decoding="async" fetchpriority="low"${i ? ` data-flip="${id}"` : ""}><button class="hit" type="button" data-yt="${id}" aria-label="Ver ${esc(title)} con sonido">${PLAY}</button><span class="tv-label"><b>${esc(title)}</b><small>${esc(tag)}</small></span></div>`;
      const po = $(".poster", tv);
      po.addEventListener("error", () => { if (!/hqdefault/.test(po.src)) po.src = yt(id, "hqdefault"); });
      wall.append(tv);
    });
    const cta = document.createElement("a");
    cta.className = "tv cta"; cta.href = "https://www.youtube.com/@javegapro"; cta.target = "_blank"; cta.rel = "noopener noreferrer";
    cta.style.setProperty("--glow", "#FF2244");
    cta.innerHTML = '<span class="tv-screen"><canvas class="noise" width="96" height="54" aria-hidden="true"></canvas><span>Más en YouTube<small>@javegapro</small></span></span>';
    wall.append(cta);
    const nc = $(".noise", cta), nx = nc.getContext("2d");
    let nOn = false, nLast = 0;
    const noise = (now) => {
      if (!nOn) return;
      requestAnimationFrame(noise);
      if (now - nLast < 80) return;
      nLast = now;
      const id = nx.createImageData(96, 54);
      for (let i = 0; i < id.data.length; i += 4) { const g = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = g; id.data[i + 3] = 255; }
      nx.putImageData(id, 0, 0);
    };
    new IntersectionObserver(([en]) => { const was = nOn; nOn = en.isIntersecting && !reduce; if (nOn && !was) requestAnimationFrame(noise); }).observe(cta);
  });
  $$(".prev[data-preview]").forEach(addPreview);

  /* Fotogramas que cambian en las miniaturas pequeñas (vista previa ligera) */
  safe(() => {
    if (reduce) return;
    const frames = ["mqdefault", "mq1", "mq2", "mq3"];
    let i = 0, heroOn = true;
    const tvFlips = $$(".tv .poster[data-flip]");
    new IntersectionObserver(([en]) => { heroOn = en.isIntersecting; }).observe($(".hero"));
    const start = () => {
      [...new Set([...flipImgs, ...tvFlips].map((im) => im.dataset.flip))].forEach((id) => frames.forEach((f) => { const p = new Image(); p.src = yt(id, f); }));
      setInterval(() => {
        if (document.hidden) return;
        i = (i + 1) % frames.length;
        if (heroOn && !small()) flipImgs.forEach((im) => { im.src = yt(im.dataset.flip, frames[i]); });
        tvFlips.forEach((im) => { if (!im.parentElement.classList.contains("live")) im.src = yt(im.dataset.flip, frames[i]); });
      }, 1100);
    };
    if (document.readyState === "complete") setTimeout(start, 1500); else addEventListener("load", () => setTimeout(start, 1500));
  });

  /* Reproductor de cine */
  const cinema = $("#cinema");
  let cinIdx = 0;
  safe(() => {
    if (!cinema) return;
    const frame = $("iframe", cinema), screen = $(".cin-screen", cinema), title = $("#cin-title"), count = $("#cin-count"), st = $(".cin-static", cinema);
    const sx = st.getContext("2d");
    st.width = 160; st.height = 90;
    const zap = () => {
      if (reduce) return;
      let n = 0;
      screen.classList.add("zap");
      const tick = () => {
        const id = sx.createImageData(160, 90);
        for (let i = 0; i < id.data.length; i += 4) { const g = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = g; id.data[i + 3] = 255; }
        sx.putImageData(id, 0, 0);
        if (++n < 9) requestAnimationFrame(tick); else screen.classList.remove("zap");
      };
      tick();
    };
    const load = (first) => {
      const [id, t, tag] = VIDEOS[cinIdx];
      title.textContent = `${t}. ${tag}`;
      count.textContent = `${cinIdx + 1} de ${VIDEOS.length}`;
      frame.title = t;
      frame.src = `${YTO}/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
      screen.classList.remove("on");
      void screen.offsetWidth;
      if (first && !reduce) screen.classList.add("on");
      if (!first) zap();
    };
    window.__openCinema = (id) => {
      const i = VIDEOS.findIndex((v) => v[0] === id);
      cinIdx = i < 0 ? 0 : i;
      Media.claim("video", () => { if (cinema.open) cinema.close(); });
      quiet = true; schedule();
      load(true);
      if (!cinema.open) cinema.showModal();
    };
    window.__chCinema = (d) => { cinIdx = (cinIdx + d + VIDEOS.length) % VIDEOS.length; load(false); };
    cinema.addEventListener("close", () => { frame.src = "about:blank"; Media.release("video"); quiet = false; schedule(); });
    cinema.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") window.__chCinema(1); if (e.key === "ArrowLeft") window.__chCinema(-1); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && cinema.open) { try { frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), YTO); } catch (_) {} } });
  });

  /* Visor de imágenes */
  const viewer = $("#viewer");
  let vItems = [], vIdx = 0;
  const vImg = viewer && $(".vw-stage img", viewer), vCap = $("#vw-cap"), vStrip = $("#vw-strip");
  const showV = () => {
    const it = vItems[vIdx];
    if (!it) return;
    vImg.classList.remove("pop");
    vImg.src = it.src; vImg.alt = it.alt || it.cap;
    void vImg.offsetWidth;
    if (!reduce) vImg.classList.add("pop");
    vCap.textContent = vItems.length > 1 ? `${it.cap} (${vIdx + 1} de ${vItems.length})` : it.cap;
    $$("button", vStrip).forEach((b, k) => b.classList.toggle("on", k === vIdx));
    const on = vStrip.children[vIdx];
    if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });
  };
  const openViewer = (items, i) => {
    if (!viewer) return;
    vItems = items; vIdx = i || 0;
    vStrip.innerHTML = items.length > 1 ? items.map((it, k) => `<button type="button" data-k="${k}" aria-label="Ver imagen ${k + 1}"><img src="${esc(it.thumb || it.src)}" alt="" loading="lazy"></button>`).join("") : "";
    $$(".vw-arrow", viewer).forEach((b) => { b.hidden = items.length < 2; });
    showV();
    if (!viewer.open) viewer.showModal();
  };
  const stepV = (d) => { vIdx = (vIdx + d + vItems.length) % vItems.length; showV(); };
  if (viewer) viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") stepV(1); if (e.key === "ArrowLeft") stepV(-1); });

  /* Flash de cámara */
  const flash = () => {
    if (reduce) return;
    const f = $(".flash"), st = $(".studio");
    f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
    if (st) { st.classList.add("flashing"); setTimeout(() => st.classList.remove("flashing"), 260); }
  };

  /* Diseño gráfico */
  safe(() => {
    const grid = $("#design-grid");
    if (!grid) return;
    DESIGN.forEach(([s, client, kind, w, h], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "post"; b.dataset.design = i;
      const im = new Image(w, h);
      im.alt = `${kind}: ${client}`; im.loading = "lazy"; im.decoding = "async"; im.src = `img/diseno/${s}-sm.jpg`;
      const cap = document.createElement("span");
      cap.className = "post-cap";
      cap.innerHTML = `<b>${esc(client)}</b><span>${esc(kind)}</span>`;
      b.append(im, cap); grid.append(b);
      if (fine && !reduce) {
        b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`); b.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`); });
        b.addEventListener("pointerleave", () => { b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); });
      }
    });
  });

  /* Fotografía */
  const SHOTS = [];
  safe(() => {
    const grid = $("#photo-grid"), fl = $("#photo-filters");
    if (!grid || !fl) return;
    PHOTOS.forEach(([title, arr], g) => arr.forEach(([id, ar], k) => SHOTS.push({ id, ar, title, g, k })));
    const btn = (label, val) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.dataset.filter = val; b.setAttribute("aria-pressed", String(val === "all")); fl.append(b); };
    btn("Todas", "all");
    PHOTOS.forEach(([t], g) => btn(t, String(g)));
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { const t = en.target; setTimeout(() => t.classList.add("dev"), 80 + Math.random() * 380); io.unobserve(t); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
    SHOTS.forEach((p, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "shot"; b.dataset.photo = i; b.dataset.g = p.g;
      const im = new Image(600, Math.round(600 / p.ar));
      im.alt = `${p.title}, foto ${p.k + 1}`; im.loading = "lazy"; im.decoding = "async"; im.src = wix(p.id, 640, 640, "fit");
      const sm = document.createElement("small");
      sm.textContent = p.title;
      b.append(im, sm); grid.append(b);
      if (io) io.observe(b); else b.classList.add("dev");
    });
    fl.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-filter]");
      if (!b) return;
      $$("button", fl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const val = b.dataset.filter;
      const shown = [];
      $$(".shot", grid).forEach((s) => { const on = val === "all" || s.dataset.g === val; s.hidden = !on; if (on) shown.push(s); });
      if (motion) gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.03, ease: "power3.out", clearProps: "opacity,transform" });
      if (hasGSAP) ScrollTrigger.refresh();
    });
  });

  /* Clics */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.tagName === "DIALOG") { t.close(); return; }
    const b = t.closest("button, a");
    if (!b) return;
    if (b.hasAttribute("data-close")) { b.closest("dialog").close(); return; }
    if (b.dataset.step) return stepV(+b.dataset.step);
    if (b.dataset.k) { vIdx = +b.dataset.k; return showV(); }
    if (b.dataset.ch) return window.__chCinema && window.__chCinema(+b.dataset.ch);
    if (b.dataset.yt) { e.preventDefault(); return window.__openCinema && window.__openCinema(b.dataset.yt); }
    if (b.dataset.img) return openViewer([{ src: b.dataset.img, cap: b.dataset.cap || "" }], 0);
    if (b.dataset.design) return openViewer(DESIGN.map(([s, c, k]) => ({ src: `img/diseno/${s}.jpg`, thumb: `img/diseno/${s}-sm.jpg`, cap: `${c}: ${k.toLowerCase()}` })), +b.dataset.design);
    if (b.dataset.photo) {
      const p = SHOTS[+b.dataset.photo];
      flash();
      const set = PHOTOS[p.g][1].map(([id]) => ({ src: wix(id, 1800, 1800, "fit"), thumb: wix(id, 160, 160, "fill"), cap: PHOTOS[p.g][0] }));
      setTimeout(() => openViewer(set, p.k), reduce ? 0 : 140);
    }
  });

  /* Cabecera: código de tiempo y color de cada sección */
  safe(() => {
    const bar = $("#timebar"), tc = $("#timecode");
    const pad = (n) => String(n).padStart(2, "0");
    const tcAt = (p) => { const f = Math.round(p * 150 * 25); return `00:${pad(Math.floor(f / 1500))}:${pad(Math.floor(f / 25) % 60)}:${pad(f % 25)}`; };
    let ticking = false;
    const on = () => { ticking = false; const max = document.documentElement.scrollHeight - innerHeight; const p = max > 0 ? Math.min(1, scrollY / max) : 0; bar.style.transform = `scaleX(${p})`; tc.textContent = tcAt(p); };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(on); } }, { passive: true });
    on();
    const links = $$(".nav a");
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      document.documentElement.style.setProperty("--acc", ACC[id] || "#7DD3C8");
      links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${id}`));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section").forEach((s) => io.observe(s));
  });

  /* Títulos: letras que cambian de peso */
  const titles = $$(".t");
  safe(() => {
    titles.forEach((h) => {
      h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
      $$(".w-strong, .w-thin", h).forEach((part) => {
        const words = part.textContent.split(/(\s+)/);
        part.textContent = "";
        words.forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { part.append(document.createTextNode(" ")); return; }
          const wd = document.createElement("span");
          wd.className = "wd"; wd.setAttribute("aria-hidden", "true");
          [...w].forEach((c) => { const ch = document.createElement("span"); ch.className = "ch"; ch.textContent = c; ch._w = part.classList.contains("w-thin") ? 200 : 900; wd.append(ch); });
          part.append(wd);
        });
      });
    });
    if (!motion || !fine) return;
    titles.forEach((h) => {
      const chars = $$(".ch", h);
      let rects = null, stamp = 0, raf = 0, px = 0, py = 0;
      const measure = () => { rects = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); stamp = performance.now(); };
      h.addEventListener("pointermove", (e) => {
        px = e.clientX; py = e.clientY;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!rects || performance.now() - stamp > 400) measure();
          chars.forEach((c, i) => { const d = Math.hypot(px - rects[i][0], py - rects[i][1]); const k = Math.max(0, 1 - d / 170); c.style.fontWeight = String(Math.round(c._w === 900 ? 900 - k * 720 : 200 + k * 700)); });
        });
      });
      h.addEventListener("pointerleave", () => { rects = null; gsap.to(chars, { fontWeight: (i) => chars[i]._w, duration: 0.7, ease: "power2.out" }); });
    });
  });

  /* Autómatas: matriz de píxeles */
  safe(() => {
    const pix = $(".aut .pix");
    if (!pix || reduce || !pix.getContext) return;
    const ctx = pix.getContext("2d"), S = 22, G = 5, lit = new Map();
    let w = 0, h = 0, cols = 1, rows = 1, run = false, last = 0;
    const size = () => { const r = pix.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; pix.width = Math.round(w * d); pix.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0); cols = Math.max(1, Math.ceil(w / S)); rows = Math.max(1, Math.ceil(h / S)); lit.clear(); };
    const light = (i, v) => lit.set(i, Math.max(v, lit.get(i) || 0));
    const tick = (t) => {
      if (!run) return;
      requestAnimationFrame(tick);
      if (t - last < 55) return;
      last = t;
      for (let k = 0; k < 5; k++) light((Math.random() * cols * rows) | 0, 0.4 + Math.random() * 0.6);
      ctx.clearRect(0, 0, w, h);
      lit.forEach((v, i) => {
        ctx.fillStyle = i % 7 === 0 ? `rgba(177,219,232,${(v * 0.5).toFixed(3)})` : `rgba(127,255,80,${(v * 0.55).toFixed(3)})`;
        ctx.fillRect((i % cols) * S + G / 2, ((i / cols) | 0) * S + G / 2, S - G, S - G);
        v -= 0.022; if (v > 0) lit.set(i, v); else lit.delete(i);
      });
    };
    size();
    addEventListener("resize", debounce(size, 150));
    pix.parentElement.addEventListener("pointermove", (e) => { const r = pix.getBoundingClientRect(), x = ((e.clientX - r.left) / S) | 0, y = ((e.clientY - r.top) / S) | 0; if (x >= 0 && x < cols && y >= 0 && y < rows) { light(y * cols + x, 1); if (x + 1 < cols) light(y * cols + x + 1, 0.6); } });
    new IntersectionObserver(([en]) => { const was = run; run = en.isIntersecting; if (run && !was) requestAnimationFrame(tick); }).observe(pix);
  });

  /* Experiencia: la línea de luz que recorre el camino */
  safe(() => {
    const road = $(".road");
    if (!road) return;
    const svg = $(".road-svg", road), base = $(".road-base", svg), glow = $(".road-glow", svg), light = $(".road-light", svg), head = $(".road-head", svg);
    const stops = $$(".stop", road);
    let len = 1, fr = [], prog = motion ? 0 : 1;
    const deploy = (s) => {
      s.classList.add("on");
      const ch = $(".chap", s);
      if (!motion || !ch) return;
      gsap.fromTo(ch, { clipPath: "inset(0% 0% 100% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.1, ease: "expo.out", clearProps: "clipPath" });
      gsap.from($$(".yrs, h3, .org, li, .media, .more", ch), { y: 22, opacity: 0, duration: 0.6, stagger: 0.05, delay: 0.12, ease: "power3.out", clearProps: "transform,opacity" });
      const by = $(".bigyear span", s), y = by ? parseInt(by.textContent, 10) : 0;
      if (y) { const o = { v: y - 40 }; gsap.to(o, { v: y, duration: 1.3, ease: "power3.out", onUpdate: () => { by.textContent = String(Math.round(o.v)); } }); }
    };
    const set = (p) => {
      prog = p;
      const off = len * (1 - p);
      light.style.strokeDashoffset = off; glow.style.strokeDashoffset = off;
      const pt = light.getPointAtLength(Math.max(0, Math.min(len, len * p)));
      head.setAttribute("cx", pt.x); head.setAttribute("cy", pt.y);
      stops.forEach((s, i) => { if (p >= fr[i] - 0.004 && !s.classList.contains("on")) deploy(s); });
    };
    const build = () => {
      const bx = road.getBoundingClientRect();
      const pts = stops.map((s) => { const n = $(".node", s).getBoundingClientRect(); return [n.left + n.width / 2 - bx.left, n.top + n.height / 2 - bx.top]; });
      if (!pts.length) return;
      const amp = innerWidth > 900 ? 70 : 8;
      let d = `M ${pts[0][0].toFixed(1)} ${Math.max(0, pts[0][1] - 160).toFixed(1)} L ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      const segs = [d];
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], s = i % 2 ? 1 : -1, dy = y1 - y0;
        d += ` C ${(x0 + s * amp).toFixed(1)} ${(y0 + dy * 0.35).toFixed(1)} ${(x1 + s * amp).toFixed(1)} ${(y1 - dy * 0.35).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
        segs.push(d);
      }
      svg.setAttribute("viewBox", `0 0 ${bx.width.toFixed(1)} ${bx.height.toFixed(1)}`);
      [base, glow, light].forEach((p) => p.setAttribute("d", d));
      len = light.getTotalLength() || 1;
      const tmp = document.createElementNS("http://www.w3.org/2000/svg", "path");
      svg.append(tmp);
      fr = segs.map((sd) => { tmp.setAttribute("d", sd); return tmp.getTotalLength() / len; });
      tmp.remove();
      [glow, light].forEach((p) => { p.style.strokeDasharray = `${len} ${len}`; });
      set(prog);
    };
    build();
    addEventListener("resize", debounce(build, 150));
    if (hasGSAP) ScrollTrigger.addEventListener("refresh", build);
    if (motion) {
      gsap.set($$(".chap", road), { clipPath: "inset(0% 0% 100% 0% round 22px)" });
      ScrollTrigger.create({ trigger: road, start: "top 72%", end: "bottom 70%", onUpdate: (st) => set(st.progress), onRefresh: (st) => set(st.progress) });
    } else set(1);
  });

  /* Más experiencia y formación: circuito por años */
  safe(() => {
    const board = $(".board");
    if (!board) return;
    const NS = "http://www.w3.org/2000/svg";
    const svg = $(".traces", board), gb = $(".tr-base", svg), gl = $(".tr-lit", svg), sb = $(".spine-base", svg), sg = $(".spine-glow", svg), sl = $(".spine-light", svg), sh = $(".spine-head", svg);
    const rows = $$(".yrow", board);
    let len = 1, top = 0, sx = 0, fr = [], lit = [], prog = motion ? 0 : 1;
    const mk = (d, cls, g) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); if (cls) p.setAttribute("class", cls); g.append(p); return p; };
    const set = (p) => {
      prog = p;
      const off = len * (1 - p);
      sl.style.strokeDashoffset = off; sg.style.strokeDashoffset = off;
      sh.setAttribute("cx", sx); sh.setAttribute("cy", top + len * p);
      rows.forEach((r, i) => {
        const on = p >= fr[i] - 0.002;
        if (on === r.classList.contains("on")) return;
        r.classList.toggle("on", on);
        (lit[i] || []).forEach(([a, b]) => { a.style.strokeDashoffset = on ? "0" : a.dataset.len; b.classList.toggle("on", on); });
      });
    };
    const build = () => {
      const bx = board.getBoundingClientRect();
      gb.textContent = ""; gl.textContent = ""; lit = [];
      const chips = rows.map((r) => { const c = $(".chip", r).getBoundingClientRect(); return { x: c.left + c.width / 2 - bx.left, y: c.top + c.height / 2 - bx.top, l: c.left - bx.left, r: c.right - bx.left }; });
      if (!chips.length) return;
      const wide = innerWidth > 860;
      sx = chips[0].x;
      top = Math.max(0, chips[0].y - 70);
      const bottom = chips[chips.length - 1].y + 30;
      len = bottom - top;
      const d = `M ${sx.toFixed(1)} ${top.toFixed(1)} V ${bottom.toFixed(1)}`;
      [sb, sg, sl].forEach((p) => p.setAttribute("d", d));
      [sg, sl].forEach((p) => { p.style.strokeDasharray = `${len} ${len}`; });
      fr = chips.map((c) => (c.y - top) / len);
      svg.setAttribute("viewBox", `0 0 ${bx.width.toFixed(1)} ${bx.height.toFixed(1)}`);
      rows.forEach((r, i) => {
        const c = chips[i], pairs = [];
        $$(".it", r).forEach((it) => {
          const b = it.getBoundingClientRect();
          const iy = b.top + Math.min(34, b.height / 2) - bx.top;
          let dd;
          if (wide && it.classList.contains("x")) { const ex = b.right - bx.left, mx = (c.l + ex) / 2; dd = `M ${c.l.toFixed(1)} ${c.y.toFixed(1)} H ${mx.toFixed(1)} V ${iy.toFixed(1)} H ${ex.toFixed(1)}`; }
          else { const ex = b.left - bx.left, mx = (c.r + ex) / 2; dd = `M ${c.r.toFixed(1)} ${c.y.toFixed(1)} H ${mx.toFixed(1)} V ${iy.toFixed(1)} H ${ex.toFixed(1)}`; }
          mk(dd, "", gb);
          const a = mk(dd, "", gl), f = mk(dd, "flow", gl);
          const L = a.getTotalLength();
          a.dataset.len = String(L); a.style.strokeDasharray = `${L} ${L}`; a.style.strokeDashoffset = String(L);
          pairs.push([a, f]);
        });
        lit.push(pairs);
        r.classList.remove("on");
      });
      set(prog);
    };
    build();
    addEventListener("resize", debounce(build, 150));
    if (hasGSAP) ScrollTrigger.addEventListener("refresh", build);
    if (motion) ScrollTrigger.create({ trigger: board, start: "top 70%", end: "bottom 72%", onUpdate: (st) => set(st.progress), onRefresh: (st) => set(st.progress) });
    else set(1);
  });

  /* Diseño sonoro: reproductor y visualizador */
  safe(() => {
    const list = $("#tracklist"), audio = $("#audio"), btn = $("#viz-play"), seek = $("#seek"), tEl = $("#viz-time"), nt = $("#now-title"), ng = $("#now-genre"), canvas = $("#viz-canvas");
    if (!list || !audio || !canvas) return;
    TRACKS.forEach(([t, g], i) => {
      const li = document.createElement("li");
      li.innerHTML = `<button class="trk" type="button" data-trk="${i}"><span class="trk-n">${String(i + 1).padStart(2, "0")}</span><span><b>${esc(t)}</b><small>${esc(g)}</small></span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>`;
      list.append(li);
    });
    let cur = -1, actx = null, an = null, freq = null, seeking = false;
    const graph = () => {
      if (actx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        actx = new AC();
        const src = actx.createMediaElementSource(audio);
        an = actx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = 0.8;
        src.connect(an); an.connect(actx.destination);
        freq = new Uint8Array(an.frequencyBinCount);
      } catch (_) { an = null; }
    };
    const sync = () => $$(".trk", list).forEach((b, k) => { b.classList.toggle("on", k === cur); b.classList.toggle("playing", k === cur && !audio.paused); b.setAttribute("aria-pressed", String(k === cur && !audio.paused)); });
    const load = (i) => { cur = i; const [t, g, f] = TRACKS[i]; audio.src = `https://static.wixstatic.com/mp3/${f}`; nt.textContent = t; ng.textContent = g; seek.value = 0; tEl.textContent = "0:00"; sync(); };
    const play = (i) => {
      if (i !== undefined && i !== cur) load(i);
      if (cur < 0) load(0);
      graph();
      if (actx && actx.state === "suspended") actx.resume().catch(() => {});
      Media.claim("audio", () => audio.pause());
      const pr = audio.play();
      if (pr && pr.catch) pr.catch(() => {});
    };
    list.addEventListener("click", (e) => { const b = e.target.closest(".trk"); if (!b) return; const i = +b.dataset.trk; if (i === cur && !audio.paused) audio.pause(); else play(i); });
    btn.addEventListener("click", () => { if (audio.paused) play(); else audio.pause(); });
    audio.addEventListener("play", () => { btn.classList.add("playing"); btn.setAttribute("aria-label", "Pausar"); sync(); });
    audio.addEventListener("pause", () => { btn.classList.remove("playing"); btn.setAttribute("aria-label", "Reproducir"); Media.release("audio"); sync(); });
    audio.addEventListener("ended", () => play((cur + 1) % TRACKS.length));
    const fmt = (s) => (!isFinite(s) ? "0:00" : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`);
    audio.addEventListener("timeupdate", () => { tEl.textContent = fmt(audio.currentTime); if (!seeking && audio.duration) seek.value = String(Math.round((audio.currentTime / audio.duration) * 1000)); });
    seek.addEventListener("input", () => { seeking = true; if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration; });
    seek.addEventListener("change", () => { seeking = false; });
    document.addEventListener("visibilitychange", () => { if (document.hidden && !audio.paused) audio.pause(); });

    const ctx = canvas.getContext("2d");
    const COLORS = ["#FF3E9A", "#22D3EE", "#FFE45E", "#8B5CF6", "#38F28A", "#FF7A45"];
    let W = 0, H = 0, run = false, last = 0, B = 0, M = 0, HI = 0, bAvg = 0, lastBeat = 0, pulse = 0, hue = 310, px = 0.5, py = 0.45, tx = 0.5, ty = 0.45;
    const parts = [];
    const t0 = performance.now();
    const size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0); };
    size();
    addEventListener("resize", debounce(size, 150));
    const burst = (x, y, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 60 + Math.random() * 280; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, size: 3 + Math.random() * 8, k: i % 4, c: COLORS[i % COLORS.length], r: Math.random() * 6 }); } if (parts.length > 260) parts.splice(0, parts.length - 260); };
    const shape = (k, s, stroke) => {
      ctx.beginPath();
      if (k === 0) { ctx.moveTo(0, -s); ctx.lineTo(s * 0.87, s * 0.5); ctx.lineTo(-s * 0.87, s * 0.5); ctx.closePath(); ctx.fill(); }
      else if (k === 1) ctx.fillRect(-s / 2, -s / 2, s, s);
      else if (k === 2) { ctx.arc(0, 0, s / 2, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.arc(0, 0, s / 2, 0, Math.PI * 2); if (stroke) ctx.stroke(); else ctx.fill(); }
    };
    const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += freq[i]; return s / ((b - a) * 255); };
    canvas.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; });
    canvas.addEventListener("pointerleave", () => { tx = 0.5; ty = 0.45; });
    canvas.addEventListener("pointerdown", (e) => { const r = canvas.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top, 22); pulse = 1; if (audio.paused) play(); });
    const draw = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      const t = (now - t0) / 1000;
      const live = an && freq && !audio.paused;
      let bass, mid, high;
      if (live) { an.getByteFrequencyData(freq); bass = avg(1, 10); mid = avg(10, 80); high = avg(80, 360); }
      else { bass = 0.2 + 0.08 * Math.sin(t * 1.6); mid = 0.15 + 0.05 * Math.sin(t * 1.1 + 1); high = 0.08 + 0.04 * Math.sin(t * 2.3 + 2); }
      B += (bass - B) * 0.35; M += (mid - M) * 0.25; HI += (high - HI) * 0.25;
      bAvg += (bass - bAvg) * 0.04;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      const cx = W * (0.5 + (px - 0.5) * 0.2), cy = H * (0.42 + (py - 0.45) * 0.2);
      if (live && bass > bAvg * 1.25 && bass > 0.3 && now - lastBeat > 220) { lastBeat = now; pulse = 1; burst(cx, cy, 8 + Math.round(B * 16)); }
      pulse *= 0.9;
      hue = (hue + dt * (10 + HI * 120)) % 360;
      const R = Math.min(W, H) * 0.18;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(10,4,22,.24)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      const N = 96, ring = R * (1.45 + B * 0.3 + pulse * 0.08);
      ctx.lineWidth = Math.max(2, R * 0.03);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + t * 0.12;
        const v = live ? freq[Math.floor(2 + Math.pow(i / N, 1.7) * 330)] / 255 : 0.18 + 0.14 * Math.sin(t * 2 + i * 0.45);
        const ln = 4 + v * v * R * 1.25;
        ctx.strokeStyle = `hsla(${(hue + i * 2.4) % 360},95%,62%,${(0.3 + v * 0.65).toFixed(2)})`;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * ring, cy + Math.sin(a) * ring); ctx.lineTo(cx + Math.cos(a) * (ring + ln), cy + Math.sin(a) * (ring + ln)); ctx.stroke();
      }
      for (let i = 0; i < 14; i++) {
        const band = i % 3 === 0 ? B : i % 3 === 1 ? M : HI;
        if (band < 0.1) continue;
        const orbit = R * (2.15 + (i % 4) * 0.26 + band * 0.55), dir = i % 2 ? 1 : -1;
        const a = t * (0.22 + (i % 5) * 0.06) * dir + (i / 14) * Math.PI * 2;
        const s = 5 + band * R * 0.34;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * orbit, cy + Math.sin(a) * orbit * 0.8);
        ctx.rotate(t * (0.8 + band * 3) * dir);
        ctx.globalAlpha = Math.min(1, band * 1.7);
        ctx.fillStyle = COLORS[i % COLORS.length]; ctx.strokeStyle = COLORS[(i + 2) % COLORS.length]; ctx.lineWidth = 2.5;
        shape(i % 4, s, true);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      const P = 72, pts = [];
      for (let i = 0; i < P; i++) {
        const a = (i / P) * Math.PI * 2;
        const r = R * (0.84 + B * 0.6 + pulse * 0.14) + Math.sin(a * 3 + t * 1.3) * R * (0.05 + M * 0.24) + Math.sin(a * 5 - t * 1.7) * R * (0.03 + HI * 0.26) + Math.sin(a * 9 + t * 3.1) * R * HI * 0.12;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.4, R * 0.1, cx, cy, R * 1.7);
      g.addColorStop(0, `hsla(${hue},100%,72%,.96)`); g.addColorStop(0.5, `hsla(${(hue + 60) % 360},95%,56%,.88)`); g.addColorStop(1, `hsla(${(hue + 150) % 360},90%,45%,.62)`);
      ctx.fillStyle = g;
      if (!small()) { ctx.shadowColor = `hsla(${hue},100%,60%,.8)`; ctx.shadowBlur = 26 + B * 40; }
      ctx.beginPath();
      for (let i = 0; i <= P; i++) { const p0 = pts[i % P], p1 = pts[(i + 1) % P], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2; if (i === 0) ctx.moveTo(mx, my); else ctx.quadraticCurveTo(p0[0], p0[1], mx, my); }
      ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255,255,255,.22)";
      ctx.beginPath(); ctx.ellipse(cx - R * 0.3, cy - R * 0.34, R * 0.24, R * 0.12, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "lighter";
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= dt * 1.05;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        p.vx *= 0.97; p.vy *= 0.97; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 4;
        ctx.globalAlpha = p.life; ctx.fillStyle = p.c; ctx.strokeStyle = p.c; ctx.lineWidth = 2;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); shape(p.k, p.size * (1.4 - p.life * 0.4), true); ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    };
    const loop = (now) => { if (!run) { last = 0; return; } requestAnimationFrame(loop); draw(now); };
    new IntersectionObserver(([en]) => {
      if (!en.isIntersecting && !audio.paused) audio.pause();
      const was = run; run = en.isIntersecting && !reduce;
      if (run && !was) requestAnimationFrame(loop);
      if (reduce && en.isIntersecting) draw(performance.now());
    }, { threshold: 0 }).observe($("#sonido"));
  });

  /* Partículas al hacer clic */
  safe(() => {
    if (reduce) return;
    const c = $(".fx"), x = c.getContext("2d");
    let ps = [], run = false, last = 0;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(innerWidth * d); c.height = Math.round(innerHeight * d); x.setTransform(d, 0, 0, d, 0, 0); };
    size();
    addEventListener("resize", debounce(size, 150));
    const loop = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      x.clearRect(0, 0, innerWidth, innerHeight);
      ps = ps.filter((p) => (p.life -= dt * 1.6) > 0);
      ps.forEach((p) => {
        p.vy += 560 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 8;
        x.globalAlpha = Math.min(1, p.life * 1.4); x.fillStyle = p.c; x.strokeStyle = p.c; x.lineWidth = 2;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.beginPath();
        if (p.k === 0) { x.moveTo(0, -p.s); x.lineTo(p.s * 0.87, p.s * 0.5); x.lineTo(-p.s * 0.87, p.s * 0.5); x.closePath(); x.fill(); }
        else if (p.k === 1) x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
        else if (p.k === 2) { x.arc(0, 0, p.s / 2, 0, 7); x.fill(); }
        else { x.arc(0, 0, p.s / 2 + 1, 0, 7); x.stroke(); }
        x.restore();
      });
      x.globalAlpha = 1;
      if (ps.length) requestAnimationFrame(loop); else { run = false; last = 0; x.clearRect(0, 0, innerWidth, innerHeight); }
    };
    document.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      const t = e.target.closest("a, button, .trk, input[type=range]");
      if (!t || t.closest(".band")) return;
      const acc = getComputedStyle(document.documentElement).getPropertyValue("--acc").trim() || "#7DD3C8";
      const cols = [acc, "#FF3EA5", "#22D3EE", "#FFE45E", "#7C5CFF", "#38F28A"];
      for (let i = 0; i < 14; i++) { const a = Math.random() * Math.PI * 2, s = 140 + Math.random() * 300; ps.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, life: 1, k: i % 4, s: 4 + Math.random() * 6, r: Math.random() * 6, c: cols[i % cols.length] }); }
      if (!run) { run = true; requestAnimationFrame(loop); }
    }, { passive: true });
  });

  /* Botones magnéticos */
  safe(() => {
    if (!fine || reduce) return;
    $$(".magnet").forEach((b) => {
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 12}px ${((e.clientY - r.top) / r.height - 0.5) * 10}px`; });
      b.addEventListener("pointerleave", () => { b.style.translate = "0 0"; });
    });
  });

  /* Movimiento con GSAP */
  safe(() => {
    if (!motion) return;
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro.from(".kicker", { y: 16, opacity: 0, duration: 0.8, clearProps: "transform,opacity" }, 0.1)
      .from(".name .ln > span", { yPercent: 110, duration: 1.2, stagger: 0.12, clearProps: "transform" }, 0.15)
      .from(".role", { y: 14, opacity: 0, duration: 0.7, clearProps: "transform,opacity" }, 0.5)
      .from(".sub", { y: 14, opacity: 0, duration: 0.7, clearProps: "transform,opacity" }, 0.6)
      .from(".disc li", { y: 12, opacity: 0, duration: 0.5, stagger: 0.04, clearProps: "transform,opacity" }, 0.7)
      .from(".cta-row .btn, .cta-row .social a", { y: 16, opacity: 0, duration: 0.6, stagger: 0.05, clearProps: "transform,opacity" }, 0.8)
      .from(".stats > div", { y: 16, opacity: 0, duration: 0.7, stagger: 0.08, clearProps: "transform,opacity" }, 0.95)
      .from(".wall", { opacity: 0, scale: 1.12, duration: 2 }, 0)
      .from(".bands", { yPercent: 70, opacity: 0, duration: 1.3, clearProps: "transform,opacity" }, 0.55)
      .from(".cue", { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.6)", clearProps: "transform" }, 1.15);
    const cnt = $(".stats [data-count]");
    if (cnt) { const o = { v: 0 }; gsap.to(o, { v: +cnt.dataset.count, duration: 1.4, delay: 1, ease: "power2.out", onUpdate: () => { cnt.textContent = `+${Math.round(o.v)}`; } }); }

    const rws = $$(".rw");
    if (rws.length > 1) {
      rws.forEach((w, i) => gsap.set(w, { yPercent: i ? 100 : 0, opacity: i ? 0 : 1 }));
      let ri = 0;
      setInterval(() => {
        if (document.hidden) return;
        const a = rws[ri], b = rws[(ri + 1) % rws.length];
        gsap.to(a, { yPercent: -100, opacity: 0, duration: 0.55, ease: "power3.in" });
        gsap.fromTo(b, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.25 });
        ri = (ri + 1) % rws.length;
      }, 2800);
    }

    const loops = [];
    const loop = (target, dur, back) => { const tw = back ? gsap.fromTo(target, { xPercent: -50 }, { xPercent: 0, duration: dur, ease: "none", repeat: -1 }) : gsap.to(target, { xPercent: -50, duration: dur, ease: "none", repeat: -1 }); tw.totalTime(dur * 40); loops.push(tw); return tw; };
    $$(".wall .lane").forEach((t, i) => loop(t, 70 + i * 12, i % 2 === 1));
    ScrollTrigger.create({ trigger: ".hero", start: "top bottom", end: "bottom top", onToggle: (st) => loops.forEach((t) => (st.isActive ? t.resume() : t.pause())) });
    ScrollTrigger.create({ onUpdate: (s) => { const v = Math.min(4, 1 + Math.abs(s.getVelocity()) / 400), d = s.direction < 0 ? -1 : 1; loops.forEach((t) => { gsap.to(t, { timeScale: d * v, duration: 0.3, overwrite: true }); gsap.to(t, { timeScale: d, duration: 1.2, delay: 0.3 }); }); } });
    gsap.to(".wall", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-main", { y: -50, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    titles.forEach((h) => {
      const chars = $$(".ch", h);
      gsap.fromTo(chars, { fontWeight: 100, opacity: 0, yPercent: 45 }, { fontWeight: (i) => chars[i]._w, opacity: 1, yPercent: 0, duration: 1, stagger: 0.028, ease: "power3.out", clearProps: "opacity,transform", scrollTrigger: { trigger: h, start: "top 88%" } });
    });
    $$(".sec-head .lead").forEach((p) => gsap.from(p, { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: p, start: "top 90%" } }));

    gsap.from(".pj", { y: 70, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".proj", start: "top 82%" } });

    gsap.from(".aut-logo img", { clipPath: "inset(0% 100% 0% 0%)", duration: 1.2, ease: "steps(14)", clearProps: "clipPath", scrollTrigger: { trigger: ".aut", start: "top 70%" } });
    gsap.from(".aut-tag", { opacity: 0, duration: 0.8, delay: 0.6, clearProps: "opacity", scrollTrigger: { trigger: ".aut", start: "top 70%" } });
    gsap.from(".aut-copy > *", { y: 26, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".aut-grid", start: "top 80%" } });
    gsap.from(".ac", { y: 44, opacity: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".aut-cards", start: "top 85%" } });
    gsap.from(".swatches li", { scale: 0, duration: 0.6, stagger: 0.07, ease: "back.out(2)", clearProps: "transform", scrollTrigger: { trigger: ".swatches", start: "top 92%" } });

    const tvs = $$(".tv-screen", $("#tvwall") || document);
    gsap.set(tvs, { scaleY: 0.012, scaleX: 0.5, filter: "brightness(5)" });
    let powered = false;
    const powerOn = () => { if (powered) return; powered = true; tvs.forEach((s, i) => { gsap.timeline({ delay: i * 0.09 }).to(s, { scaleX: 1, duration: 0.2, ease: "power2.out" }).to(s, { scaleY: 1, duration: 0.45, ease: "expo.out" }).to(s, { filter: "brightness(1)", duration: 0.5, clearProps: "transform,filter" }); }); };
    ScrollTrigger.create({
      trigger: "#tvwall", start: "top 78%", once: true,
      onEnter: () => powerOn(), onEnterBack: () => powerOn()
    });
    gsap.fromTo("#tvwall", { rotateX: 16, y: 60, transformPerspective: 1600 }, { rotateX: 0, y: 0, ease: "none", clearProps: "transform", scrollTrigger: { trigger: "#video", start: "top bottom", end: "top 15%", scrub: true } });

    ScrollTrigger.batch(".post", { start: "top 92%", once: true, onEnter: (b) => gsap.from(b, { y: 60, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }) });
    gsap.from(".filters button", { y: 14, opacity: 0, duration: 0.5, stagger: 0.03, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".filters", start: "top 92%" } });
    gsap.from(".viz", { scale: 0.92, opacity: 0, duration: 1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".sound-grid", start: "top 82%" } });
    gsap.from(".tracklist li", { x: 40, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".tracklist", start: "top 88%" } });
    gsap.from(".cvcard", { y: 40, opacity: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".cvs", start: "top 88%" } });
    gsap.from(".links a", { y: 20, opacity: 0, duration: 0.6, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".links", start: "top 94%" } });

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    addEventListener("load", refresh);
  });
})();
