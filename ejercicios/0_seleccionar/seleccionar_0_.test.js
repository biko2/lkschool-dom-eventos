// 🏰 Gremio de Aventureros · Ejercicio 0.0 · Seleccionar elementos
//
// ENUNCIADO
//   Es tu primer día en el gremio y tienes que aprender a encontrar cosas en su página. Escribe estas funciones:
//    · obtenerTitulo: devuelve el título (#titulo)
//    · obtenerPrimerVeterano: devuelve el primer aventurero que sea veterano (clase "veterano")
//    · buscarDragon: busca un elemento con la clase "dragon" y devuelve lo que encuentre (todavía no hay ninguno)
//
// Referencia, por si te atascas:
//   https://javascript.info/searching-elements-dom

beforeEach(() => {
  document.body.innerHTML = `
    <h1 id="titulo">Gremio</h1>
    <ul>
      <li>Aragorn</li>
      <li class="veterano">Gandalf</li>
      <li>Frodo</li>
    </ul>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let obtenerTitulo
let obtenerPrimerVeterano
let buscarDragon
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Seleccionar elementos', () => {
  it('obtenerTitulo devuelve el título del gremio', () => {
    expect(obtenerTitulo().tagName).toBe('H1')
    expect(obtenerTitulo().textContent).toBe('Gremio')
  })

  it('obtenerPrimerVeterano devuelve a Gandalf', () => {
    expect(obtenerPrimerVeterano().textContent).toBe('Gandalf')
  })

  it('buscarDragon devuelve null porque no hay dragones', () => {
    expect(buscarDragon()).toBeNull()
  })
})
