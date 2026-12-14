'use strict';
const id = name => document.getElementById(name);
const lista = id('lista');
const enlaceAviso = id('abrir');
const dialogo = id('aviso');
const formulario = id('formulario');

function elemento(tag, texto) {
  const el = document.createElement(tag);
  el.textContent = texto;
  return el;
}

function registro(fila) {
  const articulo = document.createElement('article');
  articulo.className = 'registro';
  const titulo = elemento('h3', 'Página ' + fila.pagina);
  titulo.append(elemento('small', fila.referencia));
  const cambios = document.createElement('dl');
  for (const [campo, texto] of [['Donde dice', fila.dice], ['Debe decir', fila.debeDecir]]) {
    const grupo = document.createElement('div');
    grupo.append(elemento('dt', campo), elemento('dd', texto));
    cambios.append(grupo);
  }
  articulo.append(titulo, cambios);
  return articulo;
}

async function cargar() {
  id('cargando').hidden = false;
  try {
    const res = await fetch('./erratas.json', {cache: 'no-cache'});
    if (!res.ok) throw Error();
    const filas = await res.json();
    const campos = ['pagina','referencia','dice','debeDecir'];
    if (!Array.isArray(filas) || !filas.every(f => campos.every(k =>
      typeof f[k] === 'string' && f[k].trim()))) throw Error();
    if (filas.length) lista.replaceChildren(...filas.map(registro));
    else lista.replaceChildren(id('vacio').content.cloneNode(true));
    id('total').textContent = String(filas.length);
    id('total').hidden = false;
  } catch {
    lista.replaceChildren(elemento('p', 'No se pudo consultar el registro. '));
    const retry = elemento('button', 'Volver a intentar');
    retry.type = 'button';
    retry.className = 'copiar';
    retry.addEventListener('click', () => location.reload());
    lista.firstChild.append(retry);
  }
}

function mensaje(texto) {
  id('mensaje').textContent = texto;
  id('mensaje').hidden = !texto;
}

function aviso() {
  const pagina = id('pagina').value.trim();
  const referencia = id('referencia').value.trim();
  const problema = id('problema').value.trim();
  const propuesta = id('propuesta').value.trim();
  const titulo = 'Pág. ' + pagina + ' · ' + referencia;
  const partes = [
    '**Primera edición (2026) · Página ' + pagina + '**',
    '**Referencia**\n' + referencia,
    '**Posible errata**\n' + problema
  ];
  if (propuesta) partes.push('**Corrección propuesta**\n' + propuesta);
  return {title: titulo, body: partes.join('\n\n')};
}

function comprobar() {
  for (const item of formulario.querySelectorAll('[required]')) {
    item.setCustomValidity(item.value.trim() ? '' : 'Completa este campo.');
  }
  return formulario.reportValidity();
}

if (typeof dialogo.showModal === 'function') {
  enlaceAviso.addEventListener('click', ev => {
    ev.preventDefault();
    mensaje('');
    dialogo.showModal();
    dialogo.scrollTop = 0;
  });
}

id('cerrar').addEventListener('click', () => dialogo.close());
formulario.addEventListener('input', ev => {
  ev.target.setCustomValidity('');
  mensaje('');
});
id('copiar').addEventListener('click', async () => {
  if (!comprobar()) return;
  const datos = aviso();
  try {
    await navigator.clipboard.writeText(datos.title + '\n\n' + datos.body);
    mensaje('Aviso copiado. Puedes pegarlo en GitHub si se pierde el borrador al iniciar sesión.');
  } catch {
    mensaje('Selecciona el texto del formulario para copiarlo o continúa en GitHub.');
  }
});

// Solo enviamos el título y el cuerpo de la incidencia al abrir el borrador.
formulario.addEventListener('submit', ev => {
  if (!comprobar()) {
    ev.preventDefault();
    return;
  }
  const datos = aviso();
  if (new URLSearchParams(datos).toString().length > 5200) {
    ev.preventDefault();
    mensaje('El texto es demasiado largo para el enlace. Acórtalo y añade los detalles en GitHub.');
    return;
  }
  for (const [clave, valor] of Object.entries(datos)) {
    let campo = formulario.elements.namedItem(clave);
    if (!campo) {
      campo = document.createElement('input');
      campo.type = 'hidden';
      campo.name = clave;
      formulario.append(campo);
    }
    campo.value = valor;
  }
  mensaje('Si al iniciar sesión no aparece el texto, vuelve aquí y pulsa «Copiar aviso».');
});
cargar();
