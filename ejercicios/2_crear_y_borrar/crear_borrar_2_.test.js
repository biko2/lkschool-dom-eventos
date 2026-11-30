// 🍺 La Taberna · Ejercicio 2.2 · Crear campos de formulario
//
// ENUNCIADO
//   Un cliente de la taberna quiere pedir algo más, así que hay que añadir un campo a su pedido.
//   Escribe la función `crearCampo`: recibe un tipo (por ejemplo "text" o "number") y un valor inicial,
//   crea un <input> de ese tipo con ese valor, lo añade al final de #pedido y lo devuelve.
//
// Referencia, por si te atascas:
//   https://javascript.info/modifying-document

beforeEach(() => {
  document.body.innerHTML = `<form id="pedido"></form>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let crearCampo
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Crear campos de formulario', () => {
  it('crearCampo devuelve un <input> del tipo indicado', () => {
    const campo = crearCampo('number', '2')
    expect(campo.tagName).toBe('INPUT')
    expect(campo.type).toBe('number')
  })

  it('crearCampo le pone el valor inicial', () => {
    expect(crearCampo('text', 'Cerveza').value).toBe('Cerveza')
  })

  it('crearCampo añade el campo al final del formulario', () => {
    crearCampo('text', 'Cerveza')
    crearCampo('number', '2')
    const campos = document.querySelectorAll('#pedido input')
    expect(campos).toHaveLength(2)
    expect(campos[1].value).toBe('2')
  })
})
