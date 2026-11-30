// 🏰 Gremio de Aventureros · Ejercicio 0.1 · Varios elementos a la vez
//
// ENUNCIADO
//   El jefe del gremio quiere saber quién está apuntado. Escribe estas funciones:
//    · nombresDeAventureros: devuelve un array con el nombre de cada aventurero de la lista
//    · nombresDeVeteranos: devuelve un array con el nombre de los veteranos (clase "veterano")
//    · contarAventureros: devuelve cuántos aventureros hay en la lista
//
// Referencia, por si te atascas:
//   https://javascript.info/searching-elements-dom

beforeEach(() => {
  document.body.innerHTML = `
    <ul>
      <li>Aragorn</li>
      <li class="veterano">Gandalf</li>
      <li>Frodo</li>
      <li class="veterano">Gimli</li>
    </ul>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let nombresDeAventureros
let nombresDeVeteranos
let contarAventureros
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Varios elementos', () => {
  it('nombresDeAventureros devuelve un array con los cuatro nombres', () => {
    const nombres = nombresDeAventureros()
    expect(Array.isArray(nombres)).toBe(true)
    expect(nombres).toEqual(['Aragorn', 'Gandalf', 'Frodo', 'Gimli'])
  })

  it('nombresDeVeteranos devuelve solo a los veteranos', () => {
    expect(nombresDeVeteranos()).toEqual(['Gandalf', 'Gimli'])
  })

  it('contarAventureros devuelve cuántos hay', () => {
    expect(contarAventureros()).toBe(4)
  })
})
