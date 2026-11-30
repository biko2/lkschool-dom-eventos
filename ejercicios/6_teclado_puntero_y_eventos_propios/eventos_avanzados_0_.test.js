// 🎮 Taller · Ejercicio 6.0 · Atajos de teclado
//
// ENUNCIADO
//   En el taller estás haciendo un juego, y su editor necesita atajos de teclado.
//   Escribe la función `iniciarAtajos`.
//   En #editor, al pulsar una tecla:
//    · Ctrl+S (o Cmd+S en Mac) → #estado muestra "Guardado" y el navegador no debe guardar la página
//    · Escape → #estado muestra "Cancelado"
//    · cualquier otra tecla → no pasa nada
//
// Referencia, por si te atascas:
//   https://javascript.info/keyboard-events

beforeEach(() => {
  document.body.innerHTML = `
    <div id="editor" tabindex="0">Editor</div>
    <p id="estado"></p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarAtajos
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const pulsar = (init) => {
  const evento = new KeyboardEvent('keydown', { cancelable: true, ...init })
  document.getElementById('editor').dispatchEvent(evento)
  return evento
}

describe('Atajos de teclado', () => {
  it('Ctrl+S muestra "Guardado" y el navegador no guarda la página', () => {
    iniciarAtajos()
    const evento = pulsar({ key: 's', ctrlKey: true })
    expect(document.getElementById('estado').textContent).toBe('Guardado')
    expect(evento.defaultPrevented).toBe(true)
  })

  it('Cmd+S también guarda', () => {
    iniciarAtajos()
    pulsar({ key: 's', metaKey: true })
    expect(document.getElementById('estado').textContent).toBe('Guardado')
  })

  it('la "s" sola no hace nada', () => {
    iniciarAtajos()
    const evento = pulsar({ key: 's' })
    expect(document.getElementById('estado').textContent).toBe('')
    expect(evento.defaultPrevented).toBe(false)
  })

  it('Escape cancela', () => {
    iniciarAtajos()
    pulsar({ key: 'Escape' })
    expect(document.getElementById('estado').textContent).toBe('Cancelado')
  })
})
