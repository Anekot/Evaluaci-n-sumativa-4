const BASE_URL = import.meta.env.VITE_SUPABASE_URL;
const API_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const headers = {
  "Content-Type": "application/json",
  "apikey": API_KEY,
  "Authorization": `Bearer ${API_KEY}`,
  "Prefer": "return=representation"
};

export const obtenerContactos = async () => {
  const respuesta = await fetch(`${BASE_URL}/rest/v1/contacto?select=*&order=id_contacto.desc`, { headers });
  if (!respuesta.ok) throw new Error("Error al obtener contactos");
  return respuesta.json();
};

export const agregarContacto = async (contacto) => {
  const respuesta = await fetch(`${BASE_URL}/rest/v1/contacto`, {
    method: "POST", headers, body: JSON.stringify(contacto)
  });
  if (!respuesta.ok) throw new Error("Error al crear contacto");
  return respuesta.json();
};

export const eliminarContactoAPI = async (id) => {
  const respuesta = await fetch(`${BASE_URL}/rest/v1/contacto?id_contacto=eq.${id}`, {
    method: "DELETE", headers
  });
  if (!respuesta.ok) throw new Error("Error al eliminar contacto");
};

export const obtenerDatosDeContacto = async (idContacto) => {
  const respuesta = await fetch(`${BASE_URL}/rest/v1/dato_contacto?id_contacto=eq.${idContacto}`, { headers });
  if (!respuesta.ok) throw new Error("Error al obtener datos adicionales");
  return respuesta.json();
};

export const agregarDatoContactoAPI = async (dato) => {
  const respuesta = await fetch(`${BASE_URL}/rest/v1/dato_contacto`, {
    method: "POST", headers, body: JSON.stringify(dato)
  });
  if (!respuesta.ok) throw new Error("Error al agregar dato");
  return respuesta.json();
};

export const eliminarDatoContactoAPI = async (idDato) => {
  const respuesta = await fetch(`${BASE_URL}/rest/v1/dato_contacto?id_dato_contacto=eq.${idDato}`, {
    method: "DELETE", headers
  });
  if (!respuesta.ok) throw new Error("Error al eliminar dato");
};