const CLAVE_VISITAS = "trueno.visitas.v1";

function leerVisitas() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_VISITAS));
    return Array.isArray(datos) ? datos.filter(v => v && typeof v.id === "string" && Number.isInteger(v.nota)) : [];
  } catch {
    return [];
  }
}

function guardarVisitas(visitas) {
  try {
    localStorage.setItem(CLAVE_VISITAS, JSON.stringify(visitas));
    return true;
  } catch {
    return false;
  }
}
