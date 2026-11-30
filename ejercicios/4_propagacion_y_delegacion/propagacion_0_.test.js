// 🏯 Reino · Ejercicio 4.0 · Propagación y captura
//
// ENUNCIADO
//   En el castillo, un vigía lo ve todo. Escribe la función `vigilarCastillo`: recibe un array `registro`
//   donde se apunta lo que pasa. Cuando alguien pulsa un botón dentro de #castillo:
//    · el vigía ve todo lo que pasa dentro del castillo ANTES que nadie: apunta 'vigía'
//    · si es la campana (#campana), suena: apunta 'campana'
//    · por último, todo el castillo se entera: apunta 'castillo'
//   Por ejemplo, al pulsar la campana el registro queda ['vigía', 'campana', 'castillo'].
//
// Referencia, por si te atascas:
//   https://javascript.info/bubbling-and-capturing

beforeEach(() => {
  document.body.innerHTML = `
    <div id="castillo">
      <button id="campana">Campana</button>
      <button id="puerta">Puerta</button>
    </div>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let vigilarCastillo
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Propagación y captura', () => {
  it('al tocar la campana: primero el vigía, luego la campana y al final el castillo', () => {
    const registro = []
    vigilarCastillo(registro)
    document.getElementById('campana').click()
    expect(registro).toEqual(['vigía', 'campana', 'castillo'])
  })

  it('al llamar a la puerta: el vigía y el castillo, sin campana', () => {
    const registro = []
    vigilarCastillo(registro)
    document.getElementById('puerta').click()
    expect(registro).toEqual(['vigía', 'castillo'])
  })
})
