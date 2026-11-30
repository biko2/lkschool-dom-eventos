// 🎮 Taller · Ejercicio 6.1 · Mover al héroe
//
// ENUNCIADO
//   En tu juego, el héroe se mueve por un tablero con las flechas del teclado.
//   Escribe la función `iniciarMovimiento`.
//   El héroe empieza en la posición x = 0, y = 0. Al pulsar una flecha en #heroe, se mueve 1 casilla:
//   derecha suma 1 a x, izquierda resta 1 a x, abajo suma 1 a y, arriba resta 1 a y.
//   Tras cada movimiento, #x y #y muestran la posición. Cualquier otra tecla no hace nada.
//
// Referencia, por si te atascas:
//   https://javascript.info/keyboard-events

beforeEach(() => {
  document.body.innerHTML = `
    <div id="heroe" tabindex="0">Héroe</div>
    <p id="x">0</p>
    <p id="y">0</p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarMovimiento
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const pulsar = (key) => document.getElementById('heroe').dispatchEvent(new KeyboardEvent('keydown', { key }))
const posicion = () => [document.getElementById('x').textContent, document.getElementById('y').textContent]

describe('Mover al héroe', () => {
  it('cada flecha mueve una casilla', () => {
    iniciarMovimiento()
    pulsar('ArrowRight')
    expect(posicion()).toEqual(['1', '0'])
    pulsar('ArrowDown')
    expect(posicion()).toEqual(['1', '1'])
    pulsar('ArrowLeft')
    expect(posicion()).toEqual(['0', '1'])
    pulsar('ArrowUp')
    expect(posicion()).toEqual(['0', '0'])
  })

  it('se acumulan los movimientos y se permiten coordenadas negativas', () => {
    iniciarMovimiento()
    pulsar('ArrowLeft')
    pulsar('ArrowLeft')
    pulsar('ArrowUp')
    expect(posicion()).toEqual(['-2', '-1'])
  })

  it('otras teclas no mueven al héroe', () => {
    iniciarMovimiento()
    pulsar('a')
    pulsar('Enter')
    expect(posicion()).toEqual(['0', '0'])
  })
})
