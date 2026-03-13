# Ejercicio Práctico - Consultas parametrizadas

En esta actividad hice un sistema de clientes con Node.js y PostgreSQL.

La idea fue ampliar el trabajo anterior usando consultas parametrizadas con `pg`, agregando filtros para consultar clientes y también nuevas opciones para eliminar por criterios.

Además de eso, hice un frontend simple para poder consultar, crear, modificar y eliminar clientes desde el navegador.

### Tecnologías usadas

- Node.js
- PostgreSQL
- pg
- dotenv
- HTML
- CSS
- JavaScript
- Thunder Client
- pgAdmin 4

## Paso 1: iniciar proyecto Node

Primero creé la carpeta `modulo-07-03`, inicié el proyecto con Node y dejé la estructura base para empezar a trabajar.

![Inicio Node](img/01.inicio-node.png)



## Paso 2: crear base de datos

Preparé la base de datos y la tabla `clientes` en PostgreSQL con datos de prueba para poder consultar desde el backend.

![Base de datos 1](img/02.1.base-datos.png)

![Base de datos 2](img/02.2.base-datos.png)



## Paso 3: conexión inicial del backend

Después hice la primera versión de `index.js` y `processor.js` para conectar Node con PostgreSQL y comprobar que el servidor respondiera.

![Index.js 1](img/03.1.indexjs.png)

![Index.js 2](img/03.2.indexjs.png)

También probé en el navegador que la ruta funcionara y mostrara los clientes en formato JSON.

![Prueba en navegador](img/03.3.navegador.png)



## Paso 4: filtros en GET /clientes

Amplié `GET /clientes` para que permitiera consultar por `rut`, `edad`, rango de edades y nombre usando query params.

![Actualización processor](img/04.1.actualizacion-processor.png)

Después fui probando los distintos filtros en el navegador.

![Navegador 1](img/04.2.navegador-1.png)

![Navegador 2](img/04.3.navegador-2.png)

![Navegador 3](img/04.4.navegador-3.png)

![Navegador 4](img/04.5.navegador-4.png)

![Navegador 5](img/04.6.navegador-5.png)



## Paso 5: CRUD base

Agregué nuevamente las operaciones principales del CRUD para trabajar con clientes.

- `POST /clientes`
- `PUT /clientes/:rut`
- `DELETE /clientes/:rut`

También dejé las validaciones básicas para los datos ingresados.

![CRUD base](img/05.1.crud-base.png)



### Crear cliente

Primero probé la creación correcta de clientes.

![Crear clientes](img/05.2.crear-clientes.png)



### Validaciones

Después probé distintos errores y validaciones para comprobar que el backend respondiera correctamente.

![Campos faltantes](img/05.3.campos-faltantes.png)

![RUT duplicado](img/05.4.rut-duplicado.png)

![Edad inválida](img/05.5.edad-invalida.png)

![RUT inválido](img/05.7.rut-invalido.png)

![Campo requerido](img/05.8.campo-requerido.png)



### Modificar y eliminar

Luego probé modificar el nombre de un cliente y también eliminarlo por RUT.

![Cliente modificado](img/05.6.cliente-modificado.png)

![Cliente eliminado](img/05.9.cliente-eliminado.png)

![RUT no existe](img/05.10.rut-noexiste.png)



### Comprobaciones

También revisé las respuestas en Thunder Client y verifiqué los cambios directamente en pgAdmin.

![Comprobación Thunder 1](img/05.11.comprobacion-thunder.png)

![Comprobación Thunder 2](img/05.12.comprobacion-thunder.png)

![Comprobación pgAdmin](img/05.13.comprobacion-pgadmin.png)



## Paso 6: eliminar por edad y rango

En este paso agregué nuevas opciones para eliminar clientes por criterio, usando `edad` o un rango entre `edadMin` y `edadMax`.

![Delete processor](img/06.1.delete-processor.png)



### Pruebas de eliminación

Probé la eliminación por criterio en Thunder Client y luego revisé el resultado en pgAdmin.

![Delete Thunder](img/06.2.delete-thunder.png)

![Delete pgAdmin](img/06.3.delete-pgadmin.png)

![Eliminar clientes](img/06.4.eliminar-clientes.png)



### Validaciones de esta parte

También probé errores cuando el criterio no era válido o cuando faltaban datos.

![Delete RUT inválido](img/06.5.delete-rutinvalido.png)

![Indicar datos](img/06.6.indicar-datos.png)



## Paso 7: crear el frontend base

Después empecé la parte del frontend. Primero actualicé `index.js` para servir archivos estáticos y luego hice la estructura básica de la página.

![Actualizar index.js](img/07.1.actualizar-indexjs.png)

![Index HTML](img/07.2.indexhtml.png)

![Style CSS](img/07.3.stylecss.png)

![Script JS](img/07.4.scriptjs.png)

Finalmente comprobé que el frontend cargara en el navegador.

![Probar navegador](img/07.5.probar-navegador.png)



## Paso 8: conectar frontend con backend

En este paso conecté los formularios del frontend con el backend usando `fetch` en `script.js`.

![Actualizar script.js](img/08.1.actualizar-scriptjs.png)



### Pruebas desde el navegador

Probé varias acciones directamente desde la página web.

![Consultar todos](img/08.2.consultar-todos.png)

![Crear cliente](img/08.3.crear-cliente.png)

![Consultar todos otra vez](img/08.4.colsultar-todos.png)

![Modificar cliente](img/08.5.modificar-cliente.png)

![Consultar todos final](img/08.6.consultar-todos.png)



## Archivos

Archivos principales:

- `index.js`: levanta el servidor y carga los archivos del frontend.
- `processor.js`: contiene las rutas, validaciones y consultas a la base de datos.
- `.env`: guarda las variables de entorno para la conexión con PostgreSQL.
- `package.json`: contiene la configuración del proyecto y sus dependencias.
- `public/index.html`: estructura del frontend.
- `public/style.css`: estilos del frontend.
- `public/script.js`: lógica del frontend para consumir la API.
- `img/`: carpeta con las capturas de evidencia.



## Autor

Patricio Valenzuela



## Repositorio GitHub

https://github.com/PATRICIORVH/modulo-07-03 
