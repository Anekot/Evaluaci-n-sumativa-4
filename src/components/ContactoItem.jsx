import { useState, useEffect } from 'react';
import { obtenerDatosDeContacto, agregarDatoContactoAPI, eliminarDatoContactoAPI } from '../services/api';
import { FormularioDatos } from './FormularioDatos';

export function ContactoItem({ contacto, onEliminarContacto }) {
  const [datosExtra, setDatosExtra] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [cargando, setCargando] = useState(false);

  const cargarDatosExtra = async () => {
    try {
      const data = await obtenerDatosDeContacto(contacto.id_contacto);
      setDatosExtra(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    cargarDatosExtra();
  }, [contacto.id_contacto]);

  const handleAgregarDato = async (nuevoDato) => {
    const datoConId = { ...nuevoDato, id_contacto: contacto.id_contacto };
    const [datoInsertado] = await agregarDatoContactoAPI(datoConId);
    setDatosExtra([...datosExtra, datoInsertado]);
  };

  const handleEliminarDato = async (idDato) => {
    if(window.confirm("¿Seguro que deseas eliminar este detalle?")) {
      await eliminarDatoContactoAPI(idDato);
      setDatosExtra(datosExtra.filter(d => d.id_dato_contacto !== idDato));
    }
  };

  return (
    <div className="list-group-item mb-3 shadow-sm border rounded">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0 fw-bold">{contacto.nombre} {contacto.apellido}</h5>
        <button className="btn btn-danger btn-sm" onClick={() => onEliminarContacto(contacto.id_contacto)}>
          Eliminar Contacto
        </button>
      </div>

      <div className="ps-3 border-start border-3 border-primary bg-light p-2 mb-2">
        <h6 className="text-muted small mb-2">DATOS ASOCIADOS:</h6>
        {datosExtra.length === 0 ? (
          <p className="small text-muted mb-0">No hay detalles extra para este contacto.</p>
        ) : (
          <ul className="list-unstyled mb-0">
            {datosExtra.map((dato) => (
              <li key={dato.id_dato_contacto} className="small mb-1 d-flex justify-content-between align-items-center">
                <span>
                  <span className="badge bg-secondary me-2">{dato.tipo}</span>
                  {dato.telefono && <span>📞 {dato.telefono} </span>}
                  {dato.correo && <span>✉️ {dato.correo} </span>}
                  {dato.direccion && <span>🏠 {dato.direccion}</span>}
                </span>
                <button className="btn btn-sm text-danger p-0" onClick={() => handleEliminarDato(dato.id_dato_contacto)}>✖</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!mostrarFormulario ? (
        <button className="btn btn-outline-primary btn-sm mt-1" onClick={() => setMostrarFormulario(true)}>
          + Añadir Teléfono/Correo/Dirección
        </button>
      ) : (
        <FormularioDatos 
          onAgregarDato={handleAgregarDato} 
          onCancelar={() => setMostrarFormulario(false)} 
        />
      )}
    </div>
  );
}