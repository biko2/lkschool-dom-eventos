# 🏰 Curso de DOM y eventos en JavaScript

Ejercicios guiados para aprender a **manipular la página con JavaScript** (el DOM) y a
**reaccionar a lo que hace el usuario** (los eventos). Pensado para recién titulados que
ya conocen JavaScript básico y quieren prepararse para trabajar en un proyecto web real.

El formato es el de [`jsexpert`](https://github.com/biko2/jsexpert): cada ejercicio es un archivo
`.test.js` con una zona marcada que **tú rellenas**, y las pruebas te dicen enseguida si está bien.

```js
//--------- ⬇️ Modifica el código de abajo ⬇️ ------------//
let obtenerTitulo // ← aquí escribes tu solución
//--------- ⬆️ Modifica el código de arriba ⬆️ -----------//
```

## Cómo empezar

Quien imparte el curso os explicará cómo preparar el entorno y cómo ejecutar los ejercicios.

1. Abre el primer ejercicio: `ejercicios/0_seleccionar/seleccionar_0_.test.js`.
2. Lee el enunciado: dice **qué tienes que conseguir**. El cómo lo decides tú.
3. Escribe tu código en la zona marcada y comprueba si las pruebas pasan.
4. Cuando todo esté en verde, pasa al siguiente. Los ejercicios van **en orden** y cada uno usa lo anterior.

> Los ejercicios empiezan en rojo, y es lo normal. Que falle no significa que hayas hecho algo mal: aún no has hecho nada.

## Temario

| Módulo | Qué aprendes | Ejercicios |
| --- | --- | --- |
| `0_seleccionar` | `getElementById`, `querySelector(All)`, filtrar elementos, buscar dentro de un elemento | 4 |
| `1_leer_y_modificar` | `textContent`, `classList`, `style`, `className`, `value` y `type` de un input | 4 |
| `2_crear_y_borrar` | `createElement`, `append`, vaciar un elemento, elementos anidados, crear según una condición | 4 |
| `3_eventos_basicos` | `addEventListener`, el objeto evento, `once`, `removeEventListener`, `input` y `change` | 4 |
| `4_propagacion_y_delegacion` | Propagación y captura, `stopPropagation`, `preventDefault`, `target` vs `currentTarget`, delegación | 6 |
| `5_formularios` | `FormData`, `submit`, validación nativa, contador de caracteres, un formulario completo | 4 |
| `6_teclado_puntero_y_eventos_propios` | Teclado, ratón, `CustomEvent`, tu propio `EventTarget` | 5 |

Ritmo orientativo: **un módulo por sesión de 1,5 – 2 h** (el 4 merece una sesión completa).

## Material de apoyo

- [`docs/DOM-cheatsheet.js`](docs/DOM-cheatsheet.js): chuleta de seleccionar, leer, modificar, crear y borrar.
- [`docs/eventos-cheatsheet.js`](docs/eventos-cheatsheet.js): chuleta de eventos, propagación y delegación.
- [`docs/glosario.md`](docs/glosario.md): vocabulario del curso.
- [`docs/recursos.md`](docs/recursos.md): dónde leer más (MDN y javascript.info).

## Estructura

```
ejercicios/   ← lo que reciben los alumnos (zonas vacías)
docs/         ← chuletas, glosario y recursos
soluciones/   ← las mismas pruebas con la zona resuelta  (solo para quien imparte)
instructor/   ← fuente de los ejercicios y guía para quien imparte
scripts/      ← generador y verificador del curso
```

> **Quien imparte:** antes de compartir el repositorio con el grupo, elimina `soluciones/` e `instructor/`
> (o reparte solo `ejercicios/`, `docs/`, `package.json` y `vitest.config.js`). Consulta
> [`instructor/GUIA.md`](instructor/GUIA.md).
