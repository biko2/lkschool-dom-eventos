// 🏰 Gremio de Aventureros · Ejercicio 0.3 · Buscar dentro de un elemento
//
// ENUNCIADO
//   El camarero de la taberna del gremio necesita saber qué hay en cada zona. Escribe estas funciones:
//    · mesasDe: recibe el id de una zona y devuelve un array con el texto de las mesas que hay DENTRO de ella
//    · botonDe: recibe el id de una zona y devuelve el botón que hay dentro de ella (o null si no tiene)
//
// Referencia, por si te atascas:
//   https://javascript.info/searching-elements-dom

beforeEach(() => {
  document.body.innerHTML = `
    <div id="salon">
      <ul>
        <li>Mesa 1</li>
        <li>Mesa 2</li>
        <li>Mesa 3</li>
      </ul>
    </div>
    <div id="terraza">
      <ul>
        <li>Mesa 4</li>
      </ul>
      <button>Sombrilla</button>
    </div>
    <div id="barra">
      <button>Bebida</button>
    </div>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let mesasDe
let botonDe
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Buscar dentro de un elemento', () => {
  it('mesasDe devuelve solo las mesas de esa zona', () => {
    expect(mesasDe('salon')).toEqual(['Mesa 1', 'Mesa 2', 'Mesa 3'])
    expect(mesasDe('terraza')).toEqual(['Mesa 4'])
  })

  it('mesasDe devuelve un array vacío si la zona no tiene mesas', () => {
    expect(mesasDe('barra')).toEqual([])
  })

  it('botonDe devuelve el botón de esa zona', () => {
    expect(botonDe('terraza').textContent).toBe('Sombrilla')
    expect(botonDe('barra').textContent).toBe('Bebida')
  })

  it('botonDe devuelve null si la zona no tiene botón', () => {
    expect(botonDe('salon')).toBeNull()
  })
})
