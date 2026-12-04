const formulario = porId("registro");
const provincias = Array.from(porId("provincia").options).slice(1).map(opcion => opcion.value);
let visitas = leerVisitas();

function hoy() {
  const fecha = new Date();
  return [fecha.getFullYear(), String(fecha.getMonth()+1).padStart(2,"0"), String(fecha.getDate()).padStart(2,"0")].join("-");
}

const reglas = {
  soda: valor => valor.length >= 3 && valor.length <= 40 || "Escribí entre 3 y 40 caracteres.",
  provincia: valor => provincias.includes(valor) || "Elegí una provincia.",
  plato: valor => valor.length >= 3 || "Escribí al menos 3 caracteres.",
  nota: valor => Number.isInteger(Number(valor)) && Number(valor) >= 1 && Number(valor) <= 5 || "Elegí un entero de 1 a 5.",
  fecha: valor => Boolean(valor) && valor <= hoy() || "Elegí la fecha de hoy o una anterior."
};

function validar(nombre) {
  const resultado = reglas[nombre](porId(nombre).value.trim());
  mostrarError(nombre, resultado === true ? "" : resultado);
  return resultado === true;
}

function refrescar() {
  pintar(visitas, provincias, porId("filtro").value);
}

function actualizar() {
  porId("guardado").textContent = guardarVisitas(visitas) ? "" : "El navegador no pudo guardar los cambios para la próxima sesión.";
  refrescar();
}

formulario.addEventListener("input", evento => {
  const nombre = evento.target.name;
  if (reglas[nombre] && porId(nombre + "-error").textContent) validar(nombre);
});

formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  const errores = Object.keys(reglas).filter(nombre => !validar(nombre));
  if (errores.length) {
    porId(errores[0]).focus();
    return;
  }
  const datos = new FormData(formulario);
  visitas.unshift({
    id: crypto.randomUUID(), soda: datos.get("soda").trim(),
    provincia: datos.get("provincia"), plato: datos.get("plato").trim(),
    nota: Number(datos.get("nota")), fecha: datos.get("fecha"),
    compa: datos.get("compa") || "Fui solo", volver: datos.has("volver"), favorita: false
  });
  formulario.reset();
  actualizar();
});

porId("tarjetas").addEventListener("click", evento => {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) return;
  const visita = visitas.find(v => v.id === boton.closest("article").dataset.id);
  if (boton.dataset.accion === "favorita") visita.favorita = !visita.favorita;
  else if (confirm("¿Borrar la visita a " + visita.soda + "?")) visitas = visitas.filter(v => v !== visita);
  else return;
  actualizar();
});

porId("filtro").addEventListener("change", refrescar);
refrescar();
obtenerCompas().then(nombres => listarCompas(nombres)).catch(() =>
  listarCompas([], "No se pudieron cargar los compas; podés registrar la visita como 'Fui solo'."));
