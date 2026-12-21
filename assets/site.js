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

  /* Minúscula inicial en los pies de foto, salvo nombres propios de fechas */
  const lc1 = (k) => (/^(Día|Semana)\b/.test(k) ? k : k.charAt(0).toLowerCase() + k.slice(1));
  /* [id, título, etiqueta, segundo de inicio, canal] */
  const VIDEOS = [
    ["ntMooW2DwVw", "Showreel 2019", "Dirección, cámara, color y posproducción", 4, "cine"],
    ["CGccljx4QxQ", "Suave, de Mauna: video lyric oficial", "Edición y letras animadas, 2020", 25, "musica"],
    ["TLjHcX4UPHg", "UniChef: cheesecake de maracuyá", "Dirección, producción y edición, 2020", 40, "prog"],
    ["SRH1ImvnXFI", "UniChef: pamplona de cerdo", "Dirección, producción y edición, 2020", 45, "prog"],
    ["rtvkiEu0xyo", "UniChef: postre de pan", "Dirección, producción y edición, 2020", 40, "prog"],
    ["3GLjAoBXZV8", "Desnúdame, de Alejo Djoy: detrás de cámaras", "Cámara y edición, 2019", 15, "musica"],
    ["kZLIan0Hr-E", "Prueba de color: La reina de la noche", "Etalonaje, 2019", 2, "cine"],
    ["NsDssGC4P4o", "Photoshop desde cero #2", "Clase en video, proyecto personal", 60, "form"],
    ["0ivRf3-IvGs", "Proyecto Clara: identidad y avatar con IA generativa", "Autómatas, 2026", 4, "marca"],
    ["B7iUYOv2XQw", "Conoce a Clara, la asistente virtual de ESPY", "Lanzamiento de Clara en el canal de ESPY", 2, "marca"],
    ["TmRKqQMjqiA", "ESPY: rendición de cuentas, vigencia 2025", "Transmisión en vivo: escenas, gráficos, cámara y luces", 240, "inst"],
    ["_uPx7JKZpLw", "ESPY: rendición de cuentas, vigencia 2023", "Transmisión en vivo: escenas, gráficos, cámara y luces", 240, "inst"],
    ["3NaELNBsjUQ", "Taller exprés de edición y montaje audiovisual", "Taller en video", 30, "form"],
    ["Ifz6yd6d4tE", "Photoshop desde cero #1", "Clase en video, proyecto personal", 60, "form"],
    ["Py1sk1hVJ4M", "En vivo Pro", "Taller en video", 30, "form"],
    ["pzhSR3ZcB3Q", "Tráiler: Elefante", "Tráiler y montaje", 3, "cine"],
    ["NYyrVZ-teqY", "Dead Space", "Tráiler y montaje", 3, "cine"],
    ["4z0d3nMIUcE", "Promocional", "Video promocional", 3, "cine"],
    ["sVW3wUI8H4o", "Slowmo", "Cámara lenta", 2, "cine"]
  ];
  const CHANNELS = [["cine", "Reel y cine"], ["marca", "Marca e IA"], ["inst", "En vivo para ESPY"], ["musica", "Música"], ["prog", "Programas"], ["form", "Talleres y clases"]];
  /* Diseño: [archivo, cliente, pieza, ancho, alto, grupo]. Si el archivo empieza por 14f4fb_, viene de la web anterior en Wix. */
  const DESIGN = [
    ["espy-20-anos", "ESPY S.A. E.S.P.", "Logo de los 20 años", 720, 340, "marca"],
    ["espy-chatea-clara", "ESPY y Clara", "Pieza para chatear con Clara", 720, 405, "publico"],
    ["yumbo-corazon", "Salud pública, Yumbo", "Día Internacional del Corazón", 720, 900, "publico"],
    ["automatas-perfil", "Autómatas", "Imagen de perfil para redes", 720, 720, "marca"],
    ["14f4fb_e4980bcfeac243b18264cd2ef19cd112~mv2.jpg", "La Ruta del Sabor", "Logo", 600, 600, "marca"],
    ["yumbo-naranja", "Salud pública, Yumbo", "Campaña contra la violencia hacia la mujer", 720, 900, "publico"],
    ["14f4fb_a7e1f5cb45b548fbb4e93a9a44d5b7cd~mv2.jpg", "Licores del Pacífico", "Promoción de Redds", 600, 600, "redes"],
    ["cali-encuentro", "Alcaldía de Cali", "Invitación a un encuentro cultural", 720, 720, "publico"],
    ["jdmaray", "Jdmaray Cali SPA", "Banner web", 720, 274, "web"],
    ["espy-20-anos-v", "ESPY S.A. E.S.P.", "Logo vertical de los 20 años", 720, 979, "marca"],
    ["14f4fb_26e9c6b77d6843feba0ee535ffa4c435~mv2.jpg", "D'Feria", "Pieza para redes", 600, 600, "redes"],
    ["koala", "Koala con gafas y pipa", "Ilustración vectorial", 720, 720, "web"],
    ["sulmajafra", "Sulmajafra", "Logo", 720, 720, "marca"],
    ["yumbo-lactancia", "Salud pública, Yumbo", "Semana de la lactancia materna", 720, 720, "publico"],
    ["14f4fb_ae9355143c0343b8a128e153b8f81e50~mv2.png", "Todorganic", "Pieza para un sorteo", 600, 600, "redes"],
    ["14f4fb_0f56db8397644189a35abb40ad6e95d3~mv2.png", "Fit Dance", "Logo", 600, 600, "marca"],
    ["14f4fb_b9ac02719a9d4dcf9b983d7854480825~mv2.png", "Vape Expo", "Cartel experimental", 600, 388, "redes"],
    ["yumbo-tuberculosis", "Alcaldía de Yumbo", "Pieza para un conversatorio de salud", 720, 720, "publico"],
    ["another-reality", "Another Reality VR", "Logo", 720, 720, "marca"],
    ["14f4fb_573112f6eebb4dcd94964106c2dad6c4~mv2.jpg", "Palacios Agencia Inmobiliaria", "Pieza para redes", 600, 600, "redes"],
    ["yumbo-caravana", "Salud pública, Yumbo", "Caravana por la protección animal", 720, 900, "publico"],
    ["homecare", "Homecare Ebenezer", "Banner web", 720, 274, "web"],
    ["14f4fb_de704ff4786d48eeb935e56521e84e5e~mv2.jpg", "Licores del Pacífico", "Pieza para Costeñita", 600, 600, "redes"],
    ["14f4fb_2334789321a94e3f841f99d68b34354f~mv2.jpg", "DM Watches", "Logo", 600, 600, "marca"],
    ["agua-marina", "Agua Marina Esthetic", "Pieza para redes", 720, 720, "redes"],
    ["14f4fb_0326db2735634c1d8a74d9e4cab679d7~mv2.jpg", "D'Feria", "Pieza para la Copa América", 600, 600, "redes"],
    ["14f4fb_6928b4a389ad4e06b71556d73ee75b52~mv2.png", "Ferreger", "Tarjeta de presentación", 600, 358, "marca"],
    ["virtuosa", "Virtuosa", "Pieza para una capacitación", 720, 720, "redes"],
    ["14f4fb_e371e9bac35f4718b9ae245e4e4ca89d~mv2.jpg", "Virtuosa", "Pieza para el Día de la Madre", 600, 600, "redes"],
    ["14f4fb_991f1cc7fb954d2cbd6c67d84df77876~mv2.jpg", "Concepto", "Portada para redes", 600, 228, "web"],
    ["14f4fb_d7dedbc4a27941739871cf78f7c12c30~mv2.jpg", "Dani Márquez", "Pieza y fotografía", 600, 600, "redes"],
    ["logo-navideno", "Logo navideño", "Identidad de temporada", 720, 720, "marca"],
    ["14f4fb_08610dfd5ec541b09d87b555bf75ef54~mv2.jpg", "D'Feria", "Pieza de invitados", 600, 600, "redes"],
    ["14f4fb_c6dbcab9cdec4535ac88948a95c5dc25~mv2.jpg", "Licores del Pacífico", "Pieza para Corona", 600, 600, "redes"],
    ["14f4fb_76c37c51b0f74fd580f56a3049ca8cba~mv2.jpg", "Jdmaray Cali SPA", "Pieza para el Día de la Madre", 600, 600, "redes"],
    ["14f4fb_b17dbff86f9e4fc5b3ad42288b30639d~mv2.jpg", "D'Feria", "Pieza de invitada", 600, 600, "redes"]
  ];
  const DGROUPS = [["all", "Todo"], ["marca", "Marcas y logos"], ["publico", "Sector público"], ["redes", "Redes y campañas"], ["web", "Web e ilustración"]];
  /* Galerías de los proyectos */
  const SETS = {
    clara: [["img/diseno/espy-chatea-clara.jpg", "ESPY: pieza para chatear con Clara"], ["img/logros/clara.jpg", "Clara, agente virtual de ESPY"], ["img/automatas-perfil.jpg", "Autómatas: imagen de perfil"]],
    espy: [["img/logros/espy.jpg", "Identidad corporativa de ESPY"], ["img/diseno/espy-20-anos.jpg", "ESPY: logo de los 20 años"], ["img/diseno/espy-20-anos-v.jpg", "ESPY: logo vertical de los 20 años"], ["img/diseno/espy-chatea-clara.jpg", "ESPY: pieza para chatear con Clara"]],
    salud: ["yumbo-corazon", "yumbo-naranja", "yumbo-caravana", "yumbo-lactancia", "yumbo-tuberculosis"].map((s) => { const d = DESIGN.find((x) => x[0] === s); return [`img/diseno/${s}.jpg`, `${d[1]}: ${lc1(d[2])}`]; })
  };
  const PHOTOS = [["Food styling",[["14f4fb_43e7da2457144bdb97f9a6ac7f11142f~mv2.jpg",1.501],["14f4fb_a30e8b1221fd4e09ad001b8b2c9f19b4~mv2.jpg",1.501],["14f4fb_b1f7b460c59040178ef0342379f16f26~mv2.png",1.501]]],["Fotografía de producto",[["14f4fb_bde31a4c87be49a1882327dacb0882e0~mv2.jpg",1.501],["14f4fb_09129e6b1cc648ed8f0dd806ea46ac95~mv2.jpg",1.501]]],["Retratos de estudio",[["14f4fb_4f61d7e9e3cd4da6ad6e6f649d2d9d05~mv2_d_4000_4000_s_4_2.jpg",1.0],["14f4fb_6fb679a244ef48de9ea749cbeb6e7824~mv2_d_4000_4000_s_4_2.jpg",1.0],["14f4fb_d66070ef8db64e62a7b7abffa3099d80~mv2_d_4000_5547_s_4_2.jpg",0.72],["14f4fb_5fb74448bec44efebd9d63489a942e4d~mv2.jpg",1.501],["14f4fb_a60c3996c5c443b6be56e08c91807dc9~mv2.png",1.501]]],["Book de modelos",[["14f4fb_963a7a6446284302a798edcf8457cffd~mv2_d_3471_3471_s_4_2.jpg",1.0],["14f4fb_62c1344e52a441daaa100e3400a6cc19~mv2_d_3176_4000_s_4_2.jpg",0.794],["14f4fb_88875e89e124451b8dfd1ec60f0e7e69~mv2_d_5491_3928_s_4_2.jpg",1.399],["14f4fb_3e4d4dde8e184350aa6a5a52141ec414~mv2_d_4000_6000_s_4_2.png",0.666],["14f4fb_28502a138679481f89b571e599cf0fc4~mv2.jpg",1.501]]],["Actriz: Sabrina",[["14f4fb_cfb665c8cecc4a3f915d59ecc7372cdf~mv2.png",1.501],["14f4fb_ccfb094089134b27a65b8008ab140548~mv2.jpg",0.666],["14f4fb_8cd04cc0174b4bc2b5fdd33f7c95bcee~mv2.jpg",1.597],["14f4fb_74ff5ed1e6a641ec8530ebb424a29590~mv2.jpg",0.666],["14f4fb_f2b9a122bb454eb18d439cf4aa55f621~mv2.jpg",0.666]]],["Artista: KAPO",[["14f4fb_b9505e5b99434479a64c516219d4ba31~mv2_d_5357_3912_s_4_2.jpg",1.37],["14f4fb_df15ab106fbb4b519ddcc1f23d435086~mv2_d_4000_4144_s_4_2.jpg",0.965],["14f4fb_c3a9c9a9eeea40e5a1b147b81234a83a~mv2_d_3662_4000_s_4_2.jpg",0.915]]],["Artistas emergentes",[["14f4fb_e82cdeeb1f354ca38150280d46c711ec~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_ace77dbc01c8427cbdda217f9ab1fe14~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_6a425cecae704f25aca53f67560a9169~mv2_d_6000_4000_s_4_2.jpg",1.501]]],["Experimental",[["14f4fb_3c6ea1e81a93400bb35024d9af900c58~mv2.jpg",1.501],["14f4fb_c7c328c79ef0435592619f0cc7ccbe8d~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_545f729dd5a845bcbdd114895dd988a4~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_6663382b6a134ee6ae6cf16348bf9375~mv2_d_6000_4000_s_4_2.jpg",1.501],["14f4fb_5f6933f6ec6348999c18eb538412b6b8~mv2.jpg",1.501]]],["Naturaleza",[["14f4fb_f2a7ed1846ad41fa86dce3758b73a792~mv2.jpg",1.501],["14f4fb_5a786c1258bf4c26a079ad85b25813af~mv2.jpg",1.501],["14f4fb_c50af1954a4340858f6b59d67f59b974~mv2.png",1.501],["14f4fb_fc5461752fc54ada9334b00b39dc4282~mv2.jpg",1.0],["14f4fb_6ed08e70b70a40ca8ed663a1067d5485~mv2_d_6000_4000_s_4_2.jpg",1.501]]]];
  const TRACKS = [
    ["Alone", "Acústico y soul cinematográfico", "14f4fb_cec3885e857446d5bb03641eed32c0d8.mp3"],
    ["Trapped", "Tensión y percusión de acción", "14f4fb_4dd9a047e1694fd799a5de974a745fe1.mp3"],
    ["Rock Your Reel", "Rock alternativo de alta energía", "14f4fb_6a5c635e24cd44c59d95766e10c3ae17.mp3"],
    ["Rain", "Ambient y synthwave", "14f4fb_f898bea04df24d778cc63caa54c0e8d9.mp3"],
    ["Hades", "Darkwave y synth industrial", "14f4fb_c3a196ceaa134db4bf63c7c7ead10845.wav"],
    ["Sauvage", "Beat global y fusión urbana", "14f4fb_84e760602c584506aeb3a5d417a9dcf1.mp3"]
  ];
  const ACC = { inicio: "#FFC24B", "por-que": "#F2B6C0", proyectos: "#E8453C", automatas: "#7FFF50", experiencia: "#FFC24B", formacion: "#F2B6C0", video: "#E8453C", diseno: "#FFC24B", fotografia: "#F2F2F2", sonido: "#F2B6C0", "hoja-de-vida": "#FFC24B" };
  const WIX = "https://static.wixstatic.com/media/";
  const wix = (id, w, h, mode = "fill") => `${WIX}${id}/v1/${mode}/w_${w},h_${h},al_c,q_80/${id.replace(/~.*$/, "")}.jpg`;
  const yt = (id, n = "mqdefault") => `https://i.ytimg.com/vi/${id}/${n}.jpg`;
  const isWix = (s) => s.startsWith("14f4fb_");
  const dThumb = (d) => (isWix(d[0]) ? `${WIX}${d[0]}/v1/fit/w_720,h_720,q_82/${d[0]}` : `img/diseno/${d[0]}-sm.jpg`);
  const dFull = (d) => (isWix(d[0]) ? `${WIX}${d[0]}/v1/fit/w_1600,h_1600,q_85/${d[0]}` : `img/diseno/${d[0]}.jpg`);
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
    const DES = DESIGN.slice(0, 14).map((d) => T(dThumb(d), d[3] / d[4]));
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
      if (this.f) { this.cmd("pauseVideo"); clearTimeout(this.kill); this.kill = setTimeout(() => this.destroy(), small() ? 12000 : 30000); }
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
    const GLOW = ["#FFC24B", "#E8453C", "#F2B6C0", "#C23A4F", "#FFD98A", "#F28B6B", "#FFB3A1", "#B8324A"];
    let n = 0;
    CHANNELS.forEach(([key, name]) => {
      const list = VIDEOS.filter((v) => v[4] === key);
      if (!list.length) return;
      const ch = document.createElement("section");
      ch.className = "ch";
      ch.setAttribute("aria-label", name);
      ch.innerHTML = `<h3 class="ch-name"><span>${esc(name)}</span><small>${list.length} ${list.length === 1 ? "video" : "videos"}</small></h3><div class="ch-track"></div>`;
      const track = $(".ch-track", ch);
      list.forEach(([id, title, tag, start]) => {
        const i = n++;
        const tv = document.createElement("div");
        tv.className = "tv" + (i === 0 ? " big" : "");
        tv.style.setProperty("--glow", GLOW[i % GLOW.length]);
        tv.innerHTML = `<div class="tv-screen prev" data-preview="${id}" data-start="${start}"><img class="poster" src="${yt(id, i === 0 ? "maxresdefault" : "mqdefault")}" alt="" decoding="async" loading="${i < 6 ? "eager" : "lazy"}" fetchpriority="low"${i && i < 10 ? ` data-flip="${id}"` : ""}><button class="hit" type="button" data-yt="${id}" aria-label="Ver ${esc(title)} con sonido">${PLAY}</button></div><span class="tv-label"><b>${esc(title)}</b><small>${esc(tag)}</small></span>`;
        const po = $(".poster", tv);
        po.addEventListener("error", () => { if (!/hqdefault/.test(po.src)) po.src = yt(id, "hqdefault"); });
        track.append(tv);
      });
      wall.append(ch);
    });
    const cta = document.createElement("a");
    cta.className = "tv cta"; cta.href = "https://www.youtube.com/@javegapro"; cta.target = "_blank"; cta.rel = "noopener noreferrer";
    cta.style.setProperty("--glow", "#E8453C");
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

  /* Videos cortos en bucle (sin sonido): solo corren cuando están a la vista */
  safe(() => {
    const vids = $$("video[data-loop]");
    if (!vids.length || reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting) { v.muted = true; if (v.preload === "none") v.preload = "auto"; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      else v.pause();
    }), { threshold: 0.25 });
    vids.forEach((v) => { v.muted = true; io.observe(v); });
  });

  /* Diseño gráfico */
  safe(() => {
    const grid = $("#design-grid"), fl = $("#design-filters");
    if (!grid) return;
    if (fl) {
      DGROUPS.forEach(([val, label]) => {
        const n = val === "all" ? DESIGN.length : DESIGN.filter((d) => d[5] === val).length;
        const b = document.createElement("button");
        b.type = "button"; b.dataset.dfilter = val; b.setAttribute("aria-pressed", String(val === "all"));
        b.innerHTML = `${esc(label)} <small>${n}</small>`;
        fl.append(b);
      });
      fl.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-dfilter]");
        if (!b) return;
        $$("button", fl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const val = b.dataset.dfilter, shown = [];
        $$(".post", grid).forEach((p) => { const on = val === "all" || p.dataset.g === val; p.hidden = !on; if (on) shown.push(p); });
        if (motion) gsap.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.025, ease: "power3.out", clearProps: "opacity,transform" });
        if (hasGSAP) ScrollTrigger.refresh();
      });
    }
    DESIGN.forEach((d, i) => {
      const [, client, kind, w, h, g] = d;
      const b = document.createElement("button");
      b.type = "button"; b.className = "post"; b.dataset.design = i; b.dataset.g = g;
      const im = new Image(w, h);
      im.alt = `${kind}: ${client}`; im.loading = "lazy"; im.decoding = "async"; im.src = dThumb(d);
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
    if (b.dataset.design) {
      const vis = DESIGN.map((d, k) => [d, k]).filter(([, k]) => { const p = $(`.post[data-design="${k}"]`); return !p || !p.hidden; });
      const at = Math.max(0, vis.findIndex(([, k]) => k === +b.dataset.design));
      return openViewer(vis.map(([d]) => ({ src: dFull(d), thumb: dThumb(d), cap: `${d[1]}: ${lc1(d[2])}` })), at);
    }
    if (b.dataset.set && SETS[b.dataset.set]) return openViewer(SETS[b.dataset.set].map(([src, cap]) => ({ src, thumb: src.replace(/(img\/diseno\/[\w-]+)\.jpg$/, "$1-sm.jpg"), cap })), +b.dataset.i || 0);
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
      document.documentElement.style.setProperty("--acc", ACC[id] || "#FFC24B");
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
    /* Listones de luz con la paleta de la web: menta, cian y blanco */
    const CYAN = "242,182,192", MINT = "255,194,75", PAPER = "247,241,234"; /* rosa boleta, bombilla y luz de sala */
    const RIB = [MINT, CYAN, PAPER, CYAN, MINT];
    const BANDS = [[1, 4], [4, 12], [12, 40], [40, 120], [120, 360]];
    const E = [0, 0, 0, 0, 0];
    let W = 0, H = 0, run = false, last = 0, bAvg = 0, lastBeat = 0, pulse = 0, hx = -1, pk = 0, pkx = 0.5;
    const rings = [];
    const t0 = performance.now();
    const size = () => { const r = canvas.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0); ctx.fillStyle = "#1C1214"; ctx.fillRect(0, 0, W, H); };
    size();
    addEventListener("resize", debounce(size, 150));
    const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += freq[i]; return s / ((b - a) * 255); };
    canvas.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = canvas.getBoundingClientRect(); hx = (e.clientX - r.left) / r.width; });
    canvas.addEventListener("pointerleave", () => { hx = -1; });
    canvas.addEventListener("click", (e) => {
      const r = canvas.getBoundingClientRect();
      pkx = (e.clientX - r.left) / r.width; pk = 1;
      rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, r: 6, a: 0.7 });
      if (audio.paused) play();
    });
    const draw = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      const t = (now - t0) / 1000;
      const live = an && freq && !audio.paused;
      if (live) an.getByteFrequencyData(freq);
      for (let i = 0; i < 5; i++) {
        const v = live ? avg(BANDS[i][0], BANDS[i][1]) : 0.1 + 0.05 * Math.sin(t * (0.6 + i * 0.21) + i * 1.3);
        E[i] += (v - E[i]) * (live ? 0.32 : 0.06);
      }
      const bass = (E[0] + E[1]) / 2;
      bAvg += (bass - bAvg) * 0.04;
      const cx = W / 2, cy = H * 0.42, R = Math.min(W, H) * 0.15;
      if (live && bass > bAvg * 1.22 && bass > 0.28 && now - lastBeat > 280) { lastBeat = now; pulse = 1; rings.push({ x: cx, y: cy, r: R * 0.6, a: 0.5 }); }
      pulse *= 0.9; pk *= 0.93;
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(28,18,20,.32)";
      ctx.fillRect(0, 0, W, H);
      /* Halo y núcleo: laten con los bajos */
      const gr = R * (1.3 + bass * 1.1 + pulse * 0.3);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, gr);
      g.addColorStop(0, `rgba(${MINT},${(0.32 + bass * 0.4).toFixed(3)})`); g.addColorStop(0.5, `rgba(${CYAN},${(0.1 + bass * 0.16).toFixed(3)})`); g.addColorStop(1, `rgba(${CYAN},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, gr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgba(${MINT},.96)`;
      ctx.beginPath(); ctx.arc(cx, cy, R * (0.3 + bass * 0.32 + pulse * 0.1), 0, Math.PI * 2); ctx.fill();
      /* Dial de frecuencias: medios y altos */
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      const N = 120, ring = R * (1.05 + bass * 0.28);
      ctx.lineWidth = Math.max(1.5, R * 0.02);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2;
        const v = live ? freq[2 + Math.floor(Math.pow(i / N, 1.6) * 300)] / 255 : 0.08 + 0.06 * Math.sin(t * 1.3 + i * 0.35);
        const ln = 3 + v * v * R * 1.1;
        ctx.strokeStyle = `rgba(${i % 3 ? CYAN : PAPER},${(0.2 + v * 0.75).toFixed(3)})`;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * ring, cy + Math.sin(a) * ring); ctx.lineTo(cx + Math.cos(a) * (ring + ln), cy + Math.sin(a) * (ring + ln)); ctx.stroke();
      }
      /* Cinco listones, uno por banda: del sub-bajo a los agudos */
      for (let i = 0; i < 5; i++) {
        const e = E[i], off = (i - 2) * H * 0.07, amp = H * (0.015 + e * 0.17), fr = 0.0045 + i * 0.002, sp = 0.5 + i * 0.4;
        ctx.beginPath();
        for (let x = -8; x <= W + 8; x += 6) {
          const u = Math.min(1, Math.max(0, x / W)), env = Math.sin(Math.PI * u);
          let y = cy + off + env * amp * (Math.sin(x * fr + t * sp + i) + 0.45 * Math.sin(x * fr * 2.4 - t * sp * 1.4 + i * 2));
          if (pk > 0.02) y += Math.exp(-((u - pkx) ** 2) / 0.008) * H * 0.1 * pk * Math.sin(t * 20 + i * 0.8);
          if (hx >= 0) y += Math.exp(-((u - hx) ** 2) / 0.012) * H * 0.04 * Math.sin(t * 5 + i * 1.6);
          if (x === -8) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${RIB[i]},${(0.07 + e * 0.14).toFixed(3)})`; ctx.lineWidth = 10 + e * 30; ctx.stroke();
        ctx.strokeStyle = `rgba(${RIB[i]},${(0.5 + e * 0.5).toFixed(3)})`; ctx.lineWidth = 1.6 + e * 6.5; ctx.stroke();
      }
      /* Ondas: golpes de bajo y toques */
      ctx.lineWidth = 2;
      for (let k = rings.length - 1; k >= 0; k--) {
        const q = rings[k];
        q.r += dt * R * 3; q.a -= dt * 0.8;
        if (q.a <= 0) { rings.splice(k, 1); continue; }
        ctx.strokeStyle = `rgba(${CYAN},${q.a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2); ctx.stroke();
      }
      if (rings.length > 12) rings.splice(0, rings.length - 12);
      ctx.globalCompositeOperation = "source-over";
    };
    const loop = (now) => { if (!run) { last = 0; return; } requestAnimationFrame(loop); draw(now); };
    new IntersectionObserver(([en]) => {
      if (!en.isIntersecting && !audio.paused) audio.pause();
      const was = run; run = en.isIntersecting && !reduce;
      if (run && !was) requestAnimationFrame(loop);
      if (reduce && en.isIntersecting) draw(performance.now());
    }, { threshold: 0 }).observe($("#sonido"));
  });

  /* Onda al tocar un botón o enlace: solo en clics reales, nunca al desplazarse */
  safe(() => {
    if (reduce) return;
    const c = $(".fx"), x = c.getContext("2d");
    let rs = [], run = false, last = 0;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(innerWidth * d); c.height = Math.round(innerHeight * d); x.setTransform(d, 0, 0, d, 0, 0); };
    size();
    addEventListener("resize", debounce(size, 150));
    const loop = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      x.clearRect(0, 0, innerWidth, innerHeight);
      rs = rs.filter((r) => (r.a -= dt * 2.2) > 0);
      rs.forEach((r) => {
        r.r += dt * 210;
        x.strokeStyle = r.c; x.lineWidth = 2;
        x.globalAlpha = r.a; x.beginPath(); x.arc(r.x, r.y, r.r, 0, 7); x.stroke();
        x.globalAlpha = r.a * 0.5; x.beginPath(); x.arc(r.x, r.y, r.r * 0.55, 0, 7); x.stroke();
      });
      x.globalAlpha = 1;
      if (rs.length) requestAnimationFrame(loop); else { run = false; last = 0; x.clearRect(0, 0, innerWidth, innerHeight); }
    };
    document.addEventListener("click", (e) => {
      if (!e.isTrusted || e.detail === 0) return;
      const t = e.target.closest("a, button");
      if (!t || t.closest(".band, .viz")) return;
      const acc = getComputedStyle(t).getPropertyValue("--acc").trim() || "#FFC24B";
      rs.push({ x: e.clientX, y: e.clientY, r: 6, a: 0.85, c: acc });
      if (rs.length > 6) rs.shift();
      if (!run) { run = true; requestAnimationFrame(loop); }
    });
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
      .from(".name .ln > span", { yPercent: 140, duration: 1.2, stagger: 0.12, clearProps: "transform" }, 0.15)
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

    /* Títulos: mientras las letras engordan, cada palabra guarda el ancho que tendrá al final.
       Así el título no cambia de línea a mitad de la animación ni empuja lo que está debajo.
       El ancho se guarda en «em» para que siga siendo correcto si cambia el tamaño de la ventana. */
    const fijarAnchos = (h) => $$(".wd", h).forEach((w) => { w.style.width = `${(w.getBoundingClientRect().width / parseFloat(getComputedStyle(w).fontSize)).toFixed(3)}em`; });
    const soltarAnchos = (h) => $$(".wd", h).forEach((w) => { w.style.width = ""; });
    const animarTitulos = () => titles.forEach((h) => {
      const chars = $$(".ch", h);
      fijarAnchos(h);
      gsap.fromTo(chars, { fontWeight: 100, opacity: 0, yPercent: 45 }, { fontWeight: (i) => chars[i]._w, opacity: 1, yPercent: 0, duration: 1, stagger: 0.028, ease: "power3.out", clearProps: "opacity,transform", onComplete: () => soltarAnchos(h), scrollTrigger: { trigger: h, start: "top 88%" } });
    });
    /* Se mide con la tipografía ya cargada; si no, los anchos saldrían de la fuente de reemplazo */
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { animarTitulos(); ScrollTrigger.refresh(); });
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
    if (!small()) gsap.fromTo("#tvwall", { rotateX: 16, y: 60, transformPerspective: 1600 }, { rotateX: 0, y: 0, ease: "none", clearProps: "transform", scrollTrigger: { trigger: "#video", start: "top bottom", end: "top 15%", scrub: true } });
    gsap.from(".pj-th", { y: 18, opacity: 0, duration: 0.6, stagger: 0.04, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".proj", start: "top 75%" } });

    ScrollTrigger.batch(".post", { start: "top 92%", once: true, onEnter: (b) => gsap.from(b, { y: 60, opacity: 0, scale: 0.94, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }) });
    $$(".filters").forEach((f) => gsap.from($$("button", f), { y: 14, opacity: 0, duration: 0.5, stagger: 0.03, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: f, start: "top 92%" } }));
    gsap.from(".viz", { scale: 0.92, opacity: 0, duration: 1, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".sound-grid", start: "top 82%" } });
    gsap.from(".tracklist li", { x: 40, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".tracklist", start: "top 88%" } });
    gsap.from(".cvcard", { y: 40, opacity: 0, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".cvs", start: "top 88%" } });
    gsap.from(".links a", { y: 20, opacity: 0, duration: 0.6, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".links", start: "top 94%" } });

    // Frase del «por qué»: cada palabra se enciende a medida que se baja por la página
    $$("[data-words]").forEach((el) => {
      const texto = el.textContent.trim();
      el.setAttribute("aria-label", texto);
      el.innerHTML = texto.split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${esc(w)}</span>`).join(" ");
      gsap.fromTo($$(".w", el), { opacity: 0.14 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 45%", scrub: 0.4 } });
    });

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    addEventListener("load", refresh);
  });
})();
