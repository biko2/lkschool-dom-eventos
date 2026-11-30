// 🎮 Taller · Ejercicio 6.4 · Tu propio emisor de eventos
//
// ENUNCIADO
//   En tu juego hay tablones de anuncios y cualquiera puede estar pendiente de lo que se publica.
//   Crea la clase Tablon, que es un EventTarget, con un método publicar(titulo)
//   que avisa a quien esté escuchando el evento 'publicado', con el título en detail: { titulo }.
//
// Referencia, por si te atascas:
//   https://developer.mozilla.org/en-US/docs/Web/API/EventTarget

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let Tablon
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Emisor de eventos propio', () => {
  it('un Tablon es un EventTarget', () => {
    expect(new Tablon()).toBeInstanceOf(EventTarget)
  })

  it('publicar avisa a quien esté escuchando', () => {
    const tablon = new Tablon()
    const titulos = []
    tablon.addEventListener('publicado', (event) => titulos.push(event.detail.titulo))
    tablon.publicar('Se busca dragón')
    tablon.publicar('Se vende espada')
    expect(titulos).toEqual(['Se busca dragón', 'Se vende espada'])
  })

  it('cada tablón tiene sus propios oyentes', () => {
    const norte = new Tablon()
    const sur = new Tablon()
    const avisos = []
    norte.addEventListener('publicado', (event) => avisos.push(event.detail.titulo))
    sur.publicar('Se busca enano')
    expect(avisos).toEqual([])
  })

  it('se puede dejar de escuchar', () => {
    const tablon = new Tablon()
    const titulos = []
    const oyente = (event) => titulos.push(event.detail.titulo)
    tablon.addEventListener('publicado', oyente)
    tablon.publicar('uno')
    tablon.removeEventListener('publicado', oyente)
    tablon.publicar('dos')
    expect(titulos).toEqual(['uno'])
  })
})
