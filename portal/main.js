const SERVICIOS = {
  reparacion: { titular: "¿Tu grupo electrógeno no arranca? Lo revisamos.", texto: "Hola, necesito reparar un grupo electrógeno." },
  mantenimiento: { titular: "Que arranque el día que se corte la luz.", texto: "Hola, necesito mantenimiento para un grupo electrógeno." },
  emergencia: { titular: "Emergencias con grupos electrógenos, las 24 horas.", texto: "Hola, tengo una emergencia con un grupo electrógeno y necesito una visita." },
  instalacion: { titular: "Instalamos tu grupo electrógeno.", texto: "Hola, necesito instalar un grupo electrógeno." },
};
const TEXTO_GENERAL = "Hola, quiero coordinar una visita técnica para un grupo electrógeno.";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

// Origen de la campaña: se conserva durante la visita y viaja como referencia en el mensaje.
const limpiar = (v) => (v || "").replace(/[^\w.-]/g, "").slice(0, 40);
function leerOrigen() {
  const nuevo = { fuente: limpiar(params.get("utm_source")), campania: limpiar(params.get("utm_campaign")) };
  try {
    if (nuevo.fuente || nuevo.campania) sessionStorage.setItem("origen", JSON.stringify(nuevo));
    return JSON.parse(sessionStorage.getItem("origen")) || nuevo;
  } catch {
    return nuevo;
  }
}
const origen = leerOrigen();
const ref = [origen.fuente, origen.campania].filter(Boolean).join("/");

function enlace(texto) {
  const numero = (CONFIG.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(ref ? `${texto}\n(Ref: ${ref})` : texto)}`;
}

// ?servicio=mantenimiento adapta el titular y el mensaje al anuncio.
const pedido = Object.hasOwn(SERVICIOS, params.get("servicio")) ? params.get("servicio") : null;
if (pedido) $("titular").textContent = SERVICIOS[pedido].titular;

document.querySelectorAll("[data-brand]").forEach((el) => { el.textContent = CONFIG.marca; });

// Evento para Google Tag Manager.
window.dataLayer = window.dataLayer || [];
document.querySelectorAll("[data-wa]").forEach((a) => {
  const boton = a.dataset.wa;
  const servicio = SERVICIOS[boton] ? boton : pedido;
  a.href = enlace(servicio ? SERVICIOS[servicio].texto : TEXTO_GENERAL);
  a.addEventListener("click", () => {
    window.dataLayer.push({ event: "whatsapp_click", boton, servicio: servicio || "general", fuente: origen.fuente, campania: origen.campania });
  });
});

// Respaldo: solo se muestra con datos reales cargados en config.js.
if (CONFIG.experiencia || CONFIG.marcas.length) {
  $("experiencia").textContent = CONFIG.experiencia;
  $("marcas").replaceChildren(...CONFIG.marcas.map((m) => Object.assign(document.createElement("li"), { textContent: m })));
  $("respaldo").hidden = false;
}

// El corte: se reproduce una vez, cuando la señal entra en pantalla.
new IntersectionObserver((entradas, obs) => {
  if (!entradas[0].isIntersecting) return;
  $("corte").classList.add("play");
  obs.disconnect();
}, { threshold: 0.6 }).observe(document.querySelector(".signal"));

// En el celular, la barra fija aparece solo cuando no hay otro botón principal a la vista.
const visibles = new Set();
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
  $("fija").classList.toggle("on", visibles.size === 0);
});
document.querySelectorAll(".hero, #visita .btn, #cierre").forEach((el) => observador.observe(el));

if (!CONFIG.whatsapp) console.warn("Falta configurar el número de WhatsApp en config.js");
