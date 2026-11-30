// ⚔️ Arena · Ejercicio 3.3 · Reaccionar a lo que escribe el usuario
//
// ENUNCIADO
//   Para apuntarte a la arena eliges un nombre y una clase.
//
//   `iniciarSaludo`: Mientras se escribe en #nombre, #saludo muestra lo que haya escrito.
//
//   `iniciarClase`: Cuando el usuario elige una opción en #clase, #elegida muestra el valor elegido.
//
// Referencia, por si te atascas:
//   https://javascript.info/events-change-input

beforeEach(() => {
  document.body.innerHTML = `
    <input id="nombre" />
    <p id="saludo"></p>
    <select id="clase">
      <option value="">Elige</option>
      <option value="guerrero">Guerrero</option>
      <option value="mago">Mago</option>
    </select>
    <p id="elegida"></p>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let iniciarSaludo

let iniciarClase
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const escribir = (input, texto) => {
  input.value = texto
  input.dispatchEvent(new Event('input'))
}

describe('Reaccionar a lo que escribe el usuario', () => {
  it('iniciarSaludo muestra el nombre mientras se escribe', () => {
    iniciarSaludo()
    const nombre = document.getElementById('nombre')
    escribir(nombre, 'Fro')
    expect(document.getElementById('saludo').textContent).toBe('Fro')
    escribir(nombre, 'Frodo')
    expect(document.getElementById('saludo').textContent).toBe('Frodo')
  })

  it('iniciarSaludo se vacía si se borra el nombre', () => {
    iniciarSaludo()
    const nombre = document.getElementById('nombre')
    escribir(nombre, 'Sam')
    escribir(nombre, '')
    expect(document.getElementById('saludo').textContent).toBe('')
  })

  it('iniciarClase muestra la clase elegida', () => {
    iniciarClase()
    const clase = document.getElementById('clase')
    clase.value = 'mago'
    clase.dispatchEvent(new Event('change'))
    expect(document.getElementById('elegida').textContent).toBe('mago')
  })
})
