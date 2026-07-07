import { useState } from 'react';

export function FormularioContacto({ onAgregar }) {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!nombre.trim() || !apellido.trim()) {
      setError('El nombre y el apellido son obligatorios.');
      return;
    }

    try {
      await onAgregar({ nombre: nombre.trim(), apellido: apellido.trim() });
      setNombre('');
      setApellido('');
    } catch (err) {
      setError('Hubo un error al guardar el contacto.');
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Agregar Nuevo Contacto</h5>
      </div>
      <div className="card-body">
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit} className="d-flex gap-2">
          <input type="text" className="form-control" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <input type="text" className="form-control" placeholder="Apellido" value={apellido} onChange={(e) => setApellido(e.target.value)} />
          <button type="submit" className="btn btn-success">Guardar</button>
        </form>
      </div>
    </div>
  );
}