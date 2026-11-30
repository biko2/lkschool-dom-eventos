// 🧙 Grimorio · Ejercicio 1.3 · Campos de texto
//
// ENUNCIADO
//   En la entrada del gremio cada aventurero escribe su nombre y su clave. Escribe estas funciones:
//    · leerNombre: devuelve lo que haya escrito ahora mismo en #nombre
//    · cambiarNombre: recibe un texto y lo deja escrito en #nombre
//    · limpiarNombre: deja #nombre vacío
//    · ocultarClave: convierte #clave en un campo de contraseña
//
// Referencia, por si te atascas:
//   https://javascript.info/form-elements

beforeEach(() => {
  document.body.innerHTML = `
    <input id="nombre" value="Frodo" />
    <input id="clave" type="text" value="secreto" />
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let leerNombre
let cambiarNombre
let limpiarNombre
let ocultarClave
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Campos de texto', () => {
  it('leerNombre devuelve lo que haya escrito, incluso si el usuario lo cambia', () => {
    expect(leerNombre()).toBe('Frodo')
    document.getElementById('nombre').value = 'Sam'
    expect(leerNombre()).toBe('Sam')
  })

  it('cambiarNombre escribe el texto en el campo', () => {
    cambiarNombre('Bilbo')
    expect(document.getElementById('nombre').value).toBe('Bilbo')
  })

  it('limpiarNombre deja el campo vacío', () => {
    limpiarNombre()
    expect(document.getElementById('nombre').value).toBe('')
  })

  it('ocultarClave convierte el campo en uno de contraseña, sin perder lo escrito', () => {
    ocultarClave()
    const clave = document.getElementById('clave')
    expect(clave.type).toBe('password')
    expect(clave.value).toBe('secreto')
  })
})
