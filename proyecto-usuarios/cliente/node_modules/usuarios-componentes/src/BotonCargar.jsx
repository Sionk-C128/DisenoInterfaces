// COMPONENTE 2: solo muestra el botón y ejecuta la función recibida al hacer clic.
function BotonCargar({ texto = 'Mostrar Usuarios', onClick = () => {} }) {
  return (
    <button type="button" className="boton-cargar" onClick={onClick}>
      {texto}
    </button>
  );
}

export default BotonCargar;