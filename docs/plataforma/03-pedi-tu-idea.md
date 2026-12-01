# 03 · Pedí tu idea / acompañamiento

## Qué es

Una sección donde la persona **pide algo hecho para su caso**, en vez de buscarlo sola. Es el corazón del nuevo posicionamiento: "un lugar donde podés solicitar creativos, ideas y acompañamiento".

## Qué se puede pedir

| Pedido | Ejemplo | Lo prepara | Línea |
| --- | --- | --- | --- |
| **Idea de cita a medida** | "Primera cita, a ella le gusta el arte, poca plata" | redactor-fichas (desde fichas aprobadas) | Según idea |
| **Plan completo** | "Escapada de 3 días por nuestro aniversario" | planificador-citas | Planes de viaje |
| **Propuesta** | "Quiero pedirle casamiento, es tímido" | redactor-fichas + cerebro | Sí, acepto |
| **Carta o mensaje** | "Carta para mi mejor amiga que se muda" | escritor-cartas | Cartas con sello |
| **Creativo** | Invitación digital, video corto, tarjeta para imprimir, playlist | disenador-grafico, editor-foto-video | Según pieza |
| **Salida o evento** | "Ideas para el cumple de 30 de mi amigo" | planificador-citas | La Entrada / Café de por medio |
| **Acompañamiento** | Charla para ordenar ideas, qué decir, cómo dar el paso | Persona de LBL Impulsa, con apoyo de cerebro | Todas |

**No se ofrece**: terapia, consejo médico o legal, "recuperar a tu ex" con tácticas, ni nada que implique presionar a otra persona. Ante violencia, control, angustia o salud se responde con la derivación de "Señales de alarma" (`cerebro/00-principios.md`).

## Por qué canal (sin formularios)

La regla de `CLAUDE.md` impide formularios que guarden datos sin política de privacidad. Por eso la web **no guarda nada**: arma un mensaje y lleva a la persona a Instagram.

**Decisión de Lucas (1/12/2026): el contacto de la marca es Instagram.** Todo lo que diga "escribinos" en la web redirige a @micitaideal.

| Canal | Cómo funciona | Qué necesitamos |
| --- | --- | --- |
| **Instagram DM** (único canal de la web) | Botón "Copiar mensaje y abrir Instagram": copia el texto armado y abre `https://ig.me/m/micitaideal` | Nada; la cuenta ya existe |
| **Mail** (lo usa el bot, no la web) | El bot de Instagram ofrece seguir por mail cuando el pedido es largo o lleva archivos | Email de la marca (**decide Lucas**) |

## Bot de Instagram y mail

Objetivo: que **todo se pueda contestar desde ahí**, con respuestas automáticas para lo frecuente y una persona de LBL Impulsa para lo personal.

| Parte | Qué hace | Quién lo arma |
| --- | --- | --- |
| Palabras clave | CITA → mini guía · PLAN → planificador · AMIGOS → plan amigos · CARTA → Escribí tu carta · LIBROS → Biblioteca · PEDIDO → menú de pedidos | `automatizador` |
| Menú de pedidos | Mismas preguntas que la web (qué, con quién, cuándo, presupuesto) con botones rápidos | `automatizador` + `creador-ugc` |
| Respuestas | Banco de respuestas con la voz de la marca, incluida la derivación ante señales de alarma | `community-manager` + `cerebro` |
| Paso a persona | Si el pedido es acompañamiento, propuesta o algo delicado, el bot avisa "te responde una persona" y deja la conversación marcada | `automatizador` |
| Mail | Solo con permiso explícito ("¿querés que te lo mandemos por mail?"); envía el plan o la carta y nada más | `automatizador` |

Herramientas a evaluar (decide Lucas): ManyChat (ya está en el embudo CITA de `docs/marca.md`), las respuestas automáticas propias de Meta Business Suite, o un bot propio más adelante en la app.

**Antes de activar el bot**: guardar emails o conversaciones es tratar datos personales, así que primero va la **política de privacidad** publicada y el consentimiento explícito para el mail (regla de `CLAUDE.md`). El bot respeta las reglas de mensajería de Meta (responde a quien escribió, no manda mensajes en frío).

### Cómo se arma el mensaje

La persona elige con botones (no se guarda nada, solo se usa para armar el texto):

1. ¿Qué querés pedir? (idea, plan, propuesta, carta, creativo, salida, acompañamiento)
2. ¿Con quién? (alguien que me gusta, mi pareja, mi amistad)
3. ¿Para cuándo? (este finde, este mes, fecha especial)
4. Presupuesto: bajo, medio o alto
5. Contanos en una línea (campo de texto que **no se envía a ningún servidor**: va directo al mensaje que se copia)

Mensaje de ejemplo:

> Hola Mi Cita Ideal 👋 Quiero pedir: **un plan completo**. Es para: **mi pareja**. Para: **una fecha especial**. Presupuesto: **medio**. Les cuento: cumplimos 5 años y queremos escaparnos 2 días.

Aviso debajo del botón: "Copiamos tu mensaje y abrimos nuestro Instagram: pegalo en el chat. Desde esta página no guardamos nada. Lo que nos escribas por Instagram lo usamos solo para responderte."

## Respuestas y tiempos

- Banco de respuestas del bot de Instagram y mail (lo arma `community-manager` con `creador-ugc`).
- Tiempo de respuesta prometido: **decide Lucas** (propuesta: "te respondemos en 48 h hábiles").
- Cada pedido resuelto que sirva para más gente se convierte en **ficha nueva** (sin datos de la persona) y vuelve al circuito de `editor-calidad`.

## Gratis o pago

Decisión de Lucas. Propuesta escalonada:

| Nivel | Qué incluye | Precio |
| --- | --- | --- |
| Gratis | 1 idea a medida o 3 frases por DM | Sin cargo (capta contactos y testimonios) |
| Plan | Plan completo con lugares, hospedaje sugerido y carta | A definir |
| Propuesta premium | Acompañamiento de una propuesta de noviazgo o casamiento, con creativos | A definir |

Cobrar exige medio de pago, términos y privacidad: va en la fase de la app (ver [07](07-hoja-de-ruta.md)).

## En la app

Pedido dentro de la app, con historial y seguimiento; los datos se guardan con consentimiento explícito, política de privacidad publicada y opción de borrar.
