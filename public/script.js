const resultado = document.getElementById('resultado');

function mostrarResultado(data) {
  resultado.textContent = JSON.stringify(data, null, 2);
}

// CONSULTAR
document.getElementById('form-consultar').addEventListener('submit', async (e) => {
  e.preventDefault();

  const rut = document.getElementById('rutConsulta').value.trim();
  const edad = document.getElementById('edadConsulta').value.trim();
  const edadMin = document.getElementById('edadMinConsulta').value.trim();
  const edadMax = document.getElementById('edadMaxConsulta').value.trim();
  const nombre = document.getElementById('nombreConsulta').value.trim();

  let url = 'http://127.0.0.1:3000/clientes';
  const params = new URLSearchParams();

  if (rut) params.append('rut', rut);
  else if (edad) params.append('edad', edad);
  else if (edadMin && edadMax) {
    params.append('edadMin', edadMin);
    params.append('edadMax', edadMax);
  } else if (nombre) {
    params.append('nombre', nombre);
  }

  if (params.toString()) {
    url += '?' + params.toString();
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    mostrarResultado(data);
  } catch (error) {
    mostrarResultado({ error: 'Error al consultar clientes' });
  }
});

// CREAR
document.getElementById('form-crear').addEventListener('submit', async (e) => {
  e.preventDefault();

  const rut = document.getElementById('rutCrear').value.trim();
  const nombre = document.getElementById('nombreCrear').value.trim();
  const edad = document.getElementById('edadCrear').value.trim();

  try {
    const response = await fetch('http://127.0.0.1:3000/clientes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ rut, nombre, edad })
    });

    const data = await response.json();
    mostrarResultado(data);
  } catch (error) {
    mostrarResultado({ error: 'Error al crear cliente' });
  }
});

// MODIFICAR
document.getElementById('form-modificar').addEventListener('submit', async (e) => {
  e.preventDefault();

  const rut = document.getElementById('rutModificar').value.trim();
  const nombre = document.getElementById('nombreModificar').value.trim();

  try {
    const response = await fetch(`http://127.0.0.1:3000/clientes/${rut}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nombre })
    });

    const data = await response.json();
    mostrarResultado(data);
  } catch (error) {
    mostrarResultado({ error: 'Error al modificar cliente' });
  }
});

// ELIMINAR POR RUT
document.getElementById('form-eliminar-rut').addEventListener('submit', async (e) => {
  e.preventDefault();

  const rut = document.getElementById('rutEliminar').value.trim();

  try {
    const response = await fetch(`http://127.0.0.1:3000/clientes/${rut}`, {
      method: 'DELETE'
    });

    const data = await response.json();
    mostrarResultado(data);
  } catch (error) {
    mostrarResultado({ error: 'Error al eliminar cliente por RUT' });
  }
});

// ELIMINAR POR EDAD
document.getElementById('form-eliminar-edad').addEventListener('submit', async (e) => {
  e.preventDefault();

  const edad = document.getElementById('edadEliminar').value.trim();

  try {
    const response = await fetch(`http://127.0.0.1:3000/clientes?edad=${edad}`, {
      method: 'DELETE'
    });

    const data = await response.json();
    mostrarResultado(data);
  } catch (error) {
    mostrarResultado({ error: 'Error al eliminar clientes por edad' });
  }
});

// ELIMINAR POR RANGO
document.getElementById('form-eliminar-rango').addEventListener('submit', async (e) => {
  e.preventDefault();

  const edadMin = document.getElementById('edadMinEliminar').value.trim();
  const edadMax = document.getElementById('edadMaxEliminar').value.trim();

  try {
    const response = await fetch(`http://127.0.0.1:3000/clientes?edadMin=${edadMin}&edadMax=${edadMax}`, {
      method: 'DELETE'
    });

    const data = await response.json();
    mostrarResultado(data);
  } catch (error) {
    mostrarResultado({ error: 'Error al eliminar clientes por rango' });
  }
});
