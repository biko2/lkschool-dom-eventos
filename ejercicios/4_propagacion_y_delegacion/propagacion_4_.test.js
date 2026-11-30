// 🏯 Reino · Ejercicio 4.4 · Un manejador para muchos elementos
//
// ENUNCIADO
//   Tu mochila está llena y quieres poder tirar cosas.
//   Escribe la función `iniciarMochila`.
//   Con UN SOLO manejador en #mochila: pulsar el botón "Tirar" de un objeto elimina ese objeto.
//   Debe funcionar también con objetos añadidos después de iniciar,
//   y pulsar en cualquier otra parte de la mochila no debe eliminar nada.
//
// Referencia, por si te atascas:
//   https://javascript.info/event-delegation

beforeEach(() => {
  document.body.innerHTML = `
    <ul id="mochila">
      <li>Espada <button class="tirar">Tirar</button></li>
      <li>Poción <button class="tirar">Tirar</button></li>
      <li>Mapa <button class="tirar">Tirar</button></li>
    </ul>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarMochila
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const objetos = () => [...document.querySelectorAll('#mochila li')].map((li) => li.firstChild.textContent.trim())

describe('Un manejador para muchos elementos', () => {
  it('tirar un objeto lo elimina de la mochila', () => {
    iniciarMochila()
    document.querySelectorAll('.tirar')[1].click()
    expect(objetos()).toEqual(['Espada', 'Mapa'])
  })

  it('hacer clic en el texto del objeto no elimina nada', () => {
    iniciarMochila()
    document.querySelector('#mochila li').click()
    document.getElementById('mochila').click()
    expect(objetos()).toEqual(['Espada', 'Poción', 'Mapa'])
  })

  it('funciona con objetos añadidos DESPUÉS de iniciar', () => {
    iniciarMochila()
    const nuevo = document.createElement('li')
    nuevo.innerHTML = 'Escudo <button class="tirar">Tirar</button>'
    document.getElementById('mochila').append(nuevo)
    nuevo.querySelector('.tirar').click()
    expect(objetos()).toEqual(['Espada', 'Poción', 'Mapa'])
  })
})
