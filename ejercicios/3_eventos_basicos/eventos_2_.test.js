// ⚔️ Arena · Ejercicio 3.2 · Limitar y dejar de escuchar
//
// ENUNCIADO
//   En la mazmorra de la arena hay una trampa de un solo uso y una puerta vigilada.
//
//   `iniciarTrampa`: Al hacer clic en #trampa, añade a #registro un párrafo con el texto "Activada".
//   Solo debe ocurrir la PRIMERA vez que se hace clic.
//
//   `vigilarPuerta`: Al hacer clic en #puerta se le añade la clase "alerta".
//   Devuelve una función `detener` que, al llamarla, hace que la puerta deje de reaccionar.
//
// Referencia, por si te atascas:
//   https://javascript.info/introduction-browser-events

beforeEach(() => {
  document.body.innerHTML = `
    <button id="trampa">Trampa</button>
    <div id="registro"></div>
    <button id="puerta">Puerta</button>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarTrampa

let vigilarPuerta
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Limitar y dejar de escuchar', () => {
  it('la trampa se activa la primera vez', () => {
    iniciarTrampa()
    document.getElementById('trampa').click()
    expect(document.querySelector('#registro p').textContent).toBe('Activada')
  })

  it('la trampa NO se vuelve a activar', () => {
    iniciarTrampa()
    const trampa = document.getElementById('trampa')
    trampa.click()
    trampa.click()
    trampa.click()
    expect(document.querySelectorAll('#registro p')).toHaveLength(1)
  })

  it('vigilarPuerta marca la puerta con "alerta" al hacer clic', () => {
    vigilarPuerta()
    const puerta = document.getElementById('puerta')
    puerta.click()
    expect(puerta.classList.contains('alerta')).toBe(true)
  })

  it('tras llamar a detener, la puerta ya no reacciona', () => {
    const detener = vigilarPuerta()
    const puerta = document.getElementById('puerta')
    detener()
    puerta.click()
    expect(puerta.classList.contains('alerta')).toBe(false)
  })
})
