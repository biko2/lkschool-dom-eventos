// 🍺 La Taberna · Ejercicio 2.3 · Crear según una condición
//
// ENUNCIADO
//   El herrero revisa tu inventario y marca lo que está roto. Escribe estas funciones:
//    · pintarInventario: recibe un array de { nombre, roto } y añade a #inventario un <li> por objeto,
//      con el nombre como texto. Los objetos rotos llevan además la clase "roto".
//    · resaltarRotos: pone el color de fondo "red" a todos los objetos rotos de #inventario
//
// Referencia, por si te atascas:
//   https://javascript.info/modifying-document

beforeEach(() => {
  document.body.innerHTML = `<ul id="inventario"></ul>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let pintarInventario
let resaltarRotos
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const objetos = [
  { nombre: 'Espada', roto: false },
  { nombre: 'Escudo', roto: true },
  { nombre: 'Casco', roto: true },
]

describe('Crear según una condición', () => {
  it('pintarInventario crea un <li> por objeto', () => {
    pintarInventario(objetos)
    const textos = [...document.querySelectorAll('#inventario li')].map((li) => li.textContent)
    expect(textos).toEqual(['Espada', 'Escudo', 'Casco'])
  })

  it('solo los objetos rotos llevan la clase "roto"', () => {
    pintarInventario(objetos)
    const items = document.querySelectorAll('#inventario li')
    expect(items[0].classList.contains('roto')).toBe(false)
    expect(items[1].classList.contains('roto')).toBe(true)
    expect(items[2].classList.contains('roto')).toBe(true)
  })

  it('resaltarRotos pinta de rojo solo los rotos', () => {
    pintarInventario(objetos)
    resaltarRotos()
    const items = document.querySelectorAll('#inventario li')
    expect(items[0].style.backgroundColor).toBe('')
    expect(items[1].style.backgroundColor).toBe('red')
    expect(items[2].style.backgroundColor).toBe('red')
  })
})
