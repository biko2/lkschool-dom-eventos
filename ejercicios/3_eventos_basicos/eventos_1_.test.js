// ⚔️ Arena · Ejercicio 3.1 · La información de un evento
//
// ENUNCIADO
//   Antes de salir a la arena, marcas tu ruta en el mapa y practicas hechizos con el teclado. Escribe estas funciones:
//    · iniciarMapa: cada clic en #mapa escribe en #x y en #y la posición horizontal y vertical del ratón
//    · iniciarHechizo: cada tecla pulsada (keydown) en #hechizo escribe en #tecla el nombre de esa tecla
//
// Referencia, por si te atascas:
//   https://javascript.info/event-details

beforeEach(() => {
  document.body.innerHTML = `
    <div id="mapa">Mapa</div>
    <p id="x"></p>
    <p id="y"></p>
    <input id="hechizo" />
    <p id="tecla"></p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarMapa
let iniciarHechizo
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('La información de un evento', () => {
  it('iniciarMapa escribe las coordenadas del clic', () => {
    iniciarMapa()
    document.getElementById('mapa').dispatchEvent(new MouseEvent('click', { clientX: 120, clientY: 45 }))
    expect(document.getElementById('x').textContent).toBe('120')
    expect(document.getElementById('y').textContent).toBe('45')
  })

  it('iniciarMapa se actualiza en cada clic', () => {
    iniciarMapa()
    const mapa = document.getElementById('mapa')
    mapa.dispatchEvent(new MouseEvent('click', { clientX: 1, clientY: 2 }))
    mapa.dispatchEvent(new MouseEvent('click', { clientX: 30, clientY: 40 }))
    expect(document.getElementById('x').textContent).toBe('30')
    expect(document.getElementById('y').textContent).toBe('40')
  })

  it('iniciarHechizo escribe la tecla pulsada', () => {
    iniciarHechizo()
    document.getElementById('hechizo').dispatchEvent(new KeyboardEvent('keydown', { key: 'F' }))
    expect(document.getElementById('tecla').textContent).toBe('F')
    document.getElementById('hechizo').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    expect(document.getElementById('tecla').textContent).toBe('Enter')
  })
})
