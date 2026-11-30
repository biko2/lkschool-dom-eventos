// 📜 Gremio · Ejercicio 5.2 · Contador de caracteres
//
// ENUNCIADO
//   Cada aventurero escribe una biografía corta para su ficha del gremio.
//   Escribe la función `iniciarBiografia`.
//   La biografía admite como máximo 40 caracteres. Mientras se escribe en #biografia:
//    · #restantes muestra cuántos caracteres quedan
//    · #aviso tiene la clase "visible" cuando quedan 10 o menos, y no la tiene si quedan más
//
// Referencia, por si te atascas:
//   https://javascript.info/events-change-input

beforeEach(() => {
  document.body.innerHTML = `
    <textarea id="biografia" maxlength="40"></textarea>
    <p id="restantes">40</p>
    <p id="aviso">Casi lleno</p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarBiografia
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const escribir = (texto) => {
  const biografia = document.getElementById('biografia')
  biografia.value = texto
  biografia.dispatchEvent(new Event('input'))
}

const avisoVisible = () => document.getElementById('aviso').classList.contains('visible')

describe('Contador de caracteres', () => {
  it('muestra los caracteres que quedan', () => {
    iniciarBiografia()
    escribir('Soy un mago')
    expect(document.getElementById('restantes').textContent).toBe('29')
  })

  it('se actualiza al borrar texto', () => {
    iniciarBiografia()
    escribir('Soy un mago')
    escribir('Soy')
    expect(document.getElementById('restantes').textContent).toBe('37')
  })

  it('el aviso aparece cuando quedan 10 o menos caracteres', () => {
    iniciarBiografia()
    expect(avisoVisible()).toBe(false)
    escribir('a'.repeat(30))
    expect(avisoVisible()).toBe(true)
  })

  it('el aviso desaparece al borrar', () => {
    iniciarBiografia()
    escribir('a'.repeat(35))
    escribir('a'.repeat(5))
    expect(avisoVisible()).toBe(false)
  })
})
