// 🍺 La Taberna · Ejercicio 2.1 · Elementos dentro de elementos
//
// ENUNCIADO
//   En la pared de la taberna hay una tarjeta por cada héroe famoso.
//   Escribe la función `pintarTarjetas`: recibe un array de { nombre, poder } y añade a #tarjetas una tarjeta por héroe.
//   Cada tarjeta es un <li> con la clase "tarjeta" que contiene:
//    · un <span> con la clase "nombre" y el nombre del héroe
//    · un <span> con la clase "poder" y su poder
//   Las tarjetas que ya hubiese se conservan.
//
// Referencia, por si te atascas:
//   https://javascript.info/modifying-document

beforeEach(() => {
  document.body.innerHTML = `<ul id="tarjetas"></ul>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let pintarTarjetas
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Elementos dentro de elementos', () => {
  const personajes = [
    { nombre: 'Gandalf', poder: 'Fuego' },
    { nombre: 'Legolas', poder: 'Arco' },
  ]

  it('pintarTarjetas crea una tarjeta por personaje', () => {
    pintarTarjetas(personajes)
    expect(document.querySelectorAll('#tarjetas li.tarjeta')).toHaveLength(2)
  })

  it('cada tarjeta lleva su nombre y su poder', () => {
    pintarTarjetas(personajes)
    expect(document.querySelectorAll('#tarjetas .tarjeta span.nombre')[1].textContent).toBe('Legolas')
    expect(document.querySelectorAll('#tarjetas .tarjeta span.poder')[0].textContent).toBe('Fuego')
  })

  it('pintarTarjetas añade al final, sin borrar lo que ya hubiese', () => {
    pintarTarjetas(personajes)
    pintarTarjetas([{ nombre: 'Gimli', poder: 'Hacha' }])
    expect(document.querySelectorAll('#tarjetas .tarjeta')).toHaveLength(3)
    expect(document.querySelector('#tarjetas .tarjeta:last-child .nombre').textContent).toBe('Gimli')
  })
})
