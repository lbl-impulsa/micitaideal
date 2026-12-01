# 04 · Biblioteca de libros gratis

## Qué es

Un apartado con **libros para descargar gratis** que ayudan a comunicarse y relacionarse: con la pareja, con quien te gusta y con las amistades. Lucas sube los libros; el agente `curador-biblioteca` arma la ficha de cada uno y controla los derechos.

## Qué libros entran (aviso de derechos)

Solo se publican libros que cumplan **una** de estas condiciones:

| Tipo | Ejemplo | Qué hay que guardar |
| --- | --- | --- |
| **Propio** | Mini guía "10 citas para este finde", guías de LBL Impulsa | Nada extra |
| **Dominio público** | Clásicos cuyo autor murió hace el tiempo que fija la ley del país | País y año de muerte del autor, y la fuente de la edición (que la traducción o edición también sea libre) |
| **Licencia que permite compartir** | Creative Commons (CC BY, CC BY-SA, CC BY-NC…) o permiso escrito del autor | Nombre de la licencia y enlace, o el permiso escrito en `permiso.pdf` |

**No entran**: libros comprados, PDFs bajados de internet sin licencia clara, resúmenes de libros ajenos, traducciones modernas con derechos, ni libros con contenido sexual explícito (la marca es educativa y no explícita).

Ojo con el dominio público: varía por país (en Argentina, en general, 70 años desde la muerte del autor) y **la traducción tiene sus propios derechos**. Ante la duda, no se publica y se consulta.

Si la licencia es "no comercial" (NC), no se usa como bono de un producto pago.

## Estructura de carpetas

Ya está creada en [`contenido/biblioteca/`](../../contenido/biblioteca/README.md):

```
contenido/biblioteca/
├── README.md                  instrucciones para subir un libro
├── esquema-libro.json         reglas de la ficha
├── _plantilla/ficha.json      ficha vacía para copiar
├── pendientes/                Lucas sube acá los archivos tal como los tiene
└── libros/
    └── <id>/                  una carpeta por libro aprobado
        ├── ficha.json         datos del libro (ver abajo)
        ├── libro.pdf          el archivo para descargar (también .epub si hay)
        ├── tapa.jpg           tapa 600×800 px
        └── permiso.pdf        solo si hay permiso escrito del autor
```

Flujo: Lucas sube a `pendientes/` → `curador-biblioteca` revisa derechos y contenido, arma la carpeta en `libros/<id>/` y la ficha en estado `borrador` → `editor-calidad` y `cerebro` revisan → **Lucas aprueba** (`aprobado`) → `dev-app` lo suma a la web.

> **Importante**: el repositorio `lbl-impulsa/micitaideal` hoy es **público**. Por eso `pendientes/` está en `.gitignore`: lo que Lucas deje ahí queda solo en la compu y no se sube a GitHub. A `libros/` solo pasan los libros con derechos confirmados. Ver [08](08-repositorio.md).

## Ficha de cada libro

| Campo | Ejemplo |
| --- | --- |
| `id` | `arte-de-conversar-001` |
| `titulo`, `autor`, `anio` | — |
| `resumen` | 2 o 3 frases con la voz de la marca |
| `para_quien` | `pareja`, `conociendose`, `amistad`, `todos` |
| `temas` | comunicación, primeras citas, amor propio, cartas, convivencia… |
| `linea` | `cafe-de-por-medio`, `planes-de-viaje`, `si-acepto`, `la-entrada`, `cartas-con-sello` o `general` |
| `paginas`, `idioma`, `formatos` | — |
| `derechos.tipo` | `propio`, `dominio-publico` o `licencia` |
| `derechos.detalle` | "Autor fallecido en 1910 · edición de dominio público de …" o "CC BY 4.0" |
| `derechos.enlace` | enlace a la licencia o a la fuente |
| `estado` | `borrador` → `revisado` → `aprobado` |

## Cómo se ve en la web

- Estantes por tema y filtro "¿para quién?" (pareja, conociéndose, amistad).
- Tarjeta: tapa, título, autor, resumen, páginas, y debajo el aviso de derechos ("Dominio público" o "Licencia CC BY 4.0 · autor").
- Botón **Descargar gratis**: descarga directa, **sin pedir email** (si en el futuro se pide email, primero va la política de privacidad).
- Al final de cada libro: "¿Querés llevarlo a la práctica? Armá tu cita / Pedí tu idea".

Peso: cada archivo idealmente menos de 20 MB (GitHub no acepta archivos de más de 100 MB y Vercel sirve mejor archivos livianos).

## En la app

"Mis libros", marcadores y notas personales, y libros recomendados según el perfil de gustos.
