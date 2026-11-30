// Escuchar un evento en un elemento
// Ejemplo: Ejecutar una función cuando se hace click en un botón
// (El callback se ejecuta cuando su evento ocurre)
const boton = document.querySelector('button')
boton.addEventListener('click', function (event) {
  console.log('Click!')
})

// Escuchar un evento una sola vez
function manejador() {
  console.log('Solo la primera vez')
}
boton.addEventListener('click', manejador, { once: true })

// Dejar de escuchar un evento
// Ejemplo: Quitar un listener de un evento de click (Necesitas guardar la función para que sea la misma referencia)
boton.removeEventListener('click', manejador)

// Eventos de ratón
// Ejemplo: Click, dblclick, mouseenter / mouseleave, mouseover / mouseout
boton.addEventListener('mouseenter', function () {
  boton.classList.add('hover')
})

// Eventos de teclado
// Ejemplo: keydown, keyup, event.key, event.ctrlKey, event.metaKey, event.shiftKey
document.addEventListener('keydown', function (event) {
  if (event.ctrlKey && event.key === 's') {
    console.log('Ctrl + S')
  }
})

// Eventos de formularios
// Ejemplo: Mostrar el valor de un input mientras se escribe
//  input        → cada vez que cambia el valor (p.ej. escribiendo)
//  change       → cuando el cambio se confirma
//  submit       → al enviar el formulario
//  focus / blur → al entrar en un campo / al salir
const input = document.querySelector('input')
input.addEventListener('input', function () {
  console.log(input.value)
})

// Eventos del documento
// Ejemplo: Ejecutar código cuando el HTML está listo (DOMContentLoaded) o cuando todo ha cargado
document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM listo')
})

// El objeto evento
// Ejemplo: Propiedades y métodos más comunes
boton.addEventListener('click', function (event) {
  event.type // Tipo de evento, en este caso, 'click'
  event.target // El elemento concreto que se ha pulsado, aunque el listener esté en otro elemento
  event.currentTarget // El elemento en el que está el listener
  event.clientX // Posición del ratón (Hay otro para la posición Y)
  event.key // 's', 'Enter', 'Escape', 'ArrowUp'...
  event.preventDefault() // Cancela la acción que tenga por defecto ese elemento
  event.stopPropagation() // Corta la propagación hacia otros elementos
})

// target VS. currentTarget
// Ejemplo: Con este HTML, el listener está en el <div> y se pulsa el <span>
//   <div class="tarjeta">
//     <p>Hola <span>mundo</span></p>
//   </div>
//   event.target        → <span>  (Donde se ha hecho click de verdad, cambia según dónde pulses)
//   event.currentTarget → <div>   (Donde está el listener, siempre es el mismo)
// Si pulsas sobre "Hola", target sería el <p>. Si pulsas en un hueco sin texto del div, target es el propio <div>
const tarjeta = document.querySelector('.tarjeta')
tarjeta.addEventListener('click', function (event) {
  console.log(event.target.tagName) // 'SPAN', 'P' o 'DIV', según dónde pulses
  console.log(event.currentTarget.tagName) // siempre 'DIV'
})

// Propagación: Un click en un botón también les llega a sus padres (div, body...)
// Por defecto se entera primero el botón y luego los padres, hacia fuera
// Con true como tercer argumento, el padre se entera ANTES que el botón
// Ejemplo: Que el body del documento haga algo antes que cualquier botón de la página
document.body.addEventListener(
  'click',
  function () {
    console.log('El body se entera primero')
  },
  true
)

// Delegación: En vez de poner un listener en cada botón, pones uno solo en el padre
// Se puede hacer gracias a la propagación, el click en un botón también le llega a la lista
// Ventaja: Sirve también para los botones que se añadan más tarde
// Con event.target.closest() averiguas qué botón se ha pulsado
const lista = document.querySelector('ul')
lista.addEventListener('click', function (event) {
  const botonBorrar = event.target.closest('.borrar')
  if (!botonBorrar || !lista.contains(botonBorrar)) return
  botonBorrar.closest('li').remove()
})

// Escuchar un evento propio: Funciona igual que cualquier otro evento
// Los datos enviados llegan en event.detail
const el = document.querySelector('.pedidos')
el.addEventListener('pedido:nuevo', function (event) {
  console.log(event.detail.producto)
})

// Lanzar un evento propio: Puedes inventarte eventos con el nombre que quieras
// En detail van los datos que quieras enviar
el.dispatchEvent(
  new CustomEvent('pedido:nuevo', { detail: { producto: 'cerveza' }})
)