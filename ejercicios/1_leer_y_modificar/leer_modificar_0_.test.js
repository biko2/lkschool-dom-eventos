// 🧙 Grimorio · Ejercicio 1.0 · Leer y cambiar el texto
//
// ENUNCIADO
//   Te encargas del cartel de anuncios del gremio. Escribe estas funciones:
//    · leerCartel: devuelve el texto que hay ahora mismo en #cartel
//    · mostrarMensaje: recibe un anuncio y lo muestra en #cartel tal cual llega, sea cual sea su contenido
//    · borrarCartel: deja #cartel sin texto
//
// Referencia, por si te atascas:
//   https://javascript.info/basic-dom-node-properties

beforeEach(() => {
  document.body.innerHTML = `<div id="cartel">Se busca héroe</div>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let leerCartel
let mostrarMensaje
let borrarCartel
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Leer y cambiar el texto', () => {
  it('leerCartel devuelve el texto del cartel', () => {
    expect(leerCartel()).toBe('Se busca héroe')
  })

  it('mostrarMensaje cambia el texto del cartel', () => {
    mostrarMensaje('Se vende espada')
    expect(document.getElementById('cartel').textContent).toBe('Se vende espada')
  })

  it('mostrarMensaje muestra el HTML como texto, sin interpretarlo', () => {
    const ataque = '<img src="x" onerror="window.hackeado = true">'
    mostrarMensaje(ataque)
    expect(document.querySelector('#cartel img')).toBeNull()
    expect(document.getElementById('cartel').textContent).toBe(ataque)
  })

  it('borrarCartel deja el cartel vacío', () => {
    borrarCartel()
    expect(document.getElementById('cartel').textContent).toBe('')
  })
})
