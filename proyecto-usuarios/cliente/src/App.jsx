// Importamos los 3 componentes desde NUESTRO paquete
import { CargaUsuarios, BotonCargar, ListaUsuarios } from 'usuarios-componentes';

// Componente principal: une las tres piezas
function App() {
  return (
    <CargaUsuarios>
      {({ usuarios, cargar, error }) => (
        <main className="app">
          <header className="cabecera">
            <h1>Lista de Usuarios</h1>
            <BotonCargar texto="Mostrar Usuarios" onClick={cargar} />
            {error && <p role="alert" className="error">{error}</p>}
          </header>

          <section className="contenedor-lista" aria-live="polite">
            <ListaUsuarios usuarios={usuarios} />
          </section>
        </main>
      )}
    </CargaUsuarios>
  );
}

export default App;