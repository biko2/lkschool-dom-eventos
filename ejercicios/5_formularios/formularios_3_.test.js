// 📜 Gremio · Ejercicio 5.3 · Un formulario completo
//
// ENUNCIADO
//   El camarero del gremio apunta los pedidos de la taberna.
//   Escribe la función `iniciarPedidos`.
//   Al enviar #formulario:
//    · el navegador no debe enviar el formulario de verdad
//    · se añade a #pedidos un <li> con el producto escrito
//    · el campo de producto queda vacío para el siguiente pedido
//
// Referencia, por si te atascas:
//   https://javascript.info/forms-submit

beforeEach(() => {
  document.body.innerHTML = `
    <form id="formulario">
      <input name="producto" />
      <button type="submit">Pedir</button>
    </form>
    <ul id="pedidos"></ul>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarPedidos
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const pedir = (producto) => {
  const form = document.getElementById('formulario')
  form.elements.producto.value = producto
  const evento = new Event('submit', { cancelable: true })
  form.dispatchEvent(evento)
  return evento
}

const pedidos = () => [...document.querySelectorAll('#pedidos li')].map((li) => li.textContent)

describe('Un formulario completo', () => {
  it('el navegador no envía el formulario', () => {
    iniciarPedidos()
    expect(pedir('Cerveza').defaultPrevented).toBe(true)
  })

  it('cada envío añade un pedido a la lista', () => {
    iniciarPedidos()
    pedir('Cerveza')
    pedir('Estofado')
    expect(pedidos()).toEqual(['Cerveza', 'Estofado'])
  })

  it('tras pedir, el campo de producto se vacía', () => {
    iniciarPedidos()
    pedir('Cerveza')
    expect(document.getElementById('formulario').elements.producto.value).toBe('')
  })
})
