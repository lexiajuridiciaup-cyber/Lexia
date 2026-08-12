LEXIA - ALFABETIZACION JURIDICA DIGITAL

Herramienta interactiva de funcionamiento web
Version 1.0 - agosto de 2026
Paquete actualizado: 10 de agosto de 2026

DESCRIPCION GENERAL
LEXIA es una herramienta interactiva para fortalecer la alfabetizacion juridica digital mediante una ruta formativa guiada por modulos, recursos didacticos, actividades practicas, autoevaluaciones formativas, reflexiones personales y seguimiento local del progreso.

CONTENIDO DE LEXIA
- 4 modulos formativos.
- 18 recursos y actividades digitales.
- 40 preguntas contextualizadas de autoevaluacion.
- Orientacion inicial para sugerir ruta de aprendizaje.
- Video introductorio.
- Tutoriales interactivos e infografias didacticas.
- Situaciones juridicas digitales contextualizadas.
- Actividades de busqueda normativa y jurisprudencial.
- Actividades de organizacion, verificacion, citacion y comunicacion juridica.
- Mis reflexiones.
- Progreso local y descarga de resumen del progreso.
- Privacidad y datos.
- Fuentes juridicas oficiales.
- Acompanamiento visual de Lexia.

ARCHIVOS PRINCIPALES DEL PAQUETE PARA USUARIOS
- index.html: entrada principal para abrir LEXIA.
- styles.css: diseno visual de la herramienta.
- course-data.js: informacion de modulos, objetivos, recursos y actividades.
- script.js: navegacion, actividades, autoevaluaciones y progreso local.
- assets/: imagenes, avatar Lexia y video.
- README.txt: informacion general del paquete.
- INSTRUCCIONES_ABRIR.txt: instrucciones rapidas para abrir la herramienta.

COMO ABRIR LA HERRAMIENTA
Opcion rapida:
1. Extrae el archivo ZIP completo.
2. Abre la carpeta extraida.
3. Haz doble clic en index.html.
4. No abras index.html desde dentro del ZIP sin extraerlo.

Opcion recomendada para presentacion formal:
1. Extrae el ZIP completo.
2. Abre la carpeta extraida.
3. Ejecuta la herramienta mediante un servidor local HTTP.
4. Abre la direccion local generada en el navegador.

Ejemplo con Python:
python -m http.server 8000

Luego abre:
http://localhost:8000

En algunos equipos Windows tambien puede funcionar:
py -m http.server 8000

IMPORTANTE
La herramienta necesita que estos archivos permanezcan juntos:
- index.html
- styles.css
- course-data.js
- script.js
- carpeta assets

Si se mueve solo index.html, LEXIA puede verse sin diseno, sin imagenes o sin actividades.

GUARDADO LOCAL Y PRIVACIDAD
LEXIA guarda el avance en el navegador mediante almacenamiento local del dispositivo.
No usa cuentas de usuario.
No conecta varios usuarios entre si.
No envia informacion a internet desde esta version local.

Cuando se abre directamente con file:, algunos navegadores pueden limitar o bloquear el guardado local.
Si eso ocurre, LEXIA mostrara un aviso indicando que las respuestas podrian no conservarse al cerrar la ventana.

Para una presentacion formal ante jurado, se recomienda abrir la herramienta mediante HTTP local o HTTPS.

DESCARGA DE PROGRESO
La opcion "Descargar resumen del progreso" genera un archivo JSON con un resumen del avance.
Ese archivo no equivale a una copia completa de todas las respuestas y reflexiones.

PANEL LOCAL DE REVISION
Existe un panel local de revision para uso tecnico del creador.
Ese panel no forma parte central de la herramienta para usuarios y no se incluye en el ZIP de entrega.

RECOMENDACION PARA COMPARTIR
Comparte siempre el ZIP completo y pide a la persona que lo extraiga antes de abrir index.html.
No compartas archivos sueltos.
