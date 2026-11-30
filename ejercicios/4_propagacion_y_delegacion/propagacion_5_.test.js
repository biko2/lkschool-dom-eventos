// 🏯 Reino · Ejercicio 4.5 · Elementos dentro de elementos
//
// ENUNCIADO
//   Llevas la lista de misiones del reino y vas marcando las que terminas.
//   Escribe la función `iniciarMisiones`.
//   Con un único manejador en #misiones: un clic en cualquier parte de una misión (también en su texto
//   en negrita) alterna su estado de "hecha" (clase "hecha" en la misión).
//   Tras cada clic, #resumen muestra cuántas misiones hay hechas. Un clic fuera de las misiones no cambia nada.
//
// Referencia, por si te atascas:
//   https://javascript.info/event-delegation

beforeEach(() => {
  document.body.innerHTML = `
    <ul id="misiones">
      <li class="mision" id="ratas"><strong>Cazar</strong> ratas</li>
      <li class="mision" id="mapa"><strong>Dibujar</strong> mapa</li>
      <li class="mision" id="dragon"><strong>Matar</strong> dragón</li>
    </ul>
    <p id="resumen"></p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarMisiones
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Elementos dentro de elementos', () => {
  it('hacer clic en la misión la marca como hecha, y otro clic la desmarca', () => {
    iniciarMisiones()
    const mision = document.querySelector('#mapa')
    mision.click()
    expect(mision.classList.contains('hecha')).toBe(true)
    mision.click()
    expect(mision.classList.contains('hecha')).toBe(false)
  })

  it('hacer clic en el <strong> interior también cuenta', () => {
    iniciarMisiones()
    document.querySelector('#dragon strong').click()
    expect(document.querySelector('#dragon').classList.contains('hecha')).toBe(true)
  })

  it('el resumen se actualiza tras cada clic', () => {
    iniciarMisiones()
    document.querySelector('#ratas').click()
    document.querySelector('#mapa strong').click()
    expect(document.getElementById('resumen').textContent).toBe('2')
    document.querySelector('#ratas').click()
    expect(document.getElementById('resumen').textContent).toBe('1')
  })

  it('un clic fuera de una misión no cambia nada', () => {
    iniciarMisiones()
    document.getElementById('misiones').click()
    expect(document.querySelectorAll('.hecha')).toHaveLength(0)
    expect(document.getElementById('resumen').textContent).toBe('')
  })
})
