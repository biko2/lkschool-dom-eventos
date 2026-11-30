// 📜 Gremio · Ejercicio 5.1 · Enviar y validar
//
// ENUNCIADO
//   Para alistarse en el gremio hay que escribir bien el nombre y el email.
//   Escribe la función `iniciarAlistamiento`.
//   Al enviar #alistamiento:
//    · el navegador no debe enviar el formulario de verdad
//    · si el formulario NO es válido: #error muestra "Error" y #ficha queda vacía
//    · si es válido: #error queda vacío y #ficha muestra el nombre escrito
//
// Referencia, por si te atascas:
//   https://javascript.info/forms-submit
//   https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation

beforeEach(() => {
  document.body.innerHTML = `
    <form id="alistamiento" novalidate>
      <input name="nombre" required />
      <input name="email" type="email" required />
      <button type="submit">Alistarse</button>
    </form>
    <p id="error"></p>
    <p id="ficha"></p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarAlistamiento
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const enviar = (form) => {
  const evento = new Event('submit', { cancelable: true })
  form.dispatchEvent(evento)
  return evento
}

describe('Enviar y validar', () => {
  it('el navegador no envía el formulario', () => {
    iniciarAlistamiento()
    expect(enviar(document.getElementById('alistamiento')).defaultPrevented).toBe(true)
  })

  it('con campos vacíos muestra el error y no muestra la ficha', () => {
    iniciarAlistamiento()
    enviar(document.getElementById('alistamiento'))
    expect(document.getElementById('error').textContent).toBe('Error')
    expect(document.getElementById('ficha').textContent).toBe('')
  })

  it('con un email mal escrito también muestra el error', () => {
    iniciarAlistamiento()
    const form = document.getElementById('alistamiento')
    form.elements.nombre.value = 'Ana'
    form.elements.email.value = 'esto-no-es-un-email'
    enviar(form)
    expect(document.getElementById('error').textContent).toBe('Error')
  })

  it('con datos válidos limpia el error y muestra el nombre', () => {
    iniciarAlistamiento()
    const form = document.getElementById('alistamiento')
    enviar(form) // primero falla, para dejar un error visible
    form.elements.nombre.value = 'Ana'
    form.elements.email.value = 'ana@gremio.es'
    enviar(form)
    expect(document.getElementById('error').textContent).toBe('')
    expect(document.getElementById('ficha').textContent).toBe('Ana')
  })
})
