# 02 · Mapa de secciones: web y app

La **web** (`web/`, estática, sin datos personales) es la vidriera y la versión gratis. La **app** (`app/`, Next.js + Supabase, PWA primero) suma cuentas, guardar y compartir planes, y lo pago. Cada sección existe en las dos; la app la extiende.

## Mapa

| # | Sección | Estado web | Web (sin datos) | App (con cuenta) | Línea de marca |
| --- | --- | --- | --- | --- | --- |
| 1 | **Portada** | Existe | Nuevo posicionamiento, 3 botones: Armá tu cita · Pedí tu idea · Planificá | Inicio personal: "tu próximo plan", sellos, recordatorios | Logo principal |
| 2 | **Armá tu cita ideal** (generador) | Existe (38 citas en `motor.js`) | Sumar paso "¿Con quién?" (pareja, conociéndose, amistad). Más adelante `motor.js` se genera desde fichas aprobadas | Perfiles de gustos de las dos personas, hasta 10 opciones, IA que personaliza a partir de fichas | Según la cita |
| 3 | **Tragamonedas del amor** | Existe | Sin cambios; sumar versión amistad | Igual + guardar favoritas | Café de por medio |
| 4 | **Frases** ("¿Cómo lo invito?") | Existe | Renombrar a "¿Cómo lo digo?", sumar pestaña amistad | Banco completo + favoritas | Café de por medio |
| 5 | **Pasaporte de citas** | Existe (localStorage) | Sin cambios | Sincronizado en la cuenta, compartido con la pareja o amistad, premios cada 5 sellos | Todas |
| 6 | **Escribí tu carta** | Existe (`carta.js`) | Sumar tipos de carta de amistad | Guardar borradores, programar para una fecha, versión para imprimir con sello | Cartas con sello |
| 7 | **Pedí tu idea / acompañamiento** | **Nueva** | Menú de pedidos + botón a Instagram con mensaje armado para copiar. Sin formulario. Ver [03](03-pedi-tu-idea.md) | Pedido dentro de la app con seguimiento (requiere privacidad y términos) | Todas |
| 8 | **Planificador de la cita** | **Nueva** | Asistente de 8 pasos con enlaces de búsqueda; el plan se guarda solo en el dispositivo y se comparte por WhatsApp o se imprime. Ver [05](05-planificador.md) | Planes guardados, compartidos con la otra persona, lista de tareas, recordatorios | Planes de viaje · La Entrada |
| 9 | **Biblioteca gratis** | **Nueva** | Estantes por tema, ficha de cada libro, descarga directa. Ver [04](04-biblioteca.md) | Igual + "mis libros" y notas | Según tema |
| 10 | **Ebooks** | Existe ("Se vienen") | Pasa a "Libros y ebooks": Biblioteca arriba, ebooks pagos abajo | Compra, descarga y versión interactiva dentro de la app | Según ebook |
| 11 | **Líneas de marca** | Parcial (solo Cartas) | Una franja con las 5 líneas que lleva a su sección | Filtros por línea | Todas |
| 12 | **Pie** | Existe | Aviso "acompañamiento, no terapia" + recursos de ayuda | Igual + privacidad, términos, borrar mi cuenta | — |

## Recorridos principales

- **"No sé qué hacer este finde"** → Armá tu cita → elegir idea → Planificá (lugar y entradas) → ¿Cómo lo digo? → Pasaporte.
- **"Quiero una escapada"** → Planificá → destino → hospedaje → transporte → actividades → carta para abrir en el viaje.
- **"Quiero proponer"** → Sí, acepto → ideas de propuesta → Pedí tu idea (acompañamiento personalizado) → carta → planificador.
- **"Cumple de mi amiga"** → Armá tu cita (amistad) → La Entrada o Café de por medio → carta de amistad.

## Orden de navegación propuesto (web)

Ideas (generador + tragamonedas) · Planificá · Pedí tu idea · ¿Cómo lo digo? · Escribí tu carta · Biblioteca · Ebooks · Pasaporte

En celular: barra inferior con 4 accesos (Ideas, Planificá, Pedí, Carta) y el resto en el menú.

## Qué hace falta en datos

| Dato | Dónde vive | Notas |
| --- | --- | --- |
| Citas | `contenido/fichas/` → genera `web/motor.js` | Regla central de `CLAUDE.md` |
| Libros | `contenido/biblioteca/<id>/ficha.json` | Ver [04](04-biblioteca.md) |
| Destinos y enlaces | `contenido/planificador/destinos.json` y `enlaces.json` | Los arma `planificador-citas`. Ver [05](05-planificador.md) |
| Cartas | `contenido/cartas/` → `web/carta.js` | `escritor-cartas` |
| Pedidos | Ningún dato guardado en la web | Llegan por Instagram; el bot responde en Instagram y por mail |
