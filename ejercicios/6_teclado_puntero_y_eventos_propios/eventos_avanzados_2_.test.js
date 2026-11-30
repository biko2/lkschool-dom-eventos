// 🎮 Taller · Ejercicio 6.2 · El ratón sobre la carta
//
// ENUNCIADO
//   Tu juego tiene cartas que reaccionan al ratón.
//   Escribe la función `iniciarCarta`.
//   En #carta:
//    · cuando el ratón entra, la carta se ilumina (clase "iluminada"); cuando sale, deja de estarlo
//    · un doble clic hace girar la carta (clase "girada"), y otro doble clic la devuelve a su sitio
//    · un clic normal no la hace girar
//
// Referencia, por si te atascas:
//   https://javascript.info/mouse-events-basics

beforeEach(() => {
  document.body.innerHTML = `<div id="carta">Dragón</div>`
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarCarta
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const lanzar = (tipo) => document.getElementById('carta').dispatchEvent(new MouseEvent(tipo))

describe('El ratón sobre la carta', () => {
  it('al entrar el ratón la carta se ilumina, y al salir se apaga', () => {
    iniciarCarta()
    const carta = document.getElementById('carta')
    lanzar('mouseenter')
    expect(carta.classList.contains('iluminada')).toBe(true)
    lanzar('mouseleave')
    expect(carta.classList.contains('iluminada')).toBe(false)
  })

  it('el doble clic gira la carta y otro doble clic la devuelve', () => {
    iniciarCarta()
    const carta = document.getElementById('carta')
    lanzar('dblclick')
    expect(carta.classList.contains('girada')).toBe(true)
    lanzar('dblclick')
    expect(carta.classList.contains('girada')).toBe(false)
  })

  it('un clic normal no hace girar la carta', () => {
    iniciarCarta()
    document.getElementById('carta').click()
    expect(document.getElementById('carta').classList.contains('girada')).toBe(false)
  })
})
