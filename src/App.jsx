import { useState, useEffect } from 'react';
import { obtenerContactos, agregarContacto, eliminarContactoAPI } from './services/api';
import { FormularioContacto } from './components/FormularioContacto';
import { ContactoItem } from './components/ContactoItem';

function App() {
  const [contactos, setContactos] = useState([]);
  const [errorGlobal, setErrorGlobal] = useState('');
  const [cargando, setCargando] = useState(true);

  const cargarAgenda = async () => {
    try {
      const data = await obtenerContactos();
      setContactos(data);
    } catch (err) {
      setErrorGlobal('Error de conexión con la base de datos.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarAgenda();
  }, []);

  const handleAgregarContacto = async (nuevoContacto) => {
    const [contactoInsertado] = await agregarContacto(nuevoContacto);
    setContactos([contactoInsertado, ...contactos]);
  };

  const handleEliminarContacto = async (id) => {
    if (window.confirm('¿Seguro que quieres eliminar este contacto y todos sus datos?')) {
      try {
        await eliminarContactoAPI(id);
        setContactos(contactos.filter((c) => c.id_contacto !== id));
      } catch (err) {
        alert('Hubo un error al eliminar el contacto.');
      }
    }
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4 text-primary">Agenda de Contactos</h1>
      
      {errorGlobal && <div className="alert alert-danger">{errorGlobal}</div>}
      
      <FormularioContacto onAgregar={handleAgregarContacto} />

      <h3 className="mb-3">Tus Contactos</h3>
      
      {cargando ? (
        <div className="text-center"><div className="spinner-border text-primary" role="status"></div></div>
      ) : contactos.length === 0 ? (
        <div className="alert alert-info">Tu agenda está vacía. ¡Agrega un contacto arriba!</div>
      ) : (
        <div className="list-group">
          {contactos.map((contacto) => (
            <ContactoItem 
              key={contacto.id_contacto} 
              contacto={contacto} 
              onEliminarContacto={handleEliminarContacto} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;