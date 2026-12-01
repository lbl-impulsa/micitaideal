# Biblioteca de libros gratis

Plan completo: [`docs/plataforma/04-biblioteca.md`](../../docs/plataforma/04-biblioteca.md).

## Cómo subir un libro (Lucas)

1. Dejá el archivo en `pendientes/` (PDF o EPUB, tal como lo tenés) y, si podés, una nota con de dónde salió.
   `pendientes/` **no se sube a GitHub** (está en `.gitignore`), porque el repositorio es público y los derechos todavía no están confirmados.
2. Pedile a `curador-biblioteca`: "revisá los libros de pendientes".
3. El curador confirma los derechos, arma `libros/<id>/` con `ficha.json`, `libro.pdf` y `tapa.jpg`, y deja la ficha en `borrador`.
4. `editor-calidad` y `cerebro` revisan → `revisado`.
5. Vos aprobás → `aprobado`. Recién ahí se suma a la web.

## Qué libros pueden entrar

Solo **propios**, de **dominio público** (con la edición y traducción también libres) o con **licencia que permita compartirlos** (Creative Commons o permiso escrito del autor, guardado como `permiso.pdf`). Ante la duda, no se publica.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `esquema-libro.json` | Reglas de la ficha de cada libro |
| `_plantilla/ficha.json` | Ficha vacía para copiar |
| `pendientes/` | Entrada de libros sin revisar (local, no se sube) |
| `libros/<id>/` | Un libro aprobado o en revisión por carpeta |

Peso recomendado: menos de 20 MB por archivo.
