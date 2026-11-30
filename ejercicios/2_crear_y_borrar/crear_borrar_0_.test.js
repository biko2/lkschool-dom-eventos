// 🍺 La Taberna · Ejercicio 2.0 · Crear elementos
//
// ENUNCIADO
//   La taberna apunta en una lista quién ha venido esta noche.
//   Escribe la función `pintarLista`: recibe un array de nombres y deja en #lista un <li> por cada nombre.
//   Si la lista ya tenía contenido, se borra antes (no se acumula).
//   Cada nombre se muestra como texto, exactamente como llegue.
//
// Referencia, por si te atascas:
//   https://javascript.info/modifying-document

beforeEach(() => {
  document.body.innerHTML = `<ul id="lista"><li>Bilbo</li></ul>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let pintarLista
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Crear elementos', () => {
  it('pintarLista crea un <li> por nombre', () => {
    pintarLista(['Aragorn', 'Gandalf', 'Frodo'])
    const textos = [...document.querySelectorAll('#lista li')].map((li) => li.textContent)
    expect(textos).toEqual(['Aragorn', 'Gandalf', 'Frodo'])
  })

  it('pintarLista sustituye el contenido anterior en cada llamada', () => {
    pintarLista(['Aragorn', 'Gandalf'])
    pintarLista(['Frodo'])
    expect(document.querySelectorAll('#lista li')).toHaveLength(1)
  })

  it('pintarLista no interpreta HTML en los nombres', () => {
    pintarLista(['<b>Orco</b>'])
    expect(document.querySelector('#lista b')).toBeNull()
    expect(document.querySelector('#lista li').textContent).toBe('<b>Orco</b>')
  })

  it('pintarLista con un array vacío deja la lista vacía', () => {
    pintarLista([])
    expect(document.getElementById('lista').children).toHaveLength(0)
  })
})
