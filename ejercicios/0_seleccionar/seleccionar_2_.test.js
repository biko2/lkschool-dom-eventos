// 🏰 Gremio de Aventureros · Ejercicio 0.2 · Filtrar elementos
//
// ENUNCIADO
//   Ha llegado una misión y solo pueden ir los aventureros que no están heridos. Escribe estas funciones:
//    · aventurerosDisponibles: devuelve un array con los aventureros (los elementos) que NO están heridos (clase "herido")
//    · buscarPorNombre: recibe un nombre y devuelve el aventurero (el elemento) con ese nombre, o undefined si no está
//
// Referencia, por si te atascas:
//   https://javascript.info/searching-elements-dom

beforeEach(() => {
  document.body.innerHTML = `
    <ul>
      <li>Aragorn</li>
      <li class="herido">Boromir</li>
      <li>Gandalf</li>
      <li class="herido">Pippin</li>
    </ul>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let aventurerosDisponibles
let buscarPorNombre
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Filtrar elementos', () => {
  it('aventurerosDisponibles devuelve un array de elementos', () => {
    const disponibles = aventurerosDisponibles()
    expect(Array.isArray(disponibles)).toBe(true)
    expect(disponibles[0].tagName).toBe('LI')
  })

  it('aventurerosDisponibles deja fuera a los heridos', () => {
    expect(aventurerosDisponibles().map((li) => li.textContent)).toEqual(['Aragorn', 'Gandalf'])
  })

  it('buscarPorNombre encuentra al aventurero', () => {
    const gandalf = buscarPorNombre('Gandalf')
    expect(gandalf.tagName).toBe('LI')
    expect(gandalf.textContent).toBe('Gandalf')
  })

  it('buscarPorNombre devuelve undefined si no existe', () => {
    expect(buscarPorNombre('Sauron')).toBeUndefined()
  })
})
