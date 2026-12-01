/* ============================================================
   Lógica del calendario
   ------------------------------------------------------------
   No hace falta tocar este archivo para personalizar el sitio.
   Todo el texto vive en assets/js/contenido.js.
   ============================================================ */

(function () {
  "use strict";

  const C = window.ADVIENTO || {};
  const dias = Array.isArray(C.dias) ? C.dias.slice(0, 24) : [];
  const TOTAL = 24;

  const $ = (sel) => document.querySelector(sel);

  /* ---------- Zona horaria ----------
     Las puertas se abren a medianoche en El Salvador (GMT-6, sin horario de
     verano) aunque el dispositivo esté configurado en otra zona. */
  const ZONA_MS = -6 * 3600000;

  /* Instante → reloj de El Salvador: se lee con getUTC* para no depender del sistema */
  const relojSV = (t) => new Date(t + ZONA_MS);

  /* 00:00 de El Salvador del día indicado, en milisegundos */
  const medianocheSV = (a, mes, dia) => Date.UTC(a, mes, dia) - ZONA_MS;

  /* ---------- Fecha simulada (?fecha=2026-12-10) ---------- */

  const params = new URLSearchParams(location.search);

  function fechaDePrueba() {
    const valor = params.get("fecha");
    if (!valor) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
    if (!m) return null;
    const d = new Date(medianocheSV(Number(m[1]), Number(m[2]) - 1, Number(m[3])) + 12 * 3600000);
    return isNaN(d.getTime()) ? null : d;
  }

  const simulada = fechaDePrueba();
  const ahora = () => simulada || new Date();
  const verTodo = params.has("todo");

  const anio = Number(C.anio) > 0 ? Number(C.anio) : relojSV(Date.now()).getUTCFullYear();

  /* ---------- Estado guardado ---------- */

  const CLAVE = "adviento-" + anio;

  if (params.has("reiniciar")) {
    try { localStorage.removeItem(CLAVE); } catch (e) { /* modo privado */ }
  }

  function leerAbiertas() {
    try {
      const bruto = localStorage.getItem(CLAVE);
      const lista = bruto ? JSON.parse(bruto) : [];
      return Array.isArray(lista) ? lista.filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL) : [];
    } catch (e) {
      return [];
    }
  }

  function guardarAbiertas() {
    try { localStorage.setItem(CLAVE, JSON.stringify([...abiertas])); } catch (e) { /* modo privado */ }
  }

  const abiertas = new Set(leerAbiertas());

  /* ---------- Reglas de desbloqueo ---------- */

  function desbloqueo(dia) {
    return new Date(medianocheSV(anio, 11, dia));
  }

  function puedeAbrir(dia) {
    return verTodo || ahora().getTime() >= desbloqueo(dia).getTime();
  }

  function diadeHoy() {
    const d = relojSV(ahora().getTime());
    return d.getUTCFullYear() === anio && d.getUTCMonth() === 11 ? d.getUTCDate() : 0;
  }

  /* ---------- Pintar portada ---------- */

  const nombre = C.nombre || "ti";
  $("#nombre").textContent = nombre;
  $("#anio").textContent = anio;
  $("#entradilla").textContent = C.entradilla || "";
  $("#pie-firma").textContent = [C.pie, C.remitente].filter(Boolean).join(" · ");
  document.title = "Un calendario de adviento para " + nombre;

  if (simulada) $("#vista-previa").hidden = false;

  /* ---------- Construir puertas ---------- */

  const contenedor = $("#puertas");
  const botones = new Map();

  const CANDADO =
    '<svg class="candado" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<rect x="5" y="10.5" width="14" height="10" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
    '<path d="M8.4 10.5V8a3.6 3.6 0 0 1 7.2 0v2.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
    "</svg>";

  const MONO =
    '<svg class="mono" viewBox="0 0 56 40" aria-hidden="true" focusable="false">' +
    '<path d="M26 19C18 9 8 7 5 12c-3 5 2 11 8 11 4 0 9-2 13-4Z" fill="currentColor"/>' +
    '<path d="M30 19c8-10 18-12 21-7 3 5-2 11-8 11-4 0-9-2-13-4Z" fill="currentColor"/>' +
    '<circle cx="28" cy="19" r="4.2" fill="currentColor"/>' +
    '<path d="M24 22c-1 4-4 7-7 8M32 22c1 4 4 7 7 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
    "</svg>";

  const ENVOLTURA =
    '<span class="envoltura" aria-hidden="true">' +
    '<span class="papel papel--izq"></span>' +
    '<span class="papel papel--der"></span>' +
    MONO +
    "</span>";

  function estadoDe(dia) {
    if (abiertas.has(dia)) return "abierta";
    return puedeAbrir(dia) ? "disponible" : "bloqueada";
  }

  function etiqueta(dia, estado) {
    if (estado === "bloqueada") return "Día " + dia + ", se abre el " + dia + " de diciembre";
    if (estado === "abierta") return "Día " + dia + ", ya abierta. Ábrela otra vez";
    return "Día " + dia + ", disponible";
  }

  for (let dia = 1; dia <= TOTAL; dia++) {
    const config = dias[dia - 1] || {};
    const esRegalo = config.regalo === true;

    const b = document.createElement("button");
    b.type = "button";
    b.className = "puerta";
    b.dataset.dia = String(dia);
    b.dataset.regalo = esRegalo ? "si" : "no";
    b.innerHTML = CANDADO + (esRegalo ? ENVOLTURA : "") + '<span class="num">' + dia + "</span>";
    b.addEventListener("click", () => tocar(dia, b));
    contenedor.appendChild(b);
    botones.set(dia, b);
  }

  function pintar() {
    const hoy = diadeHoy();
    for (let dia = 1; dia <= TOTAL; dia++) {
      const b = botones.get(dia);
      const estado = estadoDe(dia);
      b.dataset.estado = estado;
      b.dataset.hoy = estado === "bloqueada" || dia !== hoy ? "no" : "si";
      b.setAttribute("aria-label", etiqueta(dia, estado));
      b.setAttribute("aria-haspopup", "dialog");

      const fotoDia = dias[dia - 1] && dias[dia - 1].foto;
      if (estado === "abierta" && fotoDia) {
        b.style.backgroundImage =
          "linear-gradient(rgba(248,241,229,.80), rgba(236,223,202,.92)), url(\"" +
          String(fotoDia).replace(/"/g, "%22") + "\")";
        b.style.backgroundSize = "cover";
        b.style.backgroundPosition = "center";
      } else {
        b.style.backgroundImage = "";
        b.style.backgroundSize = "";
        b.style.backgroundPosition = "";
      }
    }
    const cuenta = abiertas.size;
    $("#progreso").textContent = cuenta + " de " + TOTAL + " abiertas";
  }

  /* ---------- Cuenta atrás ---------- */

  const cuentaEl = $("#cuenta");

  function dos(n) {
    return String(n).padStart(2, "0");
  }

  function actualizarCuenta() {
    const t = ahora().getTime();
    let objetivo = null;
    let diaObjetivo = 0;

    if (verTodo) {
      cuentaEl.innerHTML = '<span class="cuenta__etiqueta">Modo de prueba: todas las puertas abiertas</span>';
      return;
    }

    for (let dia = 1; dia <= TOTAL; dia++) {
      if (desbloqueo(dia).getTime() > t) { objetivo = desbloqueo(dia).getTime(); diaObjetivo = dia; break; }
    }

    if (abiertas.size === TOTAL) {
      cuentaEl.innerHTML = '<span class="cuenta__etiqueta">24 de 24. Feliz Navidad.</span>';
      return;
    }

    if (objetivo === null) {
      cuentaEl.innerHTML = '<span class="cuenta__etiqueta">El calendario está completo. Feliz Navidad.</span>';
      return;
    }

    const resto = Math.max(0, objetivo - t);
    const seg = Math.floor(resto / 1000);
    const d = Math.floor(seg / 86400);
    const h = Math.floor((seg % 86400) / 3600);
    const m = Math.floor((seg % 3600) / 60);
    const s = seg % 60;

    let tiempo;
    if (d > 0) tiempo = d + " d " + dos(h) + " h " + dos(m) + " min";
    else if (h > 0) tiempo = h + " h " + dos(m) + " min " + dos(s) + " s";
    else tiempo = m + " min " + dos(s) + " s";

    cuentaEl.innerHTML =
      '<span class="cuenta__etiqueta">Faltan </span>' +
      "<b>" + tiempo + "</b>" +
      '<span class="cuenta__etiqueta"> para el día ' + diaObjetivo + "</span>";
  }

  /* ---------- Aviso ---------- */

  const aviso = $("#aviso");
  let avisoTimer = 0;

  function mostrarAviso(texto) {
    aviso.textContent = texto;
    aviso.classList.add("visible");
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => aviso.classList.remove("visible"), 2600);
  }

  /* ---------- Destellos al abrir ---------- */

  function destellar(origen) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof Element.prototype.animate !== "function") return;

    const r = origen.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;

    for (let i = 0; i < 10; i++) {
      const chispa = document.createElement("span");
      chispa.className = "destello";
      chispa.style.left = cx + "px";
      chispa.style.top = cy + "px";
      document.body.appendChild(chispa);

      const angulo = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
      const distancia = 40 + Math.random() * 70;

      const anim = chispa.animate(
        [
          { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
          {
            transform:
              "translate(calc(-50% + " + Math.cos(angulo) * distancia + "px), calc(-50% + " +
              Math.sin(angulo) * distancia + "px)) scale(.2)",
            opacity: 0
          }
        ],
        { duration: 620 + Math.random() * 260, easing: "cubic-bezier(.23,1,.32,1)" }
      );
      anim.onfinish = () => chispa.remove();
      anim.oncancel = () => chispa.remove();
    }
  }

  /* ---------- Diálogo ---------- */

  const dlg = $("#dia");
  const titulo = $("#dia-titulo");
  const texto = $("#dia-texto");
  const numero = $("#dia-num");
  const cajaFoto = $("#dia-foto-marco");
  const foto = $("#dia-foto");
  const cajaVale = $("#dia-vale");
  const valeTexto = $("#dia-vale-texto");
  const firma = $("#dia-firma");
  const botonCerrar = $("#cerrar");

  let ultimaPuerta = null;
  let cerrandoTimer = 0;

  function rellenar(dia) {
    const d = dias[dia - 1] || {};
    numero.textContent = String(dia);
    titulo.textContent = d.titulo || "Día " + dia;
    texto.textContent = d.texto || "";

    if (d.vale) {
      valeTexto.textContent = d.vale;
      cajaVale.hidden = false;
    } else {
      cajaVale.hidden = true;
    }

    if (d.foto) {
      foto.onerror = () => { cajaFoto.hidden = true; };
      foto.src = d.foto;
      foto.alt = "Recuerdo del día " + dia;
      cajaFoto.hidden = false;
    } else {
      cajaFoto.hidden = true;
      foto.removeAttribute("src");
    }

    firma.textContent = C.remitente || "";
  }

  function abrir(dia) {
    rellenar(dia);
    clearTimeout(cerrandoTimer);
    dlg.classList.remove("cerrando");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  function cerrar() {
    if (!dlg.open) return;
    dlg.classList.add("cerrando");
    cerrandoTimer = setTimeout(() => {
      dlg.classList.remove("cerrando");
      dlg.close();
      if (ultimaPuerta) ultimaPuerta.focus({ preventScroll: true });
    }, 160);
  }

  botonCerrar.addEventListener("click", cerrar);

  dlg.addEventListener("cancel", (e) => { e.preventDefault(); cerrar(); });

  dlg.addEventListener("click", (e) => { if (e.target === dlg) cerrar(); });

  dlg.addEventListener("close", () => {
    if (ultimaPuerta) { ultimaPuerta.focus({ preventScroll: true }); ultimaPuerta = null; }
  });

  /* ---------- Interacción con una puerta ---------- */

  function tocar(dia, boton) {
    const estado = estadoDe(dia);

    if (estado === "bloqueada") {
      boton.classList.remove("sacudir");
      void boton.offsetWidth;
      boton.classList.add("sacudir");
      setTimeout(() => boton.classList.remove("sacudir"), 460);
      mostrarAviso("Todavía no. Esta se abre el " + dia + " de diciembre.");
      return;
    }

    if (boton.dataset.animando === "si") return;

    const primeraVez = !abiertas.has(dia);
    if (primeraVez) {
      abiertas.add(dia);
      guardarAbiertas();
    }

    ultimaPuerta = boton;

    const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desenvolver = primeraVez && boton.dataset.regalo === "si" && !sinMovimiento;

    function terminar() {
      boton.classList.remove("abriendo");
      delete boton.dataset.animando;
      pintar();
    }

    if (desenvolver) {
      boton.dataset.animando = "si";
      boton.classList.add("abriendo");
      destellar(boton);
      setTimeout(() => {
        abrir(dia);
        terminar();
      }, 430);
    } else {
      abrir(dia);
      pintar();
      if (primeraVez) destellar(boton);
    }

    if (primeraVez && abiertas.size === TOTAL) {
      setTimeout(() => mostrarAviso("24 de 24. Feliz Navidad."), 700);
    }
  }

  /* ---------- Nieve ---------- */

  (function nieve() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const capa = $("#nieve");
    if (!capa) return;
    const cuantos = window.innerWidth < 600 ? 18 : 34;
    for (let i = 0; i < cuantos; i++) {
      const copo = document.createElement("i");
      const tam = 1.5 + Math.random() * 3;
      copo.style.left = Math.random() * 100 + "%";
      copo.style.width = tam + "px";
      copo.style.height = tam + "px";
      copo.style.opacity = (0.18 + Math.random() * 0.45).toFixed(2);
      copo.style.setProperty("--deriva", (Math.random() * 120 - 60).toFixed(0) + "px");
      copo.style.animationDuration = (11 + Math.random() * 16).toFixed(1) + "s";
      copo.style.animationDelay = (-Math.random() * 24).toFixed(1) + "s";
      capa.appendChild(copo);
    }
  })();

  /* ---------- Música (opcional) ---------- */

  (function musica() {
    if (!C.musica) return;
    const audio = document.createElement("audio");
    audio.src = C.musica;
    audio.loop = true;
    audio.preload = "none";
    document.body.appendChild(audio);

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-musica";
    boton.setAttribute("aria-pressed", "false");
    boton.setAttribute("aria-label", "Poner música");
    boton.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' +
      '<path d="M9 18V6.5l9-2v11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="6.5" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<circle cx="15.5" cy="15.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
    boton.style.cssText =
      "position:fixed;right:18px;bottom:18px;z-index:70;width:46px;height:46px;border-radius:50%;" +
      "display:grid;place-items:center;border:1px solid rgba(217,178,113,.35);" +
      "background:rgba(20,27,22,.92);color:#f0ddb6;cursor:pointer";
    document.body.appendChild(boton);

    boton.addEventListener("click", () => {
      if (audio.paused) {
        audio.play().then(() => {
          boton.setAttribute("aria-pressed", "true");
          boton.setAttribute("aria-label", "Quitar música");
        }).catch(() => mostrarAviso("No se ha podido reproducir la música."));
      } else {
        audio.pause();
        boton.setAttribute("aria-pressed", "false");
        boton.setAttribute("aria-label", "Poner música");
      }
    });
  })();

  /* ---------- Arranque ---------- */

  pintar();
  actualizarCuenta();
  setInterval(actualizarCuenta, 1000);
})();
