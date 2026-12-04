# Pasaporte Gallo Pinto
Bitácora de Trueno para registrar sodas y completar una ruta gastronómica por las siete provincias de Costa Rica.

## Uso
Descomprimí el ZIP y abrí index.html en un navegador moderno. Indicá la soda, provincia, plato, nota y fecha. Elegí un compa o «Fui solo», indicá si volverías y pulsá Registrar visita. Cada tarjeta permite marcar una favorita o borrar la visita con confirmación. El filtro cambia las tarjetas visibles, no el resumen global. Las visitas se conservan en el navegador y perfil usados; en modo privado se pierden al cerrar la sesión.

## Estructura
- index.html: formulario, pasaporte y estructura semántica.
- css/estilos.css: paleta, tipografía y diseño adaptable.
- js/storage.js: lectura y escritura del historial local.
- js/api.js: obtiene los nombres desde [JSONPlaceholder](https://jsonplaceholder.typicode.com/users).
- js/ui.js: construye tarjetas, opciones y resumen.
- js/app.js: arranque, estado, validaciones y eventos.

Si no hay conexión con la API, podés registrar visitas como «Fui solo».

## Publicación
- [Repositorio público](https://github.com/jdmorera01/Practice12-Web_Design_and_Programming)
- [Pasaporte Gallo Pinto en GitHub Pages](https://jdmorera01.github.io/Practice12-Web_Design_and_Programming/)

## Uso de IA
Se proporcionó a Codex el enunciado y se le pidió desarrollar la práctica. Generó la estructura HTML, los estilos, los cuatro archivos JavaScript y este README.
