import { useState } from 'react';

// COMPONENTE 1: se encarga de la carga de datos.
// Guarda el estado y se lo pasa a su hijo (render prop).
function CargaUsuarios({ url = 'http://localhost:3000/api/usuarios', children }) {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState('');

  // Se ejecuta al pulsar el botón
  function cargar() {
    setError('');
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Respuesta incorrecta');
        return res.json();
      })
      .then(datos => setUsuarios(datos))
      .catch(() => setError('No se pudieron cargar los usuarios. Inténtalo de nuevo.'));
  }

  return children({ usuarios, cargar, error });
}

export default CargaUsuarios;