// 🏯 Reino · Ejercicio 4.2 · Lo que hace el navegador por su cuenta
//
// ENUNCIADO
//   El portal a la mazmorra está cerrado y el pacto todavía no se puede firmar. Escribe estas funciones:
//    · cerrarPortal: al hacer clic en #portal, el navegador no debe seguir el enlace
//    · bloquearPacto: al enviar #pacto, el navegador no debe enviar el formulario
//
// Referencia, por si te atascas:
//   https://javascript.info/default-browser-action

beforeEach(() => {
  document.body.innerHTML = `
    <a id="portal" href="#mazmorra">Mazmorra</a>
    <form id="pacto"><button type="submit">Firmar</button></form>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let cerrarPortal
let bloquearPacto
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

// Lanzamos el evento y comprobamos si alguien ha cancelado su comportamiento por defecto.
const lanzar = (elemento, evento) => {
  elemento.dispatchEvent(evento)
  return evento.defaultPrevented
}

describe('Comportamiento por defecto', () => {
  it('sin código, el navegador sigue el enlace', () => {
    const clic = new MouseEvent('click', { cancelable: true })
    expect(lanzar(document.getElementById('portal'), clic)).toBe(false)
  })

  it('cerrarPortal evita que el navegador siga el enlace', () => {
    cerrarPortal()
    const clic = new MouseEvent('click', { cancelable: true })
    expect(lanzar(document.getElementById('portal'), clic)).toBe(true)
  })

  it('bloquearPacto evita que el navegador envíe el formulario', () => {
    bloquearPacto()
    const envio = new Event('submit', { cancelable: true })
    expect(lanzar(document.getElementById('pacto'), envio)).toBe(true)
  })
})
