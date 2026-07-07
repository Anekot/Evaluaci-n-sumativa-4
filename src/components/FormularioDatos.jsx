import { useState } from 'react';

export function FormularioDatos({ onAgregarDato, onCancelar }) {
  const [tipo, setTipo] = useState('Personal');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [direccion, setDireccion] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const telLimpio = telefono.trim();
    const correoLimpio = correo.trim();
    const dirLimpia = direccion.trim();

    if (!telLimpio && !correoLimpio && !dirLimpia) {
      setError('Debes ingresar al menos un teléfono, correo o dirección.');
      return;
    }

    if (telLimpio) {
      const regexTelefono = /^[2-9]\d{8}$/;
      if (!regexTelefono.test(telLimpio)) {
        setError('El teléfono debe tener exactamente 9 dígitos numéricos (ej: 920554940).');
        return;
      }
    }

    if (correoLimpio) {
      const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
      if (!regexCorreo.test(correoLimpio)) {
        setError('El correo electrónico no es válido. Debe incluir una terminación (ej: .cl o .com).');
        return;
      }
    }

    try {
      await onAgregarDato({
        tipo,
        telefono: telLimpio || null,
        correo: correoLimpio || null,
        direccion: dirLimpia || null
      });
      

      setTelefono('');
      setCorreo('');
      setDireccion('');
      onCancelar(); 
    } catch (err) {
      setError('Error al guardar el dato extra en la base de datos.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 p-3 border rounded bg-light">
      <h6 className="fw-bold text-secondary">Agregar Detalles</h6>
      {error && <div className="alert alert-danger py-2 small fw-bold">{error}</div>}
      
      <div className="mb-2">
        <label className="form-label small fw-bold mb-1">Tipo de Contacto</label>
        <select className="form-select form-select-sm" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="Personal">Personal</option>
          <option value="Trabajo">Trabajo</option>
          <option value="Casa">Casa</option>
        </select>
      </div>
      
      <div className="mb-2">
        <input 
          type="tel" 
          maxLength="9" 
          className="form-control form-control-sm" 
          placeholder="Teléfono (9 números, ej: 920554940)" 
          value={telefono} 
          onChange={(e) => setTelefono(e.target.value.replace(/\D/g, ''))} 
        />
      </div>
      
      <div className="mb-2">
        <input 
          type="text" 
          className="form-control form-control-sm" 
          placeholder="Correo electrónico (ej: nombre@correo.cl)" 
          value={correo} 
          onChange={(e) => setCorreo(e.target.value.trim())} 
        />
      </div>
      
      <div className="mb-2">
        <textarea 
          className="form-control form-control-sm" 
          placeholder="Dirección" 
          value={direccion} 
          onChange={(e) => setDireccion(e.target.value)}
        ></textarea>
      </div>
      
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary btn-sm">Guardar Dato</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  );
}