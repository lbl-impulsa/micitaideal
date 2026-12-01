# Plataforma Mi Cita Ideal — Plan general

Estado: **propuesta para aprobar** (1/12/2026). Nada de esto está aplicado en `web/` todavía.

## La idea en una frase

Mi Cita Ideal deja de ser solo "una web de ideas de citas" y pasa a ser **el lugar donde pedís ideas, creativos, acompañamiento y libros para el amor en todas sus formas**: la pareja, quien se está conociendo y la amistad. Y además te ayuda a **armar el plan completo**, paso a paso: qué hacer, dónde, dónde dormir, cómo llegar y qué entrada sacar.

## Cómo está organizado este plan

| Archivo | Qué resuelve |
| --- | --- |
| [01-posicionamiento.md](01-posicionamiento.md) | Nuevo posicionamiento y propuesta de cambios de textos de la web (sin aplicar) |
| [02-mapa-secciones.md](02-mapa-secciones.md) | Todas las secciones de la web y su equivalente en la app, lo que ya existe y lo nuevo |
| [03-pedi-tu-idea.md](03-pedi-tu-idea.md) | "Pedí tu idea / acompañamiento": qué se puede pedir y por qué canal, sin formularios |
| [04-biblioteca.md](04-biblioteca.md) | Biblioteca de libros gratis: carpetas, ficha por libro y aviso de derechos |
| [05-planificador.md](05-planificador.md) | Planificador de la cita: pasos, destinos, enlaces a Airbnb, Booking, Despegar, Maps, cines y entradas |
| [06-lineas-de-marca.md](06-lineas-de-marca.md) | Cómo se reparte todo en Café de por medio, Planes de viaje, Sí, acepto, La Entrada y Cartas con sello |
| [07-hoja-de-ruta.md](07-hoja-de-ruta.md) | Fases, qué hace cada agente y qué tiene que decidir Lucas |
| [08-repositorio.md](08-repositorio.md) | Repositorio de GitHub: todo en `micitaideal`, la app en `app/` |
| [09-plan-amigos.md](09-plan-amigos.md) | Plan amigos: citas ideales con amigos, reconectar y hacer amigos nuevos |

Carpeta para los libros: [`contenido/biblioteca/`](../../contenido/biblioteca/README.md).

Agentes nuevos: `planificador-citas` y `curador-biblioteca` (en `.claude/agents/`).

## Reglas que este plan respeta

- **Sin datos personales en la web** hasta tener política de privacidad y términos: nada de formularios, cuentas, cookies ni analytics. Lo nuevo funciona con enlaces (WhatsApp, Instagram, sitios de reservas) y con el almacenamiento local del navegador.
- **Enlaces sin afiliados ni datos de la persona** hasta que Lucas lo apruebe.
- **Biblioteca solo con libros propios, de dominio público o con licencia que permita compartirlos.**
- **Acompañamiento no es terapia**: ante violencia, control, angustia o salud se deriva a profesionales (`cerebro/00-principios.md`).
- Toda idea de cita sigue naciendo como ficha en `contenido/fichas/`.

## Decisiones que necesitamos de Lucas

Lista completa y ordenada por urgencia en [07-hoja-de-ruta.md](07-hoja-de-ruta.md#decisiones-pendientes-para-lucas). Las cinco primeras:

1. ~~**"Verve"**~~ → **Decidido: es Vrbo.**
2. ~~**Repositorio de la app**~~ → **Decidido: todo en `lbl-impulsa/micitaideal`**, la app en `app/` (ver [08](08-repositorio.md)).
3. ~~**Canal de "Pedí tu idea"**~~ → **Decidido: Instagram**, con bot de Instagram y de mail. Pendiente: herramienta del bot, email de la marca y si el pedido es gratis o pago.
4. **Amistad**: ¿sumamos una etapa `amistad` a las fichas (cambia el esquema) o la amistad entra solo en la web y la app con ideas adaptadas?
5. **Eslogan, bajada y título de portada**: elegir entre las opciones de [01-posicionamiento.md](01-posicionamiento.md).
