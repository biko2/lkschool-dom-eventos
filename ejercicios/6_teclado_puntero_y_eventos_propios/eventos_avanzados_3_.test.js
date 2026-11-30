// 🎮 Taller · Ejercicio 6.3 · Eventos inventados por ti
//
// ENUNCIADO
//   En la taberna de tu juego, los pedidos llegan a la barra y el camarero los atiende.
//
//   pedir(producto): lanza en #barra un evento propio llamado 'pedido:nuevo' que lleve el producto
//     en detail: { producto }.
//
//   iniciarCamarero(): atiende los 'pedido:nuevo' que lleguen a #barra. Por cada uno,
//     suma 1 a #pedidos y muestra el nombre del producto en #ultimo.
//
// Referencia, por si te atascas:
//   https://javascript.info/dispatch-events

beforeEach(() => {
  document.body.innerHTML = `
    <div id="barra">Barra</div>
    <p id="pedidos">0</p>
    <p id="ultimo"></p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let pedir

let iniciarCamarero
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Eventos propios', () => {
  it('pedir lanza un evento en la barra con el producto', () => {
    const recibidos = []
    document.getElementById('barra').addEventListener('pedido:nuevo', (event) => recibidos.push(event.detail))
    pedir('cerveza')
    expect(recibidos).toEqual([{ producto: 'cerveza' }])
  })

  it('el camarero cuenta los pedidos', () => {
    iniciarCamarero()
    pedir('cerveza')
    pedir('estofado')
    expect(document.getElementById('pedidos').textContent).toBe('2')
  })

  it('el camarero recuerda el último pedido', () => {
    iniciarCamarero()
    pedir('cerveza')
    pedir('estofado')
    expect(document.getElementById('ultimo').textContent).toBe('estofado')
  })

  it('el camarero ignora los pedidos hechos antes de empezar a escuchar', () => {
    pedir('cerveza')
    iniciarCamarero()
    expect(document.getElementById('pedidos').textContent).toBe('0')
  })
})
