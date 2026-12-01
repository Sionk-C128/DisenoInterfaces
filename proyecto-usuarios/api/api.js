// Importamos el módulo nativo 'http' (ES Modules)
import http from 'http';

// Lista de estudiantes de la clase
const usuarios = [
  { id: 1,  nombre: 'Rodrigo Vladimir', apellidos: 'Alcantara Gutierrez', urlImagen: '/fotos/01.png', fechaNacimiento: '2002-01-24' , email: 'RVAG@gmail.com' },
  { id: 2,  nombre: 'Evis',             apellidos: 'Amponsah Omane',      urlImagen: '/fotos/02.png', fechaNacimiento: '2003-03-02' , email: 'EAO@gmail.com' },
  { id: 3,  nombre: 'Zakaria',          apellidos: 'Bourahla Boudaoudi',  urlImagen: '/fotos/03.png', fechaNacimiento: '1987-03-14' , email: 'ZBB@gmail.com' },
  { id: 4,  nombre: 'Daniel Ionut',     apellidos: 'Carindatoiu',         urlImagen: '/fotos/04.png', fechaNacimiento: '2003-08-03' , email: 'DIC@gmail.com' },
  { id: 5,  nombre: 'Cristian',         apellidos: 'Ceamanos',            urlImagen: '/fotos/05.png', fechaNacimiento: '1999-08-04' , email: 'CC@gmail.com' },
  { id: 6,  nombre: 'Andres',           apellidos: 'Dimidov Argente',     urlImagen: '/fotos/06.png', fechaNacimiento: '2003-01-30' , email: 'ADA@gmail.com' },
  { id: 7,  nombre: 'Abderrahman',      apellidos: 'Labiod Toumi',        urlImagen: '/fotos/07.png', fechaNacimiento: '2001-07-22' , email: 'AT@gmail.com' },
  { id: 8,  nombre: 'Gonzalo',          apellidos: 'Lazaro Rodrigo',      urlImagen: '/fotos/08.png', fechaNacimiento: '2006-09-30' , email: 'GLR@gmail.com' },
  { id: 9,  nombre: 'Noelia',           apellidos: 'Orleans Lopez',       urlImagen: '/fotos/09.png', fechaNacimiento: '1999-07-23' , email: 'NOL@gmail.com' },
  { id: 10, nombre: 'Sergio',           apellidos: 'Ruiz-Peinado Romanos',urlImagen: '/fotos/10.png', fechaNacimiento: '1997-07-04' , email: 'SR-PR@gmail.com' },
  { id: 11, nombre: 'Jorge',            apellidos: 'Ucendo Thomas',       urlImagen: '/fotos/11.png', fechaNacimiento: '2007-02-04' , email: 'JUT@gmail.com' },
  { id: 12, nombre: 'Maximo',           apellidos: 'Yuste Palacia',       urlImagen: '/fotos/12.png', fechaNacimiento: '2005-12-28' , email: 'MYP@gmail.com' }
];

const server = http.createServer((req, res) => {
  // CORS: permite que el cliente del puerto 5173 llame a esta API
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

server.listen(3000, () => {
  console.log('Servidor API en http://localhost:3000');
});