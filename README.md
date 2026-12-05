# CaHReMe — README maestro de continuidad

PWA de apoyo a la decisión clínica para Atención Primaria, centrada en el abordaje cardiorrenal-hepatometabólico. Se conserva la portada aprobada y se reconstruyen los módulos clínicos por patologías. La primera patología es insuficiencia cardiaca (IC).

**Actualizado: 05/12/2026. Punto de reanudación: IC → Tratamiento, v0.114 publicada (retorno directo desde Clasificación verificado). ARM e iSGLT2 conservados; continuar diuréticos de asa tras comprobar la experiencia de entrada. Trabajo en la aplicación habitual.**

> Este README es el documento operativo vivo del proyecto. No es una guía clínica ni una certificación. Ante un nuevo chat, leerlo antes de modificar código. El historial y las pruebas permiten continuar sin repetir una auditoría general. Solo reabrir comprobaciones concretas cuando exista una nueva fuente, una modificación de reglas, un fallo o una discrepancia relevante.

## 1. Estado de trabajo y ramas

| Elemento | Estado |
| --- | --- |
| Repositorio | [olsanju-hub/CaReMe](https://github.com/olsanju-hub/CaReMe) |
| Versión de interfaz | v0.114: retorno directo desde Clasificación, conserva v0.113: perfil, constantes/analítica, medicación y propuesta en un recorrido; motor clínico sin cambios. |
| Rama del prototipo | `feat/prototipo-interfaz` |
| Rama de trabajo vigente | `feat/prototipo-interfaz` (publicación habitual); sincronizar `main`. Rama `audit/ic-validacion-clinica` conservada únicamente como historial. |
| Integración | [PR #12](https://github.com/olsanju-hub/CaReMe/pull/12) fusionada en rama publicada (`6aa93a693a9b2d4b402d7da75affcd81679c7bb8`); [PR #4](https://github.com/olsanju-hub/CaReMe/pull/4) fusionada en main (`590dc188486da8c18734159c2546dccab03c9805`); [PR #13](https://github.com/olsanju-hub/CaReMe/pull/13) fusionada en rama publicada (`f94a132e055acccab8e6bf51531dc297ce8fb444`) |
| Último corte de código verificado íntegramente (CI) | `9404696e6a6c347c3955472338e6fb18946285c2` (v0.114; [Node 136/136](https://github.com/olsanju-hub/CaReMe/actions/runs/47576848440), [Chromium/WebKit success](https://github.com/olsanju-hub/CaReMe/actions/runs/47576848527)); PR #16 fusionada `8e00f10050a2eb079bc28f7563360b5f8e303fa5`, árbol idéntico. Corte v0.113 histórico 0dcc194d, PR #15 ([CI](https://github.com/olsanju-hub/CaReMe/actions/runs/47575942679), [navegador](https://github.com/olsanju-hub/CaReMe/actions/runs/47575942709)); v0.112 histórico 2df79aba, PR #14. |
| Corte v0.111 implementado | `adb796dd48cd9e0ca7e009921e09f3b2596d01dc` (CI nativo 133/133 y Pages success; [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46301480222)) |
| Aplicación publicada | [CaReMe](https://olsanju-hub.github.io/CaReMe/); v0.114. [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/47577050606); HTTP comprobado: HTML v114, app.mjs idéntico, caché v0-114. v0.113 histórico: [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/47576040870). |
| Entorno independiente histórico (no utilizar para nuevos cambios) | [CaHReMe v0.108](https://cahreme-pruebas-lhze45mmo-olsanju-hubs-projects.vercel.app), Vercel READY, commit `24cf7365f8628f5ecd3a9967808eb0767233a15f`. Acceso protegido. |
| Alcance actual | Prototipo educativo con casos ficticios; no validado para decisiones asistenciales |

Decisión vigente del titular (29/11/2026, 10:51 CET): realizar los cambios directamente en la aplicación habitual, en la rama que sirve GitHub Pages, y mantener main sincronizada. No utilizar la rama ni el enlace separado de pruebas para el desarrollo habitual. Conservar el historial y las pruebas automáticas; comprobar cada modificación, sin exigir al titular cambiar de URL. No integrar cambios no solicitados. Publicación de prototipo educativo, no autorización de uso asistencial ni validación clínica. Los criterios de salida clínicos siguen pendientes. No incorporar datos reales de pacientes. La sesión clínica reside en memoria; el service worker cachea recursos estáticos, no datos clínicos. Mantener esta separación.

La decisión operativa actual es **continuar el desarrollo del asistente terapéutico**; los pendientes de auditoría se conservan como tareas específicas y puertas de salida, no como una orden de reiniciar todo el proyecto.

### Entorno de pruebas histórico (28/11/2026; sustituido por trabajo directo el 29/11/2026)

Se conserva esta sección por trazabilidad. No es el flujo vigente ni debe emplearse para nuevos cambios.

Actualización v0.106: despliegue automático de c0d6a3f59a29f089f5b5eaf48efedf58ce49e6f9 confirmado READY por Vercel (dpl_FAmewbWvur5KmokeTtPND9xaQTpR). Usar el alias de rama indicado en la tabla superior para recibir nuevas versiones; el enlace específico de v0.105 descrito abajo es histórico e inmutable. El entorno no se ha probado aún desde el iPhone del titular. GitHub Pages permanece sin cambios.

El titular acepta un enlace separado para evaluar la interfaz en iPhone. Se ha creado el proyecto Vercel `cahreme-pruebas` en la cuenta Hobby existente. En la fecha de creación no estaba autorizada la fusión de PR #12 ni la modificación de GitHub Pages v0.101; esta restricción queda sustituida por la autorización del 29/11/2026 para integrar v0.107 y las mejoras posteriores expresamente aprobadas. Vercel marcó el primer despliegue como production dentro del proyecto independiente de pruebas, no como producción de GitHub Pages. Se protege la URL específica de despliegue mediante Vercel Authentication (Standard Protection: URLs de despliegue de producción y previews), no se garantiza que todos los alias sean privados. Usar el enlace específico protegido; no compartir públicamente el prototipo.

- Corte desplegado: `9302bf23182b85c41abbce676e84d72f206c6b08`, v0.105; deployment `dpl_7j8bfTpajTVaZaaXELoCXrTaUKb4`, READY.
- Enlace de este corte: https://cahreme-pruebas-ije0sxue7-olsanju-hubs-projects.vercel.app
- Alias de rama devuelto por Vercel: https://cahreme-pruebas-git-audit-ic-valid-592921-olsanju-hubs-projects.vercel.app . Confirmar SHA y estado de cada nuevo despliegue antes de presentarlo como actualizado.
- Compilación con Node 22 y `npm run check`: 124/124 pruebas y sintaxis superadas según logs Vercel. El directorio de salida contiene los recursos estáticos de la app, no el registro clínico ni los PDF. Configurado filtro de compilación para la rama de auditoría; futuras actualizaciones automáticas requieren verificar su resultado real.
- El primer test de navegador de v0.105 falló por timeout al desaparecer una confirmación tras el clic. La corrección del test figura en la rama; resultado de repetición todavía no verificado. El despliegue se ofrece exclusivamente para probar con casos ficticios, no para uso asistencial. No se ha comprobado el acceso real desde el iPhone del titular.

### Cambio de interfaz v0.113 (05/12/2026)

Aprobado por el titular: sustituir los saltos entre pantallas por perfil clínico editable dentro de Tratamiento, constantes y analítica, medicación, y propuesta. Una acción principal indica el siguiente paso; la confirmación de datos completos cierra el bloque y abre el siguiente. Los bloqueos enlazan directamente con su dato. No se infiere ausencia ni normalidad de datos no registrados. El motor y la farmacoteca se conservan sin modificaciones. PR #15 integrada; Node 135/135, Chromium/WebKit y Pages success. Verificados por HTTP el HTML, app.mjs idéntico al código comprobado y caché v0-113. Pendiente experiencia de uso del titular.

### Corrección v0.114 (05/12/2026)

El titular refiere que la portada de Clasificación puede quedar sin acceso directo a Tratamiento si pierde el contexto de origen. Se añade acceso visible en la portada y en la conclusión cuando la acción clínica principal no es Tratamiento; se conserva la navegación contextual previa. Navegar a Tratamiento no modifica las condiciones para generar propuestas ni la prioridad urgente. Datos de la sesión intactos. CI 136/136, Chromium/WebKit y Pages superados; HTTP confirmado, pendiente valoración del titular.

## 2. Instrucciones permanentes de desarrollo

### Diseño y flujo

- Principio rector confirmado por el titular: **la complejidad clínica debe permanecer en los motores, no trasladarse al usuario a través de las pantallas**.
- Conservar la portada y estética aprobadas: blanco perlado/cristal, relieve y reflejos sutiles de inspiración iOS; colores diferenciados por patología; jerarquía clara, lectura móvil, sin ornamentación que perjudique el uso.
- Trabajar una pantalla y un apartado cada vez. No rediseñar pantallas aprobadas ni saltar a otra patología por iniciativa propia. El usuario decide el avance funcional/visual de cada pantalla; las correcciones técnicas y clínicas ya autorizadas pueden resolverse sin pedir aprobaciones intermedias.
- Introducir cada dato una sola vez: recuperar de Diagnóstico y Clasificación las variables ya registradas. Preguntar solo por datos que cambien una decisión y solo cuando sean necesarios. Nunca inferir normalidad o ausencia por desconocimiento.
- Medicación: seleccionar por familias y principio activo, dosis por toma y frecuencia específica. Registro en línea, sin ventanas flotantes que oculten contenido. Retraer el acordeón al completar una pauta para facilitar añadir la siguiente. Permitir registrar la pauta real incluso si difiere de una referencia; avisar, no cambiarla automáticamente.
- Alertas rojas y ámbar accionables visibles; monitorización rutinaria y evidencia en desplegables. Evitar duplicar avisos, confirmaciones, formularios o datos. La salida debe ayudar al médico a decidir, tratar, calcular, derivar o verificar una fuente; no limitarse a reproducir texto de una guía.

### Motor, evidencia y seguridad

- Motor determinista, trazable y separado de la presentación. Reutilizar el contexto clínico común. No implementar algoritmos paralelos o reglas de dosis en la interfaz.
- Diferenciar registro, indicación, elegibilidad, pauta de referencia y decisión clínica. Separar recomendación ESC de autorización regulatoria AEMPS-CIMA; documentar discrepancias por presentación, indicación y contexto. No convertir una referencia en prescripción automática.
- Distinguir inicio, mantenimiento, titulación, sustitución, reducción, suspensión y reintroducción. Ante datos insuficientes, mostrar la comprobación concreta pendiente, no una recomendación falsamente positiva. La ausencia de una alerta no descarta interacciones.
- Priorizar urgencia y estabilidad sobre optimización crónica. Distinguir cambios renales relativos de cifras aisladas; no aplicar límites de una familia indiscriminadamente a otra. No retirar automáticamente tratamiento pronóstico solo por FEVI mejorada, hipotensión tolerada o un valor analítico aislado.
- Cada nueva regla clínica debe conservar fuente exacta (documento/tabla/apartado o ficha técnica, fecha de consulta), condiciones de aplicación, límites y prueba de regresión. Si la fuente no puede comprobarse, registrar pendiente y no inventar la regla.
- No declarar una fase validada solo porque pasen sus pruebas. Diferenciar verificación informática, revisión documental y validación clínica independiente.

## 3. Mapa de la aplicación y estado funcional

| Apartado | Estado en la rama vigente |
| --- | --- |
| Portada general | Aprobada; conservar |
| Valoración integral cardiorrenal-hepatometabólica | Pendiente de desarrollo |
| IC: portada y navegación | Implementadas |
| IC: valoración del paciente / asistente diagnóstico | Entrada guiada disponible, recorrido integrado incompleto |
| IC: sospecha clínica | Implementada como motor educativo, con prioridad de seguridad |
| IC: pruebas diagnósticas | Registro y orientación implementados parcialmente |
| IC: BNP / NT-proBNP | Interpretación implementada; umbrales y factores modificadores contrastados parcialmente |
| IC: ecocardiografía | FEVI actual y previa, criterios cuantitativos de apoyo; no diagnóstico automático |
| IC: clasificación | Estadio A–D, fenotipo, NYHA, situación clínica, evolución FEVI y conclusión integradora implementados |
| IC: Tratamiento | Pantalla única v0.106: perfil clínico, alertas, constantes/analítica editables, medicación, requisitos contextuales, propuesta reactiva, seguimiento y evidencia. Sustituye portada y asistente de tres pasos por decisión explícita del titular. |
| IC: Tratamiento, registro | Conserva familias, dosis, frecuencias, conciliación y retracción de pauta; constantes y medicación se retraen al completar/confirmar. Una sola copia editable de cada dato. |
| IC: Tratamiento, propuesta | Reutiliza motor, alternativas iSGLT2, planificación ARNI, contexto renal y ajustes en tarjeta. Los enlaces a datos pendientes abren el panel/pauta en la misma pantalla; clasificación conserva acceso y retorno. Completar algoritmos pendientes, no certificar uso clínico. |
| IC: accesos de consulta directa antiguos | Retirados de la interfaz principal; sus rutas se resuelven a Tratamiento. Referencias y futuras herramientas reutilizarán el motor, sin reintroducir menús o pasos redundantes. |
| IC: Optimización | Pendiente como módulo independiente; parte de la lógica ya reside en el motor terapéutico |
| IC: Seguimiento / Comorbilidades / Derivación / IC avanzada | Pendientes |
| IC: IC descompensada | Acceso prioritario y alertas de seguridad; contenido asistencial completo pendiente |
| IC: Calculadoras / Farmacoteca / Evidencia | Accesos existentes; apartados completos pendientes |
| Resto de patologías | Mantener la navegación; reconstrucción futura una a una: riesgo CV, HTA, dislipemia, obesidad, DM2, ERC, MASLD y las áreas aprobadas del proyecto |

## 4. Punto exacto de reanudación — terminar el asistente terapéutico

Ruta: `#ic/tratamiento/asistente/propuesta`. Función de interfaz: `therapyStepThree()` en `src/app.mjs`. Motor: `treatmentProposal(ctx)` en `src/ic/suspicion.mjs`.

El asistente tiene tres pasos: (1) perfil y seguridad; (2) medicación actual; (3) propuesta de tratamiento. Los dos primeros existen. No volver a diseñarlos desde cero. El titular aprobó la maqueta de paso 3 y se implementó en v0.102: perfil compacto con constantes y unidades; tratamiento por completar (opciones iSGLT2 mutuamente excluyentes, comprobaciones compartidas); optimización agrupada por pauta actual; seguimiento y evidencia desplegable. Las alertas accionables permanecen visibles y el caso urgente tiene prioridad. Las secciones vacías se omiten. Desde la propuesta se puede abrir directamente la pauta y su contexto existente en el paso 2, sin nuevo formulario. No interpretar ausencia de actuación como recomendación de mantenimiento.

La v0.102 superó CI nativo y Chromium/WebKit. En v0.103 se añade, solo dentro de la actuación de sustitución por ARNI, la última dosis real o prevista, primera dosis prevista y comprobación de plan sin solapamiento. El motor calcula intervalo (36 h si IECA) y límite horario teórico; no prescribe ni modifica la medicación, no certifica retirada real. La interfaz aprobada se mantiene. En v0.104 se incorpora un único desplegable de analítica renal compartida, fecha de extracción (no fecha de entrada), CrCl separado del FG indexado, confirmación de vigencia/estabilidad y comparación con valor previo fechado dentro de cada actuación pertinente. Se integran referencias específicas de CIMA para enalapril, ramipril y eplerenona. No deducir CrCl de FG ni certificar lesión renal aguda o elegibilidad por una cifra aislada. El titular detectó que los requisitos pendientes eran difíciles de localizar y pidió poder rellenarlos directamente. En v0.105 se muestran exclusivamente constantes/analítica ausentes, pautas incompletas y confirmaciones pendientes en la propia propuesta; los requisitos editables de titulación aparecen en la tarjeta de cada medicamento. Los datos renales compartidos tienen acceso directo al desplegable y la clasificación que requiere evaluación completa dispone de enlace y retorno a propuesta. No se convierte una alerta clínica en un simple tick ni se relajan los bloqueos; urgencia conserva prioridad. **Decisión posterior del titular (v0.106):** sustituir portada y tres pasos por una única pantalla de Tratamiento. Se conservan el motor y todos los datos; no duplicar formularios. La propuesta se recalcula al modificar datos válidos; alertas prioritarias fuera de los acordeones; los campos inválidos de constantes no conservan silenciosamente la cifra previa. Las rutas antiguas muestran la misma pantalla. Seguimiento/evidencia desplegables. Los cambios de medicación invalidan conciliación; se mantiene evaluación urgente separada. **Continuar ajustes específicos**, no volver a diseñar ni repetir auditoría general.

### Siguiente intervención, en orden

1. v0.111: registro y referencias de reintroducción de ARM integrados; CI nativo 133/133 y Pages success. Navegador success confirmado. v0.112 incorpora antecedente iSGLT2, cetonas, causa y referencia contextual; CI superada y PR #14 integrada. Continuar diuréticos.
2. Continuar los ajustes, interrupciones y reintroducciones específicas por fármaco, reutilizando el nuevo contexto renal. ARM e iSGLT2 ya cuentan con registro contextual de suspensión; priorizar ahora diuréticos de asa; no convertir referencia inicial ni límite de ficha en decisión automática. Completar captura pertinente de basal de finerenona y criterios de reinicio. No crear un formulario general.
3. Revisar la interfaz y el resultado individualizado con casos ficticios representativos, mantener el diseño aprobado. La planificación temporal de transición a ARNI ya está implementada; falta completar la elección individualizada de dosis y demás criterios de elegibilidad cuando se disponga de fuentes y datos suficientes.
4. Verificar escenarios positivos, negativos, límites, privacidad y regresiones. Actualizar README y registro clínico técnico. Cerrar el asistente funcional solo al satisfacer criterios de aceptación; no confundirlo con autorización de uso clínico.

Después, completar las herramientas de Tratamiento integradas en la pantalla única, reutilizando el mismo motor. No recuperar portada ni asistente independiente. Acordar cada módulo posterior con el titular.

### Criterios de aceptación del asistente

- Recorrido completo desde perfil hasta resultado sin duplicar datos ni preguntas.
- Propuesta comprensible y accionable, sin confundir alternativas excluyentes con tratamientos simultáneos.
- Dosis y frecuencia por molécula/presentación; comprobación de tolerancia, función renal, potasio, interacciones y otros requisitos según la acción.
- Situaciones desconocidas, contradictorias y urgentes correctamente diferenciadas. No mostrar escalones como indicaciones confirmadas con datos insuficientes.
- Interfaz móvil sin desbordamientos, acordeones retraídos cuando procede, controles accesibles y persistencia de contexto durante la sesión.
- Casos ficticios y pruebas del motor, Node.js, Chromium y WebKit superados para el corte de código que se vaya a aceptar. Validación clínica independiente y criterios regulatorios siguen siendo requisitos para uso asistencial.

## 5. Archivos y cómo trabajar

| Archivo | Responsabilidad |
| --- | --- |
| `src/ic/suspicion.mjs` | Motor de IC, contexto, diagnóstico, clasificación, medicación, seguridad y propuesta terapéutica |
| `src/app.mjs` | Vistas, navegación, eventos, recuperación del contexto; no duplicar decisiones del motor |
| `src/styles.css` | Sistema visual y adaptación móvil |
| `tests/ic-suspicion.test.mjs` | Pruebas unitarias y de regresión del motor |
| `qa/browser-audit.mjs` | Escenarios integrados de navegador con casos ficticios |
| `package.json`, `server.mjs` | Scripts y servidor local |
| `index.html`, `service-worker.js`, `manifest.webmanifest` | Shell y funcionamiento PWA; mantener coherencia de versión/cache en una futura publicación |
| `.github/workflows/check.yml`, `.github/workflows/browser.yml` | Verificación continua de Node y navegadores |
| [Registro clínico de auditoría](docs/IC_AUDITORIA_CLINICA_2026-11-28.md) | Fuentes, decisiones, commits y limitaciones clínicas. Documento histórico; no repetir aquí sus tablas completas. |

Comandos de desarrollo (Node.js >=20; CI usa Node 22):

```sh
npm run dev
npm run check
npm ci
npx playwright install chromium webkit
npm run test:browser
```

Antes de modificar, comprobar rama y estado actual. Si existen cambios posteriores a este README, leerlos y actualizar únicamente las secciones afectadas. No reconstruir módulos ya implementados por falta de memoria del chat. No anunciar una prueba como superada si solo se ha añadido el caso o comprobado sintaxis.

## 6. Fuentes clínicas y material entregado

- ESC 2026, edición definitiva: `ehag100.pdf`, European Heart Journal 47(38), 5346–5457, DOI [10.1093/eurheartj/ehag100](https://doi.org/10.1093/eurheartj/ehag100). Sustituye la copia anticipada `ICC 2026.pdf`.
- `ehag100_supplementary_data.pdf`, 49 páginas: S4–S9 (uso práctico de fármacos, pp.10–20), S11–S16 (IC descompensada, pp.23–27).
- `ehag100_evidence_tables.pdf`, 1051 páginas y 111 tablas: tablas 17–19 diagnóstico, 20–28 etiología y 29–41 tratamiento crónico.
- [AEMPS-CIMA](https://cima.aemps.es/cima/publico/home.html): fichas exactas por presentación. Referencias de las 16 moléculas actuales en el motor y registro de auditoría.
- Los PDF fueron aportados y contrastados durante la auditoría. No están incorporados al repositorio público. Si un nuevo chat no tiene acceso a ellos, recuperar los archivos originales o consultar su fuente oficial solo para la regla que lo requiera; no inventar contenido ni repetir la adquisición general. El alcance del permiso de distribución declarado por el titular debe comprobarse antes de publicar material protegido.

## 7. Validación y pendientes técnicos/clínicos

Último corte con CI integral confirmado: `9404696e6a6c347c3955472338e6fb18946285c2` (v0.114; Node 136/136 y navegador success). Integrado en `8e00f10050a2eb079bc28f7563360b5f8e303fa5` con árbol idéntico; corte v0.113 histórico 0dcc194d, integrado en 2cc57a3c.

| Control | Resultado al 28/11/2026 |
| --- | --- |
| P0, adquisición documental ESC | Completada |
| P1/P2, diagnóstico y clasificación | Implementación revisada parcialmente y ampliada |
| P3, farmacología | 16/16 principios activos del catálogo con presentación de referencia; cobertura no exhaustiva |
| P4, seguridad | Alertas y cribado contextual ampliados; cobertura de interacciones y contraindicaciones incompleta |
| P5, optimización | Reglas y referencias diferenciadas; faltan algoritmos y datos longitudinales específicos |
| Pruebas del motor | v0.105: 108/108 en adaptador aislado; v0.104: 107/107 en adaptador aislado antes de integración final; v0.103: 105/105. v0.102: 103/103; comparación de 576 escenarios ficticios con v0.101: 576/576 iguales en decisiones, bloqueadores, alertas y valores, excluidos metadatos de presentación. No equivale a validación clínica |
| Node.js / sintaxis | v0.102 [success](https://github.com/olsanju-hub/CaReMe/actions/runs/46154762030), 119/119 pruebas nativas y sintaxis (expectativa fija de caché corregida). v0.103 [success](https://github.com/olsanju-hub/CaReMe/actions/runs/46158129963), 121/121 pruebas nativas y sintaxis. v0.104 [success](https://github.com/olsanju-hub/CaReMe/actions/runs/46158992888), 123/123 y sintaxis. v0.105 [success](https://github.com/olsanju-hub/CaReMe/actions/runs/46164914793), 124/124 y sintaxis; v0.106 [success](https://github.com/olsanju-hub/CaReMe/actions/runs/46181939452), 124/124 y sintaxis |
| Chromium + WebKit | v0.102 [success](https://github.com/olsanju-hub/CaReMe/actions/runs/46154762015), alternativas, respuesta compartida, pauta actual y navegación contextual. v0.103: [success, escenarios de transición](https://github.com/olsanju-hub/CaReMe/actions/runs/46158129964). v0.104: [success, escenarios renales](https://github.com/olsanju-hub/CaReMe/actions/runs/46158992877). v0.105: [primer navegador fallido](https://github.com/olsanju-hub/CaReMe/actions/runs/46164914835), timeout de locator.check al desaparecer la confirmación de analítica; en la rama ya consta selector click + espera de desaparición, resultado posterior aún no verificado. v0.106 [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46181939464). v0.107 [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46182834504). |
| Validación clínica independiente | Pendiente |
| Publicación / integración | Autorizada por el titular el 29/11/2026 para v0.107 como prototipo educativo; fusión en ambas ramas confirmada; publicación HTTP pendiente de comprobación externa. |

Pendientes específicos que deben acompañar el desarrollo, sin bloquear por defecto el progreso de las pantallas del prototipo:

- Completar contraindicaciones por presentación e indicación y ampliar el reconocimiento de principios activos, marcas y combinaciones; no certificar compatibilidad exhaustiva.
- Completar decisiones de ajuste/reintroducción por fármaco. Aclaramiento independiente, fechas de muestras y tendencias por pauta integrados en v0.104; pendiente cobertura completa y validación del uso de los datos (incluido basal de finerenona). Planificador de transición IECA/ARA-II a ARNI integrado en v0.103; pendiente elección individualizada de dosis y comprobación clínica completa, no prescripción automática.
- Diferencia documental 90716/90717 resuelta el 28/11/2026: ambas presentaciones de sacubitrilo/valsartán Kern Pharma remiten a ficha conjunta de tres concentraciones; se mantiene 90716. No extrapolar a todas las marcas. Conservar otras discrepancias concretas pendientes en registro técnico.
- Mantener distinción entre finerenona en IC y ERC-DM2, límites de inicio/continuación de iSGLT2 y criterios de ARM esteroideos. Conservar la advertencia de cobertura parcial.
- Completar módulos de IC aún pendientes (incluida IC descompensada), trazabilidad exhaustiva, revisión clínica independiente y alcance regulatorio/licencias antes de uso asistencial.

## 8. Bitácora cronológica (añadir al final, no borrar)

Las entradas del 28/11/2026 reconstruyen el orden de las intervenciones documentadas; no se atribuyen horas ni fechas concretas a hitos anteriores sin evidencia.

| Fecha / secuencia | Trabajo realizado | Resultado / referencia |
| --- | --- | --- |
| Etapa previa, antes del 28/11/2026 | Reconstrucción del prototipo con portada perlada aprobada, navegación por patologías; IC como primera patología | Base v0.101, rama feat/prototipo-interfaz |
| Etapa previa | Diagnóstico: sospecha, pruebas, péptidos y ecocardiografía; clasificación: estadio, fenotipo, NYHA, situación y evolución | Motor y vistas existentes |
| Etapa previa | Tratamiento: portada, perfil de seguridad y medicación por familias; cambio de modal a acordeones en línea con retracción al completar pauta | Estructura de registro aprobada; siguiente pantalla: propuesta |
| 28/11/2026 · 01 | Inicio de auditoría aislada; primeras alertas y pruebas | Rama audit/ic-validacion-clinica; registro técnico |
| 28/11/2026 · 02 | Recepción de guía principal definitiva y suplementos; resolución de adquisición documental | P0 completada; fuentes referenciadas sin publicar PDFs |
| 28/11/2026 · 03 | Contraste diagnóstico y clasificación: NP, NYHA, FEVI, criterios ecográficos y contradicciones | P1/P2 parciales; cambios y pruebas documentados |
| 28/11/2026 · 04 | Matriz farmacológica por presentación e indicación, inicialmente seis y después 16 moléculas | P3 inventario del catálogo; 83 y después 86 pruebas aisladas |
| 28/11/2026 · 05 | Ampliación de interacciones, conciliación, seguridad y condiciones de ajuste de finerenona, diferenciación IC/ERC-DM2 | 95 pruebas aisladas; registro técnico |
| 28/11/2026 · 06 | Requisito UX explícito: complejidad en los motores. Alertas accionables visibles y monitorización retraída. PR borrador y CI de navegador | 3c545f155ac3e17395c4fe7eb14da95f9fa60fe6; PR #12 |
| 28/11/2026 · 07 | Primer CI de navegador fallido por selector ambiguo; se corrige y se verifica | f553e5f96670027c0df13afa992a1bb37424b87e; check y navegador success |
| 28/11/2026 · 08 | P4/P5 ampliados: interacciones CIMA, mantenimiento SRAA S4/S5, escalones condicionados, transición ARNI, riesgos contextuales e intolerancia | 102 pruebas aisladas; últimos cambios de motor y UI documentados en auditoría |
| 28/11/2026 · 09 | P6: confirmación de check nativo y Chromium/WebKit, incluidos casos nuevos | b9a2cb03807bafc0389c1a8dfc2dd44824a2f99b; runs 46124984535 y 46124984617 success |
| 28/11/2026 · 10 | Decisión de continuidad: retomar Tratamiento y terminar el asistente terapéutico. Crear README maestro con hoja de ruta, reglas y pendientes | Este documento; sin alterar la interfaz ni publicar cambios |
| 28/11/2026 · 11 | Maqueta de propuesta terapéutica aprobada por el titular. Implementación v0.102: metadatos de agrupación desde motor, alternativas iSGLT2 y cribado común, tarjetas por pauta actual, acceso contextual, seguimiento y estilo perlado; actualización de caché PWA. No se modifican las decisiones clínicas | Motor 9131d809 / 8dd79daf; UI bdbc9fca / 47ad107e; CSS 046a24e3 / 664c8c0d; QA 9a1df533; tests 0dacd978 / a27febed. 103/103 pruebas aisladas y 576/576 escenarios de equivalencia; CI nativo 119/119 y sintaxis superados tras corregir comprobación de caché; Chromium/WebKit confirmados success en 74b16e48 (runs 46154762030 y 46154762015) |
| 28/11/2026 · 12 | v0.103: integrar planificación temporal IECA/ARA-II a ARNI dentro de la actuación existente; intervalo, límite de 36 h, plan sin solapamiento y riesgos compartidos; sin alterar la lista de medicación. Fichas 90716/90717 contrastadas | Motor a21377bc, tests 4cb81c1b (105/105 aisladas), UI d85c29cd, QA 063ec060, shell a7bf051b; registro clínico 17185445. CI nativo 121/121 y sintaxis superados; navegador success 46158129964 |
| 28/11/2026 · 13 | v0.104: analítica compartida fechada, CrCl independiente, vigencia clínica y tendencia por pauta; límites de referencia de enalapril, ramipril y eplerenona; sin ajuste automático | Motor 7e1455c7 / a9160240; tests dfea01b1 (107/107 en aislado previo a integración final); UI 15593483 / c4c651b2; QA d5eff59e; shell af20d897; registro clínico 1e3001f6. CI nativo 123/123 y sintaxis superados; navegador success |
| 28/11/2026 · 14 | v0.105: respuesta a dificultad de localizar requisitos. Campos faltantes directamente editables, confirmaciones, pautas y requisitos de ajuste, acceso renal compartido, enlaces de clasificación y retorno; sin relajar bloqueos | Motor 3d6f8e63; tests 96c4ea31 (108/108 aisladas); UI 3e17f146 / e8504a85; CSS f30be3c5; QA df37f837 / 88cf1771; shell f5ded36f. CI nativo 124/124 y sintaxis superados; primer navegador fallido; nueva comprobación pendiente |
| 28/11/2026 · 15 | El titular muestra captura de la versión publicada v0.101: todavía tiene avisos genéricos sin acceso directo. La mejora v0.105 continúa aislada. Revisar CI de navegador antes de habilitar una versión de prueba accesible en móvil, sin publicar en producción sin autorización | Run 46164914835 falló por timeout de confirmación; corrección de prueba observada en la rama (click y espera de desaparición), resultado posterior no verificado |
| 28/11/2026 · 16 | Titular autoriza entorno independiente de pruebas; creado cahreme-pruebas en Vercel, v0.105 desplegada desde 9302bf23. GitHub Pages permanece v0.101 | READY dpl_7j8bfTpajTVaZaaXELoCXrTaUKb4; 124/124 en build Vercel; acceso móvil y repetición de navegador por verificar |
| 28/11/2026 · 17 | Titular aprueba Tratamiento en pantalla única. v0.106 elimina portada de consulta y pasos 1–3; reutiliza contexto clínico, motor, registro, avisos y requisitos. Actualización reactiva; un solo editor por dato; rutas antiguas compatibles. | UI ab1f4299, CSS 5b36c575, shell 06ce5142/687b5d62, tests 02858666/6fc48d21. CI 46181939452 success 124/124; navegador 46181939464 pendiente. Vercel READY dpl_FAmewbWvur5KmokeTtPND9xaQTpR; alias de rama actualizado |
| 28/11/2026 · 18 | Captura del titular v0.106: botón de retorno externo al contenedor ocupaba una columna lateral y comprimía estadio. v0.107 integra retorno en cabecera, evita disposición horizontal y conserva ancho máximo de escritorio. Los resultados no urgentes vuelven a Tratamiento cuando es el origen; circuito urgente sin cambios. | UI 368aa694; CSS 9d45f19f/5c6e3f58; QA b28b42c1/a92b6e3f; shell 31d7ad8b/7f632048. Prueba específica de ancho y retorno añadida; CI 46182834425 success 124/124; navegador 46182834504 pendiente. Vercel READY dpl_C9aw7A6EE7ZAmY5myxBbbHbMHvL2, commit 9f8449d5 |
| 29/11/2026 · 19 | Titular autoriza trasladar los cambios aprobados de pruebas a la aplicación principal. v0.107 con check y navegador success (46182893637 / 46182893694); se prepara integración de PR #12 y actualización de main. Se mantiene prototipo educativo, sin datos reales ni certificación clínica. | PR #12 fusionada (6aa93a69), PR #4 fusionada (590dc188); código v0.107 idéntico en las tres ramas (blob app 0d59c460). Verificación del corte previo superada; publicación HTTP no verificable desde herramienta web. Conservar pruebas y trazabilidad |
| 29/11/2026 · 20 | Titular aprueba botón Generar propuesta terapéutica debajo de medicación. Primera propuesta solo al pulsarlo; después se recalcula al modificar datos. Abre panel de constantes o pauta pendiente y dirige a clasificación si procede. Alertas urgentes siempre activas, sin esperar al botón; estado de visualización solo en memoria y se reinicia al borrar el caso. Motor clínico intacto. | v0.108: UI 9ec8966a, CSS d57313e4, QA 869d6ba7, test af51bb01, shell 8f0ca6c7. Ramas sincronizadas sin perder cambios en `24cf7365`; [CI nativo 125/125](https://github.com/olsanju-hub/CaReMe/actions/runs/46243164514), [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46243164564). Vercel READY dpl_5te4i7dgdLBPw4ABWmGFRQAzBzRW. PR #13 fusionada tras CI nativo y navegador success |
| 29/11/2026 · 21 | El titular sustituye el flujo de pruebas por cambios directos en la aplicación principal. v0.108 integrada en la rama publicada; sincronizar main. Conservar comprobaciones automáticas y registro; no usar entorno de pruebas para nuevos desarrollos. | PR #13 fusionada f94a132e; CI 125/125 y navegador success. HTTP de Pages por confirmar |
| 29/11/2026 · 22 | El titular detecta bucle de revisión aun con congestión y estabilidad confirmadas y analítica vigente. v0.109 distingue situación congestiva valorada de datos ausentes; propuesta de revisión de descongestión y seguimiento cuando no hay otros bloqueos; no intensificación crónica ni prescripción automática. Panel renal retraíble con Listo. | Motor 02666c4f; UI 0f891a96; tests 2ed8d27a/d8c549ca; shell 0d6c4a69. [127/127 y sintaxis](https://github.com/olsanju-hub/CaReMe/actions/runs/46254380813), [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/46254380774), [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46254380790). Registro clínico 44c4ffb9 |
| 29/11/2026 · 23 | v0.110: ARM activos. Eplerenona: tabla y límites de CrCl e indicación. Finerenona: tablas según IC/ERC-DM2, FG previo/inicial y control tras ajuste. Aldactone: criterio de interrupción por K/creatinina de ficha. Tarjetas con requisitos en contexto, no nuevas pantallas ni órdenes automáticas. | Motor 9364fe21; UI 93e56b97; pruebas a47334cf/7eb17b4d/24e53670. 114/114 aisladas antes de actualizar fechas; [CI nativo success](https://github.com/olsanju-hub/CaReMe/actions/runs/46258149557), [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/46258149217), [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46258149614); registro clínico 3036302b. Flujo de reintroducción incorporado en siguiente hito |
| 29/11/2026 · 24 | v0.111: antecedente ARM suspendido independiente de lista activa, causa, fecha, analítica posterior, revisión e invalidación al cambiar contexto. Referencias de reinicio eplerenona y finerenona según ficha; espironolactona y motivos distintos de hiperpotasemia se remiten a reevaluación individualizada. No reinicio automático. Campos pertinentes y enlace directo a analítica compartida. | Motor 5eb4492c/abae38c4; UI 3fc94b8f/d1078ef7; tests 88242e37/913ea0da/adb796dd. [133/133 pruebas nativas](https://github.com/olsanju-hub/CaReMe/actions/runs/46301480244), [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/46301480159), [navegador success](https://github.com/olsanju-hub/CaReMe/actions/runs/46301480222); registro clínico d6c2ffc5. Siguiente iSGLT2 |

| 05/12/2026 · 25 | Confirmado navegador v0.111 (run 46301480222 success) y ramas sincronizadas cc18a784. v0.112 implementada: registro iSGLT2 suspendido y referencia de reintroducción tras cirugía/enfermedad grave o CAD, basada en CIMA 90837/90783; sin reinicio automático. | Equipo local desconectado; CI de PR #14: 135/135 y navegador success; integración `34527c3e`, main sincronizada. [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/47572243386); HTTP servido por comprobar. |

| 05/12/2026 · 26 | v0.113: recorrido guiado de Tratamiento IC; perfil inline, avances explícitos, reapertura contextual, confirmaciones sin cambiar reglas clínicas. | PR #15, `0dcc194d6b426d8238d6036d898c55c011e48ca8`, [135/135](https://github.com/olsanju-hub/CaReMe/actions/runs/47575942679), [Chromium/WebKit success](https://github.com/olsanju-hub/CaReMe/actions/runs/47575942709); integración `2cc57a3cd667661e649eadaad68dc72b5c1c6860`, árbol idéntico, main sincronizada. [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/47576040870); HTTP v0.113 confirmado. Pendiente prueba del titular. |

| 05/12/2026 · 27 | v0.114: tras aviso del titular desde iPhone, botón de vuelta a Tratamiento en Clasificación y conclusión si el siguiente paso clínico es otro. | PR #16; `9404696e6a6c347c3955472338e6fb18946285c2`, [136/136](https://github.com/olsanju-hub/CaReMe/actions/runs/47576848440), [Chromium/WebKit success](https://github.com/olsanju-hub/CaReMe/actions/runs/47576848527); integración `8e00f10050a2eb079bc28f7563360b5f8e303fa5`, [Pages success](https://github.com/olsanju-hub/CaReMe/actions/runs/47577050606); HTTP comprobado, ramas sincronizadas. Sin cambio del motor. |

## 9. Protocolo de actualización y relevo de chat

Al terminar cada intervención que cambie el proyecto:

1. Actualizar el encabezado con fecha y punto exacto de reanudación; indicar rama y último commit de código comprobado.
2. Actualizar el mapa de estado y el siguiente paso. No declarar terminado un apartado pendiente o parcialmente implementado.
3. Añadir una fila cronológica con fecha, cambio, archivo/commit/PR y resultados reales de pruebas. Si se desconoce el resultado, indicarlo como pendiente.
4. Registrar fuente, razonamiento y límites de cualquier cambio clínico en el documento de auditoría; conservar entradas anteriores y señalar correcciones que las sustituyen.
5. Si surge un impedimento, consignar el dato o acción necesarios para resolverlo. No prometer ejecución de fondo sin una tarea activa verificable.
6. Dejar una instrucción concreta de continuidad que no dependa de la memoria del chat. Una nueva conversación debe seguir ese punto, no reiniciar auditorías ni volver a pedir decisiones ya registradas.

**Instrucción de continuidad vigente:** trabajar directamente en `feat/prototipo-interfaz` (rama publicada de GitHub Pages), sincronizando `main`, sobre v0.114 publicada, PR #16 integrada, CI 136/136 y navegador/Pages success, HTTP confirmado. Retorno directo desde Clasificación independiente de la recomendación clínica. Pendiente valoración del flujo por el titular; siguiente: diuréticos de asa (furosemida/torasemida), ajuste según congestión, hipovolemia, PA, función renal, sodio, potasio, tolerancia y referencia por presentación; no crear otra pantalla ni extrapolar equivalencias sin fuente. ARM: registro y referencias específicas integrados, un antecedente por sesión, sin historial persistente ni reinicio automático; otras causas requieren reevaluación. Tratamiento es una única pantalla con cuatro pasos y acción principal contextual; clasificación editable sin salir, confirmaciones explícitas y datos desconocidos conservados; motor y alertas no modificados; no duplicar formularios ni utilizar entorno separado. Mantener comprobaciones técnicas y alcance educativo; validación clínica independiente pendiente. Actualizar README al finalizar cada bloque.
