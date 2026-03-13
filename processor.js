const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE
});

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function validarRUT(rut) {
  return typeof rut === 'string' && rut.length > 0 && rut.includes('-');
}

function validarEdad(edad) {
  const edadNum = Number(edad);
  return !isNaN(edadNum) && edadNum > 0 && edadNum < 150;
}

function leerBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';

    req.on('data', chunk => {
      data += chunk;
    });

    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (error) {
        reject(new Error('JSON inválido'));
      }
    });

    req.on('error', error => reject(error));
  });
}

async function processor(req, res) {
  const url = new URL(req.url, 'http://127.0.0.1:3000');

  if (req.method === 'OPTIONS') {
    res.writeHead(200, headers);
    return res.end();
  }

  // GET /clientes con filtros
  if (req.method === 'GET' && url.pathname === '/clientes') {
    try {
      const rut = url.searchParams.get('rut');
      const edad = url.searchParams.get('edad');
      const edadMin = url.searchParams.get('edadMin');
      const edadMax = url.searchParams.get('edadMax');
      const nombre = url.searchParams.get('nombre');

      let sql = 'SELECT rut, nombre, edad FROM clientes';
      let params = [];

      if (rut) {
        sql += ' WHERE rut = $1 ORDER BY nombre';
        params = [rut];
      } else if (edad) {
        sql += ' WHERE edad = $1 ORDER BY nombre';
        params = [Number(edad)];
      } else if (edadMin && edadMax) {
        sql += ' WHERE edad BETWEEN $1 AND $2 ORDER BY nombre';
        params = [Number(edadMin), Number(edadMax)];
      } else if (nombre) {
        sql += ' WHERE nombre ILIKE $1 ORDER BY nombre';
        params = [nombre + '%'];
      } else {
        sql += ' ORDER BY nombre';
      }

      const { rows } = await pool.query(sql, params);

      if (rut && rows.length === 0) {
        res.writeHead(404, headers);
        return res.end(JSON.stringify({
          mensaje: 'cliente no existe'
        }));
      }

      if ((edad || (edadMin && edadMax) || nombre) && rows.length === 0) {
        res.writeHead(404, headers);
        return res.end(JSON.stringify({
          mensaje: 'no hay clientes que cumplan con el criterio'
        }));
      }

      res.writeHead(200, headers);
      return res.end(JSON.stringify(rows));
    } catch (error) {
      console.error('Error en GET /clientes:', error);
      res.writeHead(500, headers);
      return res.end(JSON.stringify({
        error: 'Error al consultar clientes'
      }));
    }
  }

  // POST /clientes
  if (req.method === 'POST' && url.pathname === '/clientes') {
    try {
      const body = await leerBody(req);
      const { rut, nombre, edad } = body;

      if (rut === undefined || nombre === undefined || edad === undefined) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'Faltan campos requeridos: rut, nombre, edad'
        }));
      }

      if (!validarRUT(rut)) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'RUT inválido. Debe incluir formato: ej. 12345678-9'
        }));
      }

      if (typeof nombre !== 'string' || nombre.trim().length === 0) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'El nombre debe ser un texto válido'
        }));
      }

      if (!validarEdad(edad)) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'La edad debe ser numérica y estar entre 1 y 149'
        }));
      }

      try {
        const { rows } = await pool.query(
          'INSERT INTO clientes (rut, nombre, edad) VALUES ($1, $2, $3) RETURNING *',
          [rut, nombre.trim(), Number(edad)]
        );

        res.writeHead(201, headers);
        return res.end(JSON.stringify({
          mensaje: 'Cliente creado exitosamente',
          cliente: rows[0]
        }));
      } catch (dbError) {
        if (dbError.code === '23505') {
          res.writeHead(409, headers);
          return res.end(JSON.stringify({
            error: `El RUT ${rut} ya existe en la base de datos`
          }));
        }
        throw dbError;
      }
    } catch (error) {
      console.error('Error en POST /clientes:', error);
      res.writeHead(500, headers);
      return res.end(JSON.stringify({
        error: error.message || 'Error al crear cliente'
      }));
    }
  }

  // PUT /clientes/:rut
  if (req.method === 'PUT' && url.pathname.startsWith('/clientes/')) {
    try {
      const rut = url.pathname.split('/')[2];

      if (!rut || rut.trim().length === 0) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'RUT requerido en la URL'
        }));
      }

      const body = await leerBody(req);
      const { nombre } = body;

      if (!nombre) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'El campo nombre es requerido'
        }));
      }

      if (typeof nombre !== 'string' || nombre.trim().length === 0) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'El nombre debe ser un texto válido'
        }));
      }

      const { rows: clienteExistente } = await pool.query(
        'SELECT * FROM clientes WHERE rut = $1',
        [rut]
      );

      if (clienteExistente.length === 0) {
        res.writeHead(404, headers);
        return res.end(JSON.stringify({
          error: `Cliente con RUT ${rut} no encontrado`
        }));
      }

      const { rows } = await pool.query(
        'UPDATE clientes SET nombre = $1 WHERE rut = $2 RETURNING *',
        [nombre.trim(), rut]
      );

      res.writeHead(200, headers);
      return res.end(JSON.stringify({
        mensaje: 'Cliente modificado exitosamente',
        cliente: rows[0]
      }));
    } catch (error) {
      console.error('Error en PUT /clientes/:rut:', error);
      res.writeHead(500, headers);
      return res.end(JSON.stringify({
        error: error.message || 'Error al modificar cliente'
      }));
    }
  }

  // DELETE /clientes/:rut
  if (req.method === 'DELETE' && url.pathname.startsWith('/clientes/')) {
    try {
      const rut = url.pathname.split('/')[2];

      if (!rut || rut.trim().length === 0) {
        res.writeHead(400, headers);
        return res.end(JSON.stringify({
          error: 'RUT requerido en la URL'
        }));
      }

      const { rows: clienteExistente } = await pool.query(
        'SELECT * FROM clientes WHERE rut = $1',
        [rut]
      );

      if (clienteExistente.length === 0) {
        res.writeHead(404, headers);
        return res.end(JSON.stringify({
          error: `Cliente con RUT ${rut} no encontrado`
        }));
      }

      const { rows } = await pool.query(
        'DELETE FROM clientes WHERE rut = $1 RETURNING *',
        [rut]
      );

      res.writeHead(200, headers);
      return res.end(JSON.stringify({
        mensaje: 'Cliente eliminado exitosamente',
        clienteEliminado: rows[0]
      }));
    } catch (error) {
      console.error('Error en DELETE /clientes/:rut:', error);
      res.writeHead(500, headers);
      return res.end(JSON.stringify({
        error: error.message || 'Error al eliminar cliente'
      }));
    }
  }

  // DELETE /clientes?edad=... o DELETE /clientes?edadMin=...&edadMax=...
  if (req.method === 'DELETE' && url.pathname === '/clientes') {
    try {
      const edad = url.searchParams.get('edad');
      const edadMin = url.searchParams.get('edadMin');
      const edadMax = url.searchParams.get('edadMax');

      if (edad) {
        const { rows } = await pool.query(
          'DELETE FROM clientes WHERE edad = $1 RETURNING nombre',
          [Number(edad)]
        );

        if (rows.length === 0) {
          res.writeHead(404, headers);
          return res.end(JSON.stringify({
            mensaje: 'no hay clientes que cumplan con el criterio'
          }));
        }

        res.writeHead(200, headers);
        return res.end(JSON.stringify({
          mensaje: 'Clientes eliminados exitosamente',
          nombresEliminados: rows.map(cliente => cliente.nombre)
        }));
      }

      if (edadMin && edadMax) {
        const { rows } = await pool.query(
          'DELETE FROM clientes WHERE edad BETWEEN $1 AND $2 RETURNING nombre',
          [Number(edadMin), Number(edadMax)]
        );

        if (rows.length === 0) {
          res.writeHead(404, headers);
          return res.end(JSON.stringify({
            mensaje: 'no hay clientes que cumplan con el criterio'
          }));
        }

        res.writeHead(200, headers);
        return res.end(JSON.stringify({
          mensaje: 'Clientes eliminados exitosamente',
          nombresEliminados: rows.map(cliente => cliente.nombre)
        }));
      }

      res.writeHead(400, headers);
      return res.end(JSON.stringify({
        error: 'Debe indicar edad o edadMin y edadMax para eliminar por criterio'
      }));
    } catch (error) {
      console.error('Error en DELETE /clientes con criterio:', error);
      res.writeHead(500, headers);
      return res.end(JSON.stringify({
        error: error.message || 'Error al eliminar clientes por criterio'
      }));
    }
  }

  res.writeHead(404, headers);
  res.end(JSON.stringify({
    error: 'Ruta no encontrada'
  }));
}

module.exports = processor;
