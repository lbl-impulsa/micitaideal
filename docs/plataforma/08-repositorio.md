# 08 · Repositorio de GitHub

## Qué hay hoy

- Repositorio: **`lbl-impulsa/micitaideal`** (visibilidad: **pública**).
- Contiene todo el proyecto: marca, cerebro, fichas, agentes, web y este plan.
- Vercel (proyecto `micitaideal`) publica solo desde la rama `main`, con **Root Directory = `web`**: los cambios fuera de `web/` (como este plan) no cambian la página publicada.

Este plan y la carpeta de la Biblioteca quedan en este repositorio: es el punto de partida.

## Propuesta para la app

| Opción | Cómo queda | A favor | En contra |
| --- | --- | --- | --- |
| **A · Uno nuevo y privado para la app (recomendada)** | `lbl-impulsa/micitaideal-app` (privado) con el código Next.js; el contenido (fichas, cartas, biblioteca, destinos) sigue en `micitaideal` y la app lo lee de ahí | El código de la app, sus claves de ejemplo y su lógica de cobro no quedan públicos; Vercel con un proyecto aparte | Dos repositorios para sincronizar |
| B · Todo en `micitaideal` | `app/` dentro del mismo repositorio, otro proyecto de Vercel con Root Directory `app` | Un solo lugar | El código de la app queda público mientras el repositorio sea público |
| C · Pasar `micitaideal` a privado | Un solo repositorio privado | Un solo lugar y todo privado | Hay que confirmar que Vercel sigue publicando sin cambios (con la cuenta actual debería) |

**Decide Lucas.** Si elige A, se crea privado con la cuenta `lbl-impulsa`.

## Libros y archivos pesados

Mientras el repositorio sea público, los libros que no estén aprobados no se suben. Solo entran en `contenido/biblioteca/libros/` los aprobados, que de todos modos se publican en la web.
