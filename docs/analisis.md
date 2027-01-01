# Órbita: análisis, viabilidad y plan

## ¿Se puede?
Sí, todo lo pedido se puede hacer como **web app instalable (PWA)**. Condiciones reales:

| Tema | Realidad |
|---|---|
| Notificaciones en el celular | En Android funcionan. En iPhone requieren iOS 16.4+ y **agregar la web a la pantalla de inicio** ([WebKit](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados)). |
| Cartas programadas | Se resuelven en el servidor con [Supabase Cron](https://supabase.com/docs/guides/cron): llegan aunque nadie tenga la app abierta. |
| Fotos y datos | Plan gratis de [Supabase](https://supabase.com/pricing): 500 MB de base de datos y 1 GB de archivos. Comprimiendo a unos 300 KB por foto son alrededor de 3000 fotos. |
| Pausa del plan gratis | Se pausa tras una semana casi sin actividad ([docs](https://supabase.com/docs/guides/platform/free-project-pausing)). Con uso diario no debería pasar; conviene tener respaldo. |
| Efectos 3D | Posibles, pero con dosis: pantallas especiales (universo, museo) y alternativa ligera para celulares modestos y "reducir movimiento". |
| Secreto de las sorpresas | La otra persona no verá la carta desde la app antes de hora. Quien administre la base de datos **sí podría** verla en el panel. Acuerden no mirar, o cifren las cartas. |

## Benchmarking
Precios y funciones según comparativas de 2026 ([Closer](https://closerlabs.app/blog/best-couples-apps), [Couple Questions Guide](https://couplequestionsguide.com/guides/best-couple-apps)); conviene confirmarlos en cada tienda.

| App | Fuerte en | Lo que le falta frente a su idea |
|---|---|---|
| Between | Chat privado, fotos, calendario | Narrar escenas, mundos personalizables |
| Paired / Agapé | Pregunta diaria | Archivo de recuerdos propio; parte es de pago |
| Cupla | Calendario y listas | Lo emocional |
| Lovewick | Preguntas, ideas de citas, línea de tiempo | Identidad visual propia |
| Cozy Couples / Widgetable | Casa o mascota compartida | Profundidad de recuerdos |

**Su diferencia:** "Episodios" (la misma escena contada por cada uno), tres mundos con identidad propia y que todo sea suyo, sin anuncios ni suscripción.

## Lo que enseña la investigación
- Las preguntas diarias se asocian con mejoras, pero el [estudio de Agapé](https://www.mdpi.com/2076-328X/16/7/1182) no tuvo grupo de control, así que no prueba causa. Los procesos más ligados a la mejora fueron tiempo de calidad, sentirse escuchado y gratitud.
- Las rachas pueden molestar: en un [estudio de Paired](https://mhealth.jmir.org/2025/1/e55433), ver la racha menor del otro se leía como menos compromiso. **No habrá rachas, puntajes ni rankings.**
- El rastreo de ubicación es un terreno delicado ([estudio](https://www.sciencedirect.com/science/article/pii/S2451958826000527)). **No habrá rastreo, "visto a las..." ni vigilancia.**

## Funciones extra propuestas
1. **Episodios:** cada recuerdo es un capítulo; la versión del otro se revela cuando ambos escriben la suya.
2. **Rompecabezas de memoria:** "¿qué llevabas puesto?", para reconstruir fechas olvidadas.
3. **Frasco de gratitud:** notas pequeñas que se abren juntos cada mes.
4. **Manual de mí:** "cuando estoy triste prefiero...", "no me gusta que...".
5. **Semáforo de ánimo:** opcional, "hoy necesito mimos / espacio / hablar".
6. **Hablemos luego:** anotar un tema difícil para conversarlo con calma, en persona.
7. **Pregunta de la semana:** respuestas ocultas hasta que ambos contesten.
8. **Cupones:** "vale por un masaje", sin caducidad ni contabilidad.
9. **Ruleta de citas** desde su lista de deseos.
10. **Mapa de lugares** marcados a mano.
11. **Banda sonora:** una canción por recuerdo.
12. **Anuario:** libro exportable cada aniversario.
13. **Mis límites y mi consentimiento:** cada quien decide qué fotos se muestran como sorpresa y puede ocultar las suyas.
14. **Botón de respaldo y salida:** exportar o borrar lo propio, pase lo que pase.

## Meses
Un capítulo por cada mes cumplido: dedicatoria de cada uno, portada y los recuerdos con fecha de ese mes.

Todas las funciones extra de arriba ya tienen una primera versión en el prototipo. El anuario se ve en pantalla (aún no se exporta) y el respaldo se copia como texto.

## Arquitectura
Next.js + TypeScript + Tailwind (PWA), Supabase (Auth con 2 cuentas y registro cerrado, Postgres con seguridad por filas, Storage privado, Realtime, Cron y Edge Functions para Web Push), alojado en Vercel. Animación con Motion; Three.js solo donde aporte.

## Fases
0. **Prototipo** (hecho, `prototipo/index.html`): un solo dispositivo, datos en el navegador.
1. **Base real:** cuentas, sincronización, recuerdos, fotos, gustos.
2. **Magia:** cartas programadas, notificaciones, besos y abrazos, paloma.
3. **Planes:** calendario, recordatorios, cápsulas del tiempo, lista de deseos.
4. **Universo:** línea de tiempo inmersiva, museo 3D, episodios y extras.

## Decisiones pendientes
Nombre de la plataforma, colores de cada uno, crear el proyecto de Supabase y orden de las funciones extra.
