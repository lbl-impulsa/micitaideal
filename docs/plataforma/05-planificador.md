# 05 · Planificador de la cita

## Qué es

Un asistente que **te arranca a organizar todo el plan**: qué hacer, dónde, dónde dormir, cómo llegar, qué entrada sacar, qué llevar y qué decir. Sirve para una salida de una tarde en tu ciudad, una escapada dentro de Argentina o un viaje afuera.

En la web: **todo se guarda solo en el dispositivo** (almacenamiento local, como el pasaporte). No pide datos y los enlaces llevan a los sitios oficiales **sin afiliados ni datos de la persona**.

## Los 8 pasos

| Paso | Pregunta | Qué devuelve |
| --- | --- | --- |
| 1 | **¿Con quién?** Alguien que me gusta · Mi pareja · Mi amistad | Ajusta tono, seguridad y tipo de ideas |
| 2 | **¿Qué tipo de plan?** Salida de un rato · Día completo · Escapada (1 a 3 noches) · Viaje (4+ noches) | Define qué pasos aparecen (sin hospedaje en salidas cortas) |
| 3 | **¿Dónde?** En mi ciudad · Dentro de Argentina · Fuera de Argentina + destino (lista o texto libre) | Sugerencias de destinos por estilo |
| 4 | **¿Cuándo y cuánto?** Fechas, cantidad de personas, presupuesto bajo · medio · alto | Se usan para armar los enlaces de búsqueda |
| 5 | **¿Qué van a hacer?** Ideas desde el generador (fichas aprobadas) filtradas por destino y gustos | 3 a 5 actividades con plan B |
| 6 | **¿Dónde duermen?** (solo escapada o viaje) | Botones a Airbnb, Booking, Despegar y la app de "Verve" (a confirmar) con destino y fechas ya cargados |
| 7 | **¿Cómo llegan y qué entradas?** | Botones a Google Maps (cómo llegar), vuelos y micros, cines, teatro y recitales |
| 8 | **Listo el plan** | Resumen con checklist, seguridad, qué llevar, frase para invitar y carta para el viaje. Compartir por WhatsApp, imprimir o guardar en el dispositivo |

Seguridad (obligatoria si es con alguien que me estoy conociendo): lugar público, avisar a alguien de confianza, transporte propio, no compartir la dirección de casa, y en viajes no se planifica una escapada con quien recién se conoce.

## Enlaces de búsqueda (sin afiliados)

Todos se abren en pestaña nueva, con los parámetros que eligió la persona (destino, fechas, personas). **No se envía ningún dato a nuestros servidores** porque no hay servidores: el enlace se arma en el navegador.

| Para qué | Servicio | Forma del enlace (a verificar por `planificador-citas` antes de publicar) |
| --- | --- | --- |
| Cómo llegar / lugares | Google Maps | `https://www.google.com/maps/search/?api=1&query=<búsqueda>` (formato oficial de Maps URLs) |
| Hospedaje | Airbnb | `https://www.airbnb.com.ar/s/<destino>/homes?checkin=<AAAA-MM-DD>&checkout=<AAAA-MM-DD>&adults=<n>` |
| Hospedaje | Booking | `https://www.booking.com/searchresults.es.html?ss=<destino>&checkin=<AAAA-MM-DD>&checkout=<AAAA-MM-DD>&group_adults=<n>` |
| Hospedaje, vuelos, paquetes | Despegar | Página de inicio del país (`despegar.com.ar`); su búsqueda profunda usa códigos internos, se evalúa después |
| Alquiler temporario | **"Verve"** → ¿Vrbo? | A confirmar con Lucas. Si es Vrbo: `https://www.vrbo.com/search?destination=<destino>&startDate=…&endDate=…&adults=<n>` |
| Cines | Google Maps | `query=cines cerca de <destino>`; cadenas puntuales a decidir |
| Teatro, recitales, shows | Ticketeras del país | Candidatas para Argentina a validar: las ticketeras principales de cada ciudad. Mientras tanto, búsqueda en Maps "teatros en <destino>" |
| Restaurantes y cafés | Google Maps | `query=cafés románticos en <destino>` |
| Micros y trenes | A definir | Opción neutral: Maps con modo transporte |

Reglas de enlaces:

- **Sin afiliados ni códigos de seguimiento** hasta que Lucas lo apruebe (y si se aprueban, se avisa en la página: "algunos enlaces nos dan una comisión, a vos no te cuesta más").
- Las fichas siguen sin marcas ni locales reales (regla de `CLAUDE.md`). Las marcas de plataformas aparecen **solo en el planificador**, como enlaces de búsqueda, no en las fichas.
- Sin precios exactos: el presupuesto se muestra como bajo, medio o alto.
- Revisión trimestral de que los enlaces sigan funcionando (la hace `planificador-citas`).

## Destinos

Archivo `contenido/planificador/destinos.json` (lo arma `planificador-citas`). Por destino: nombre, país, región, estilo (sierras, mar, montaña, nieve, vino, termas, ciudad, naturaleza), mejor época, para qué plan sirve (escapada romántica, viaje con amigos, propuesta), presupuesto relativo e ideas de fichas que encajan. Sin locales, marcas ni precios.

Primera lista a validar (dentro de Argentina): sierras de Córdoba, Mendoza (vino y montaña), Bariloche y el sur, Mar del Plata y la Costa Atlántica, Iguazú, Salta y Jujuy, Ushuaia, Tigre y el Delta, San Antonio de Areco, termas de Entre Ríos.

Fuera de Argentina: Colonia del Sacramento, Montevideo y Punta del Este (Uruguay), Santiago y Valparaíso (Chile), Florianópolis y Río de Janeiro (Brasil), Cusco (Perú), y destinos más lejanos por estilo (playa, ciudad europea, aventura).

Viajes afuera: el resumen agrega recordatorio de documentación, seguro de viaje y moneda, sin dar asesoramiento migratorio.

## Qué queda en la web y qué pasa a la app

| Función | Web | App |
| --- | --- | --- |
| 8 pasos y enlaces | Sí | Sí |
| Guardar el plan | En el dispositivo | En la cuenta, compartido con la otra persona |
| Lista de tareas y recordatorios | Checklist para imprimir | Notificaciones |
| Ideas personalizadas con IA | No | Sí, a partir de fichas aprobadas |
| Mapa con los puntos del plan | Enlace a Maps | Mapa integrado (requiere clave de API en `.env`) |
| Afiliados | No | Solo si Lucas lo aprueba |
