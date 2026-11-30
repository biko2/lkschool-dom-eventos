// ⚔️ Arena · Ejercicio 3.0 · Tu primer evento
//
// ENUNCIADO
//   Entrenas en la arena golpeando un muñeco y quieres contar los golpes.
//   Escribe la función `iniciarContador`: prepara #golpear para que cada clic sume 1 al número que muestra #golpes.
//   Ojo: esta función solo deja todo preparado; por sí sola no debe sumar nada.
//
// Referencia, por si te atascas:
//   https://javascript.info/introduction-browser-events

beforeEach(() => {
  document.body.innerHTML = `
    <button id="golpear">Golpear</button>
    <p id="golpes">0</p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarContador
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Primer evento', () => {
  it('antes de iniciar, hacer clic no hace nada', () => {
    document.getElementById('golpear').click()
    expect(document.getElementById('golpes').textContent).toBe('0')
  })

  it('cada clic suma un golpe', () => {
    iniciarContador()
    const boton = document.getElementById('golpear')
    boton.click()
    boton.click()
    boton.click()
    expect(document.getElementById('golpes').textContent).toBe('3')
  })

  it('iniciarContador no suma nada por sí solo', () => {
    iniciarContador()
    expect(document.getElementById('golpes').textContent).toBe('0')
  })
})
