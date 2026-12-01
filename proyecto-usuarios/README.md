# Proyecto final: API sencilla en Node.js, cliente en React y prototipo en Figma

He creado una aplicación que muestra la lista de los 12 alumnos de mi clase. Los datos salen de una API que he hecho con Node.js y se ven en una página hecha con React. También diseñé el prototipo en Figma.

![Inicial](./componentes/fotos/Inicial.png)
![Final](./componentes/fotos/Final.png)
![Error](./componentes/fotos/Error.png)

## Prototipo en Figma

[Lista de Usuarios](https://www.figma.com/design/Z3RyitGAzO3nEXUDm3dN47/Lista-de-Usuarios?node-id=0-1&t=RN6OTpwVYR4IMcoK-1)

El prototipo tiene una sola pantalla, «Lista de Usuarios». Arriba hay una caja gris con el título y el botón «Mostrar Usuarios», y debajo otra caja gris donde aparecen las tarjetas de los alumnos al pulsar el botón.

## Herramientas que he usado

- Figma
- Visual Studio Code
- Node.js y npm
- Vite + React
- Git y GitHub

## Estructura

- `api/api.js`: la API. Devuelve los 12 alumnos en JSON en `/api/usuarios`.
- `cliente/`: la página en React. El componente principal es `src/App.jsx`, los estilos están en `src/App.css` y las fotos de los alumnos en `public/fotos/`.
- `componentes/`: el paquete `usuarios-componentes` con los tres componentes. También está empaquetado en `usuarios-componentes-1.0.0.tgz`, que es lo que instala el cliente.
- `Imagenes/`: la captura del resultado final.

## Los tres componentes

He dividido el código de React en tres partes. Están en el paquete `componentes`.

| Componente | Props | Qué hace |
|---|---|---|
| `CargaUsuarios` | `url` (`http://localhost:3000/api/usuarios`), `children` | Pide los usuarios a la API y los guarda con `useState`, junto con el mensaje de error si falla. Le pasa a su hijo la lista, la función `cargar` y el error. |
| `BotonCargar` | `texto` («Mostrar Usuarios»), `onClick` | Dibuja el botón y ejecuta la función que recibe al hacer clic. |
| `ListaUsuarios` | `usuarios` | Dibuja la lista con la foto, el nombre, la fecha de nacimiento (en formato DD/MM/AAAA) y el email de cada alumno. |

Usé el patrón *render prop* en `CargaUsuarios`: su hijo es una función que recibe `{ usuarios, cargar, error }`. Lo hice así porque un componente no puede devolver datos a quien lo usa, y de esta forma `App.jsx` puede usar la lista que se carga sin tener que guardar él el estado. Así la lógica (pedir los datos) queda separada de lo que se ve (el botón y la lista).

## Cómo ejecutarlo

Hacen falta dos terminales a la vez.

API:

```
cd api
node api.js
```

Cliente:

```
cd cliente
npm install
npm run dev
```

Después se abre http://localhost:5173/ y se pulsa **Mostrar Usuarios**.

## Pruebas que he hecho

- Abrí http://localhost:3000/api/usuarios en el navegador y salen los 12 alumnos en JSON.
- Abrí http://localhost:3000/ y sale «No encontrado», porque la API solo responde en `/api/usuarios`.
- Comprobé que la API envía la cabecera `Access-Control-Allow-Origin: http://localhost:5173`.
- Al pulsar «Mostrar Usuarios» en el cliente aparecen las 12 tarjetas con foto, nombre, fecha y email.
- Con la API apagada, al pulsar el botón aparece el mensaje «No se pudieron cargar los usuarios. Inténtalo de nuevo.».
- Después de añadir el email, comprobé que se ve en la API y en la lista.

## Preguntas

### 1. ¿Qué criterio de usabilidad o accesibilidad has aplicado en tu prototipo y por qué elegiste esos controles y colores?

He elegido los colores porque eran más simples, fáciles y rápidos de utilizar, al igual que la tipografía, que está reciclada de un trabajo anterior. El botón es azul para que destaque y llame la atención, ya que es el elemento principal con el que interactúa el usuario. También he buscado que los textos sean fáciles de leer y que la información esté bien organizada.

### 2. ¿Qué ocurre en tu código desde que pulsas el botón hasta que aparece la lista de usuarios?

1. Al pulsar el botón, `BotonCargar` ejecuta la función `cargar` que le pasa `CargaUsuarios`.
2. `cargar` borra el error anterior y hace un `fetch` a `http://localhost:3000/api/usuarios`.
3. La API responde con los usuarios en formato JSON.
4. Si la respuesta es correcta, la convierto con `res.json()` y la guardo en el estado con `setUsuarios`. Si falla, guardo un mensaje con `setError`.
5. Al cambiar el estado, React vuelve a dibujar la página.
6. `ListaUsuarios` recorre la lista con `map()` y pinta una tarjeta por cada alumno.

### 3. ¿Qué es CORS y por qué tu API necesita configurarlo para que el cliente del puerto 5173 pueda llamarla?

CORS es una protección del navegador que impide que una página lea datos de otro origen. Mi cliente está en el puerto 5173 y mi API en el 3000, y para el navegador son orígenes distintos. Por eso la API envía la cabecera `Access-Control-Allow-Origin: http://localhost:5173`, que le dice al navegador que ese cliente tiene permiso para usar sus datos. También responde a las peticiones `OPTIONS`, que el navegador puede mandar antes para preguntar si tiene permiso.
