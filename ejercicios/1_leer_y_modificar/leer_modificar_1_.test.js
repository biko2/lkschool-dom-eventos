// 🧙 Grimorio · Ejercicio 1.1 · Clases CSS
//
// ENUNCIADO
//   En combate, el héroe puede acabar herido o protegerse con un escudo. Escribe estas funciones:
//    · herir: recibe al héroe y lo marca como herido (clase "herido"), sin quitarle las clases que ya tenga
//    · estaHerido: recibe al héroe y devuelve true o false según esté herido o no
//    · ponerEscudo: recibe al héroe y un booleano; con true el héroe tiene la clase "escudo", y con false no la tiene
//
// Referencia, por si te atascas:
//   https://javascript.info/styles-and-classes

beforeEach(() => {
  document.body.innerHTML = `<div id="heroe" class="heroe"></div>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let herir
let estaHerido
let ponerEscudo
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Clases CSS', () => {
  it('herir añade la clase sin quitar las demás', () => {
    const heroe = document.getElementById('heroe')
    herir(heroe)
    expect(heroe.className).toBe('heroe herido')
  })

  it('estaHerido responde con un booleano', () => {
    const heroe = document.getElementById('heroe')
    expect(estaHerido(heroe)).toBe(false)
    heroe.classList.add('herido')
    expect(estaHerido(heroe)).toBe(true)
  })

  it('ponerEscudo pone o quita la clase según el booleano', () => {
    const heroe = document.getElementById('heroe')
    ponerEscudo(heroe, true)
    expect(heroe.classList.contains('escudo')).toBe(true)
    ponerEscudo(heroe, true)
    expect(heroe.classList.contains('escudo')).toBe(true)
    ponerEscudo(heroe, false)
    expect(heroe.classList.contains('escudo')).toBe(false)
  })
})
