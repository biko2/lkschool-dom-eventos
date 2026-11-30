// 🧙 Grimorio · Ejercicio 1.2 · Estilos
//
// ENUNCIADO
//   Estás preparando una poción. Escribe estas funciones:
//    · echarIngrediente: recibe un color y pone la poción (#pocion) de ese color de fondo
//    · llenar: la poción deja de estar vacía; sus clases pasan a ser "pocion llena"
//
// Referencia, por si te atascas:
//   https://javascript.info/styles-and-classes

beforeEach(() => {
  document.body.innerHTML = `<div id="pocion" class="pocion vacia">Poción</div>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let echarIngrediente
let llenar
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Estilos', () => {
  it('echarIngrediente cambia el color de la poción', () => {
    const pocion = document.getElementById('pocion')
    echarIngrediente('green')
    expect(pocion.style.backgroundColor).toBe('green')
    echarIngrediente('purple')
    expect(pocion.style.backgroundColor).toBe('purple')
  })

  it('llenar deja la poción llena y ya no vacía', () => {
    llenar()
    expect(document.getElementById('pocion').className).toBe('pocion llena')
  })
})
