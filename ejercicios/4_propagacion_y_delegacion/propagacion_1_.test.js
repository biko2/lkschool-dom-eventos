// 🏯 Reino · Ejercicio 4.1 · Hasta dónde llega un evento
//
// ENUNCIADO
//   Escribe la función `reunionSecreta`. Recibe un array `registro` donde se apunta lo que pasa.
//   En #reino hay un espía que apunta 'espiado' cada vez que se entera de un clic.
//   Dentro de #castillo se celebra una reunión secreta: un clic en el castillo (o en algo de dentro)
//   apunta 'secreto', y el espía del reino NO debe enterarse.
//
// Referencia, por si te atascas:
//   https://javascript.info/bubbling-and-capturing

beforeEach(() => {
  document.body.innerHTML = `
    <div id="reino">
      <button id="mercado">Mercado</button>
      <div id="castillo">
        <button id="trono">Trono</button>
      </div>
    </div>
  `
})

//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let reunionSecreta
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//

describe('Hasta dónde llega un evento', () => {
  it('un clic en el castillo es secreto: el espía no se entera', () => {
    const registro = []
    reunionSecreta(registro)
    document.getElementById('castillo').click()
    expect(registro).toEqual(['secreto'])
  })

  it('un clic en el trono (dentro del castillo) tampoco llega al espía', () => {
    const registro = []
    reunionSecreta(registro)
    document.getElementById('trono').click()
    expect(registro).toEqual(['secreto'])
  })

  it('un clic fuera del castillo sí lo ve el espía', () => {
    const registro = []
    reunionSecreta(registro)
    document.getElementById('mercado').click()
    expect(registro).toEqual(['espiado'])
  })
})
