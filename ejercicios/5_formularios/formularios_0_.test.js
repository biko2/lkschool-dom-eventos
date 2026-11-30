// 📜 Gremio · Ejercicio 5.0 · Los datos de un formulario
//
// ENUNCIADO
//   Alguien quiere alistarse en el gremio y hay que recoger lo que ha escrito.
//   Escribe la función `formularioAObjeto`.
//   Recibe un <form> y devuelve un objeto con los valores de sus campos,
//   por ejemplo { nombre: 'Ana', email: 'ana@gremio.es', clase: 'mago', reglas: 'on' }.
//   Una casilla sin marcar no debe aparecer en el objeto.
//
// Referencia, por si te atascas:
//   https://javascript.info/formdata

beforeEach(() => {
  document.body.innerHTML = `
    <form id="alistamiento">
      <input name="nombre" />
      <input name="email" type="email" />
      <select name="clase">
        <option value="guerrero">Guerrero</option>
        <option value="mago">Mago</option>
      </select>
      <input name="reglas" type="checkbox" />
    </form>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let formularioAObjeto
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

const rellenar = (campos) => {
  const form = document.getElementById('alistamiento')
  form.elements.nombre.value = campos.nombre
  form.elements.email.value = campos.email
  form.elements.clase.value = campos.clase
  form.elements.reglas.checked = campos.reglas
  return form
}

describe('Datos de un formulario', () => {
  it('formularioAObjeto recoge todos los campos', () => {
    const form = rellenar({ nombre: 'Ana', email: 'ana@gremio.es', clase: 'mago', reglas: true })
    expect(formularioAObjeto(form)).toEqual({
      nombre: 'Ana',
      email: 'ana@gremio.es',
      clase: 'mago',
      reglas: 'on',
    })
  })

  it('un checkbox sin marcar no aparece en el objeto', () => {
    const form = rellenar({ nombre: 'Leo', email: 'leo@gremio.es', clase: 'guerrero', reglas: false })
    const datos = formularioAObjeto(form)
    expect('reglas' in datos).toBe(false)
    expect(datos.clase).toBe('guerrero')
  })
})
