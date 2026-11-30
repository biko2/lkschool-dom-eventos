// 🏯 Reino · Ejercicio 4.3 · Dónde ocurre y dónde se escucha
//
// ENUNCIADO
//   El guardia del castillo apunta qué botón se ha pulsado y dónde estaba él escuchando.
//   Escribe la función `registrarObjetivos`: recibe un array `registro`. Con UN SOLO manejador de clic en #castillo, añade a `registro`
//   un objeto { pulsado, escucha }: el id del elemento donde se hizo clic y el id del elemento donde está el manejador.
//   Ejemplo: un clic en la torre añade { pulsado: 'torre', escucha: 'castillo' }.
//
// Referencia, por si te atascas:
//   https://developer.mozilla.org/en-US/docs/Web/API/Event/Comparison_of_Event_Targets

beforeEach(() => {
  document.body.innerHTML = `
    <div id="castillo">
      <button id="torre">Torre</button>
      <button id="puente">Puente</button>
    </div>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let registrarObjetivos
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Dónde ocurre y dónde se escucha', () => {
  it('distingue qué botón se pulsó', () => {
    const registro = []
    registrarObjetivos(registro)
    document.getElementById('torre').click()
    document.getElementById('puente').click()
    expect(registro).toEqual([
      { pulsado: 'torre', escucha: 'castillo' },
      { pulsado: 'puente', escucha: 'castillo' },
    ])
  })

  it('si el clic es en el propio castillo, los dos ids coinciden', () => {
    const registro = []
    registrarObjetivos(registro)
    document.getElementById('castillo').click()
    expect(registro).toEqual([{ pulsado: 'castillo', escucha: 'castillo' }])
  })
})
