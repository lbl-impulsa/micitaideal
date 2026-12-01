# 07 · Hoja de ruta de la plataforma

Se suma a la hoja de ruta de `docs/marca.md` (hoy estamos en la **fase 2 · Primer ebook**, 30 nov – 20 dic 2026). Las fases de plataforma corren en paralelo y **cada una frena para que Lucas apruebe** antes de seguir.

## Fases

| Fase | Fechas propuestas | Qué se entrega | Control para pasar |
| --- | --- | --- | --- |
| **P0 · Organizar** | 1 dic 2026 | Este plan, carpeta de la Biblioteca, agentes nuevos, definición del repositorio | Lucas aprueba el plan y responde las decisiones |
| **P1 · Reposicionar la web** | 2 – 13 dic | Eslogan y textos nuevos de portada y menú, sección **Plan amigos**, paso "¿Con quién?" en el generador, franja de líneas, **Pedí tu idea** con enlace a Instagram, aviso "no es terapia" en el pie | Lucas aprueba en una vista previa de Vercel antes de pasar a `main` |
| **P2 · Biblioteca** | 9 – 20 dic (cuando Lucas suba los libros) | Primeros libros revisados con su ficha y aviso de derechos, sección Biblioteca en la web | Derechos confirmados libro por libro |
| **P3 · Planificador v1 (web)** | 21 dic 2026 – 17 ene 2027 | 8 pasos, `destinos.json`, enlaces verificados, resumen para compartir e imprimir, guardado local | Prueba con 5 personas reales |
| **P4 · App** | 18 ene – 14 feb 2027 (junto con San Valentín) | Next.js + Supabase PWA: cuentas, planes guardados y compartidos, pasaporte sincronizado, pedidos dentro de la app, IA sobre fichas aprobadas | Política de privacidad y términos publicados antes de abrir cuentas |
| **P5 · Monetizar y alianzas** | Desde feb 2027 | Pedidos pagos, Premium, afiliados (si se aprueban), alianzas con alojamientos o ticketeras | Decisión de Lucas sobre precios y afiliados |

## Quién hace qué

| Agente | P1 Web | P2 Biblioteca | P3 Planificador | P4 App |
| --- | --- | --- | --- | --- |
| `estratega-marketing` | Valida posicionamiento y embudo | Usa libros como imán de contactos | Campaña "Planificá tu escapada" | Lanzamiento de la app |
| `copywriter-ventas` | Textos finales de portada, menú y Pedí tu idea | Textos de la sección | Textos de cada paso | Textos de la app y onboarding |
| `creador-ugc` | Mensajes armados para Instagram que suenen naturales | — | Microtextos del asistente | Notificaciones |
| `community-manager` | Banco de respuestas del bot de Instagram y mail | Posts por libro | Contenido de destinos | — |
| `disenador-grafico` | Franja de líneas, íconos y botones | Tapas y estantes | Tarjetas de destinos y resumen imprimible | Interfaz de la app |
| **`curador-biblioteca`** (nuevo) | — | Revisa derechos, arma fichas | — | Recomendaciones por perfil |
| **`planificador-citas`** (nuevo) | — | — | Destinos, enlaces y pasos; resuelve pedidos de "plan completo" | Lógica de planes |
| `redactor-fichas` | Fichas de amistad (si se aprueba la etapa) | — | Ideas por destino | — |
| `escritor-cartas` | Cartas de amistad | — | Carta para abrir en el viaje | Cartas programadas |
| `editor-calidad` + `cerebro` | Revisan textos | Revisan libros y resúmenes | Revisan seguridad del planificador | Revisan textos de IA |
| `dev-app` | Aplica cambios en `web/` | Sección Biblioteca | Planificador en la web | Construye `app/` |
| `automatizador` | — | — | — | Pedidos, cobro y seguimiento |
| `experto-prompts` | — | — | — | Prompt del sistema de la app |
| `administrador-tokens` | — | — | — | Costo de IA por persona |
| `investigador-marcas` | Revisa nombres de secciones nuevas | — | — | Nombre de la app en tiendas |

## Decisiones pendientes para Lucas

### Ahora (para arrancar P1)

1. ~~**"Verve"**~~ → **Decidido: es Vrbo.**
2. ~~**Repositorio de la app**~~ → **Decidido (1/12/2026): todo en `lbl-impulsa/micitaideal`**, la app en `app/`. Ver [08](08-repositorio.md).
3. ~~**Canal de "Pedí tu idea"**~~ → **Decidido: Instagram** (@micitaideal), con bot de Instagram y de mail. Falta elegir el email de la marca y la herramienta del bot (ver [03](03-pedi-tu-idea.md)).
4. **Eslogan, bajada y título de portada**: elegir entre las opciones de [01](01-posicionamiento.md).
5. **Amistad / Plan amigos**: ¿sumamos la etapa `amistad` al esquema de fichas? ¿Sexta línea de marca o no? ¿Ebook de Plan amigos? Ver [09](09-plan-amigos.md).

### Antes de P2 (Biblioteca)

6. ¿Qué libros vas a subir y de dónde salen (propios, dominio público, licencia)?
7. ¿Los libros se suben al repositorio (hoy **público**) o se guardan fuera y solo se publica lo aprobado?

### Antes de P3 (Planificador)

8. ¿Qué ticketeras y cines querés enlazar en Argentina?
9. ¿Países fuera de Argentina prioritarios?
10. ¿Afiliados (Airbnb, Booking, Despegar) sí o no? Por ahora: no.

### Antes de P4–P5 (App y cobro)

11. ¿Los pedidos son gratis, pagos o escalonados? Precios.
12. Plataforma de cobro (Mercado Pago, Stripe, Hotmart) y de email.
13. Dominio propio (`micitaideal.com` u otro).
14. Quién responde los pedidos de acompañamiento y en qué horario.

Pendientes que ya estaban en `CLAUDE.md`: país principal y moneda · voseo o tuteo · precios finales · dominio · plataforma de email · autor visible de los ebooks.
