// Convierte 2002-01-24 en 24/01/2002
function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('/');
}

// COMPONENTE 3: recibe la lista por props y la dibuja.
function ListaUsuarios({ usuarios = [] }) {
  return (
    <ul className="lista-usuarios">
      {usuarios.map(u => (
        <li key={u.id} className="tarjeta-usuario">
          <img src={u.urlImagen} alt={`Foto de ${u.nombre} ${u.apellidos}`} />
          <div className="datos-usuario">
            <p className="nombre">{u.nombre} {u.apellidos}</p>
            <p className="fecha">{formatearFecha(u.fechaNacimiento)}</p>
            {u.email && <p className="email">{u.email}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;