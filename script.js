const STORAGE_KEY = 'lexiaLocalV3';
const LEGACY_STORAGE_KEYS = ['lexia'+'Mood'+'le'+'LocalV2'];
const diagnosticQuestions = [
  {q:'¿Dónde buscarías inicialmente una ley colombiana?',o:['En una red social','En una fuente oficial del Estado','En cualquier blog'],a:1,module:1},
  {q:'Si necesitas una sentencia sobre habeas data, ¿qué dato usarías para afinar la búsqueda?',o:['Un color del sitio web','Palabras clave, corte y radicado si lo conoces','El primer comentario de redes'],a:1,module:1},
  {q:'¿Qué harías antes de usar una sentencia encontrada en internet?',o:['Compartirla de inmediato','Verificar origen, integridad y datos de identificación','Confiar en el título'],a:1,module:2},
  {q:'Una norma aparece en dos versiones diferentes. ¿Qué harías primero?',o:['Escoger la más corta','Contrastar con fuente oficial e historial disponible','Usar la que confirme mi opinión'],a:1,module:2},
  {q:'¿Cómo organizarías varias fuentes de una investigación?',o:['Con una matriz de registro y criterios comunes','Solo con pestañas abiertas','Sin registrar fechas'],a:0,module:3},
  {q:'¿Qué dato facilita recuperar una fuente semanas después?',o:['Un nombre genérico del archivo','Identificación, enlace y fecha de consulta','El color del ícono de descarga'],a:1,module:3},
  {q:'¿Qué necesita un documento jurídico digital claro?',o:['Lenguaje informal y sin fuentes','Estructura, precisión y referencias','Solo enlaces'],a:1,module:4},
  {q:'¿Qué mejora una cita jurídica en un documento académico?',o:['Datos completos de la fuente y fecha de consulta','Solo pegar el enlace','Omitir la fuente si el texto es conocido'],a:0,module:4}
];
const moduleQuestions = [
  {module:1,q:'Un estudiante debe ubicar la Ley 1581 de 2012 para sustentar un caso sobre datos personales. ¿Cuál es la ruta inicial más rigurosa?',o:['Buscar el texto en una red social y copiar el primer resultado.','Consultar una fuente oficial, identificar tipo, número, año, enlace y fecha de consulta.','Usar una presentación antigua de clase porque resume el tema.','Citar una noticia que mencione la ley sin revisar el texto normativo.'],a:1,ok:'Correcto: la ruta rigurosa empieza en fuente oficial y exige identificación completa y trazabilidad.',bad:'Revisa el criterio de fuente oficial, identificación completa, enlace y fecha de consulta.'},
  {module:1,q:'Al buscar jurisprudencia, aparecen varios resultados sobre el mismo tema. ¿Qué dato permite identificar con mayor precisión una providencia?',o:['El color del portal donde aparece publicada.','La cantidad de veces que ha sido compartida.','Corporación, sala, fecha, radicado y magistrado ponente cuando aplique.','El nombre informal con el que se comenta en redes.'],a:2,ok:'Correcto: esos datos permiten reconocer y recuperar la providencia.',bad:'La jurisprudencia se identifica por datos jurídicos verificables, no por apariencia o popularidad.'},
  {module:1,q:'Una búsqueda arroja muchos resultados normativos. ¿Qué acción mejora la trazabilidad del procedimiento?',o:['Registrar palabras clave, filtros usados, fuente consultada, enlace y fecha de consulta.','Cerrar los resultados no usados sin tomar nota.','Usar únicamente el resultado más breve.','Copiar el enlace sin indicar cuándo fue consultado.'],a:0,ok:'Correcto: la trazabilidad permite reproducir y justificar la búsqueda.',bad:'La búsqueda jurídica debe dejar evidencia de estrategia, fuente, enlace y fecha.'},
  {module:1,q:'Si el estudiante conoce el número y el año de una norma, ¿qué estrategia de búsqueda conviene aplicar primero?',o:['Buscar solo por palabras generales del tema.','Ingresar número y año en el portal oficial correspondiente.','Consultar únicamente opiniones académicas.','Escoger una norma parecida por su título.'],a:1,ok:'Correcto: número y año reducen ambigüedad cuando los datos son conocidos.',bad:'Cuando se tienen datos exactos, deben usarse para precisar la consulta.'},
  {module:1,q:'En una base de jurisprudencia, el buscador permite filtrar por tema, magistrado ponente, sala y radicado. ¿Cuál uso es más adecuado?',o:['Activar todos los filtros aunque no se tenga certeza.','Aplicar filtros progresivos y retirar los menos seguros si no aparecen resultados.','Evitar filtros porque siempre impiden encontrar sentencias.','Filtrar solo por palabras llamativas del titular.'],a:1,ok:'Correcto: los filtros deben aplicarse gradualmente según la información disponible.',bad:'El uso de filtros exige equilibrio entre precisión y amplitud de búsqueda.'},
  {module:1,q:'Un compañero entrega una sentencia sin enlace oficial ni radicado. ¿Qué decisión es más apropiada antes de citarla?',o:['Citarla porque el contenido parece jurídico.','Verificarla en la base oficial o relatoría y completar sus datos de identificación.','Cambiar el título para que parezca más formal.','Usarla solo si coincide con la opinión del trabajo.'],a:1,ok:'Correcto: antes de citar, la providencia debe verificarse y quedar plenamente identificada.',bad:'No basta con que el texto parezca jurídico; debe comprobarse su origen e identificación.'},
  {module:1,q:'¿Cuál evidencia mínima debe conservarse después de localizar una norma o sentencia?',o:['Captura de pantalla sin dirección web.','Enlace oficial, fecha de consulta, datos de identificación y ruta de búsqueda básica.','Únicamente el nombre del archivo descargado.','Solo una frase copiada del documento.'],a:1,ok:'Correcto: esos elementos sostienen la verificabilidad del hallazgo.',bad:'La evidencia debe permitir recuperar y revisar nuevamente la fuente.'},
  {module:1,q:'Una norma aparece en un blog con buen resumen y también en SUIN-Juriscol. ¿Qué debe hacerse?',o:['Citar el blog porque explica mejor.','Usar el blog como orientación, pero verificar y citar la fuente oficial.','Ignorar la fuente oficial si el blog tiene fecha reciente.','Combinar partes de ambos textos sin aclarar origen.'],a:1,ok:'Correcto: las fuentes secundarias pueden orientar, pero la cita debe verificarse oficialmente.',bad:'En trabajo jurídico, la fuente oficial es el soporte principal de consulta y citación.'},
  {module:1,q:'¿Qué riesgo se produce si se localiza una sentencia solo por tema sin revisar radicado ni fecha?',o:['Ninguno, porque todas las sentencias sobre el tema dicen lo mismo.','Puede confundirse con otra decisión o citarse una providencia no pertinente.','Solo aumenta el tiempo de lectura, pero no afecta el análisis.','La sentencia se vuelve automáticamente más actual.'],a:1,ok:'Correcto: la falta de identificación puede llevar a errores de pertinencia y citación.',bad:'La búsqueda temática debe completarse con identificación precisa de la providencia.'},
  {module:1,q:'En una actividad de localización normativa y jurisprudencial, ¿cuál producto demuestra mejor el procedimiento realizado?',o:['Una respuesta con enlaces, fecha de consulta, criterios usados y breve justificación de pertinencia.','Una lista de títulos sin enlaces.','Una opinión personal sobre el tema sin fuentes.','Un enlace copiado de un buscador general sin revisión.'],a:0,ok:'Correcto: el producto debe mostrar fuente, procedimiento y pertinencia.',bad:'La evidencia de aprendizaje no es solo encontrar, sino documentar y justificar el hallazgo.'},

  {module:2,q:'Una página privada publica una norma sin indicar actualización. ¿Qué criterio permite decidir si puede usarse como soporte principal?',o:['Que la página tenga diseño profesional.','Que aparezca entre los primeros resultados del buscador.','Que pueda contrastarse con fuente oficial, fecha, autoridad, estado informado y trazabilidad.','Que el texto sea corto y fácil de leer.'],a:2,ok:'Correcto: confiabilidad jurídica exige contraste con fuente oficial, estado informado y trazabilidad.',bad:'La apariencia o posición en buscadores no reemplaza la verificación jurídica.'},
  {module:2,q:'Dos versiones de una norma tienen diferencias en un artículo. ¿Qué debe hacerse?',o:['Usar la versión que favorece el argumento.','Contrastar con publicación oficial, historial de modificaciones y fuentes oficiales correspondientes.','Citar ambas sin explicar la diferencia.','Elegir la versión más antigua por tradición.'],a:1,ok:'Correcto: el historial oficial permite resolver diferencias de versión.',bad:'Ante discrepancias, se debe documentar la versión aplicable, el estado informado y su fuente oficial.'},
  {module:2,q:'¿Cuál señal alerta sobre posibles afectaciones normativas?',o:['Que tenga muchos artículos.','Que haya sido modificada, derogada, sustituida o condicionada por norma posterior.','Que use lenguaje técnico.','Que aparezca en formato PDF.'],a:1,ok:'Correcto: modificaciones, derogatorias o sustituciones pueden afectar el estado aplicable de la norma.',bad:'El estado aplicable depende de efectos jurídicos posteriores, no del formato o extensión.'},
  {module:2,q:'Un estudiante encuentra una sentencia en un repositorio no oficial. ¿Qué criterio debe aplicar antes de usarla?',o:['Validar radicado, fecha y texto en la relatoría o portal de la corporación correspondiente.','Usarla si el resumen coincide con el tema.','Eliminar datos de identificación para simplificar la cita.','Citar únicamente el nombre del archivo.'],a:0,ok:'Correcto: la jurisprudencia debe contrastarse con la fuente institucional.',bad:'Las copias no oficiales requieren verificación antes de ser usadas como soporte.'},
  {module:2,q:'¿Cuál combinación representa mejor una evaluación integral de fuente digital jurídica?',o:['Autoridad, oficialidad, fecha, integridad, estado informado y posibilidad de recuperación.','Color, tamaño de letra y cantidad de imágenes.','Popularidad, comentarios y número de visitas.','Extensión del documento y facilidad para copiarlo.'],a:0,ok:'Correcto: esos criterios integran confiabilidad, actualización y trazabilidad.',bad:'La evaluación de fuentes jurídicas se basa en criterios verificables, no estéticos.'},
  {module:2,q:'Si una norma fue modificada parcialmente, ¿qué uso sería más responsable?',o:['Citar el texto original sin advertir cambios.','Identificar los artículos modificados y trabajar con la versión aplicable al caso.','Descartar toda la norma aunque solo cambió un artículo.','Tomar únicamente el resumen de una página privada.'],a:1,ok:'Correcto: una modificación parcial exige ubicar los apartes vigentes y aplicables.',bad:'La modificación parcial no elimina toda la norma, pero sí exige precisión.'},
  {module:2,q:'En una matriz de evaluación de fuentes, el campo “fecha de consulta” es importante porque:',o:['Permite demostrar cuándo se revisó una fuente que puede cambiar con el tiempo.','Sirve para decorar la tabla.','Reemplaza la necesidad de enlace.','Indica automáticamente que la fuente está vigente.'],a:0,ok:'Correcto: la fecha aporta trazabilidad frente a cambios posteriores.',bad:'La fecha de consulta no sustituye otros datos, pero sí documenta el momento de revisión.'},
  {module:2,q:'Una fuente secundaria explica muy bien una norma, pero no enlaza el texto oficial. ¿Qué decisión es adecuada?',o:['Usarla como única fuente por su claridad.','Utilizarla como apoyo interpretativo y buscar el texto oficial para sustento.','Copiar su explicación sin citar.','Evitar revisar la norma porque el resumen es suficiente.'],a:1,ok:'Correcto: la fuente secundaria puede apoyar, pero no reemplaza la fuente oficial.',bad:'La claridad pedagógica no sustituye la verificación del documento jurídico.'},
  {module:2,q:'¿Qué debe hacerse si el portal oficial no muestra claramente la vigencia de una norma?',o:['Asumir que está vigente porque aparece publicada.','Contrastar con otras fuentes oficiales o documentos posteriores que indiquen modificaciones o derogatorias.','Usar una copia informal sin más revisión.','Eliminar la referencia del trabajo aunque sea relevante.'],a:1,ok:'Correcto: la duda se resuelve mediante contraste oficial y documentación del hallazgo.',bad:'La aparición de una norma no prueba por sí sola que siga vigente.'},
  {module:2,q:'En un caso práctico, la mejor conclusión sobre una fuente digital es:',o:['“Me sirve porque apareció primero”.','“Es confiable porque verifiqué autoridad, estado informado, integridad, enlace y fecha de consulta”.','“Es confiable porque está en PDF”.','“Me sirve porque resume mi opinión”.'],a:1,ok:'Correcto: la conclusión debe apoyarse en criterios de evaluación explícitos.',bad:'La confiabilidad debe argumentarse con criterios jurídicos y técnicos verificables.'},

  {module:3,q:'Un estudiante tiene 12 normas, 6 sentencias y 4 conceptos administrativos. ¿Qué herramienta facilita su manejo?',o:['Una matriz de fuentes con campos comunes de identificación, tema, autoridad, enlace y observaciones.','Una carpeta sin nombres claros.','Una lista de enlaces pegados en cualquier orden.','Capturas dispersas en el escritorio.'],a:0,ok:'Correcto: la matriz permite ordenar, comparar y recuperar información.',bad:'La organización jurídica digital exige estructura y criterios comunes.'},
  {module:3,q:'¿Cuál campo ayuda a recuperar una sentencia en una base de datos oficial?',o:['Color del archivo descargado.','Radicado, corporación, sala, fecha y enlace de consulta.','Número de páginas únicamente.','Nombre asignado por el estudiante.'],a:1,ok:'Correcto: esos datos permiten recuperar e identificar la providencia.',bad:'La recuperación depende de datos jurídicos y ubicación verificable.'},
  {module:3,q:'Al clasificar fuentes, ¿cuál criterio es más pertinente?',o:['Ordenarlas por lo bonitas que se ven.','Tipo de fuente, autoridad emisora, tema, jerarquía, estado o condición de la fuente y utilidad para el caso.','Ordenarlas por tamaño del archivo.','Separarlas solo por idioma.'],a:1,ok:'Correcto: esos criterios permiten decidir pertinencia y uso jurídico. La vigencia se registra cuando aplique.',bad:'La clasificación debe responder a utilidad jurídica, no a rasgos superficiales.'},
  {module:3,q:'Una matriz incluye la columna “uso en el argumento”. ¿Para qué sirve?',o:['Para explicar cómo cada fuente apoya, contradice o contextualiza la respuesta jurídica.','Para repetir el título del documento.','Para evitar leer el contenido completo.','Para reemplazar la cita formal.'],a:0,ok:'Correcto: conecta la fuente con la función argumentativa del trabajo.',bad:'La matriz no solo guarda enlaces; también ayuda a pensar el uso de cada fuente.'},
  {module:3,q:'Si dos fuentes tratan el mismo tema pero tienen jerarquía distinta, ¿qué debe registrar el estudiante?',o:['Solo la más extensa.','La relación entre ambas, su autoridad, alcance y prioridad aplicable.','La que tenga más palabras clave.','Ninguna, porque se anulan entre sí.'],a:1,ok:'Correcto: jerarquía, alcance y relación ayudan a decidir cómo usarlas.',bad:'Las fuentes no se valoran igual; su autoridad y alcance importan.'},
  {module:3,q:'¿Qué práctica mejora el archivo digital de evidencias?',o:['Nombrar archivos con tipo, número/radicado, año y tema breve.','Guardar todo como “documento final”.','Cambiar nombres al azar cada vez que se descargan.','Usar solo capturas sin enlace.'],a:0,ok:'Correcto: nombres consistentes facilitan recuperación y revisión.',bad:'Un archivo útil requiere identificación clara y recuperable.'},
  {module:3,q:'En una investigación jurídica, la trazabilidad significa:',o:['Poder explicar de dónde salió cada fuente, cuándo se consultó y cómo se usó.','Tener muchos documentos aunque no se revisen.','Copiar enlaces sin criterio.','Usar solo documentos encontrados el mismo día.'],a:0,ok:'Correcto: trazabilidad es reconstruir fuente, fecha, búsqueda y uso.',bad:'La trazabilidad permite auditar y defender el proceso de investigación.'},
  {module:3,q:'Una fuente aparece duplicada en la matriz con datos distintos. ¿Qué acción corresponde?',o:['Borrar ambas entradas sin revisar.','Depurar comparando enlace, identificación y versión, y conservar el registro correcto.','Mantener duplicados para que la matriz parezca completa.','Escoger al azar una de las entradas.'],a:1,ok:'Correcto: depurar evita errores y mejora calidad del archivo.',bad:'Los duplicados deben revisarse, no ignorarse ni resolverse al azar.'},
  {module:3,q:'¿Cuál evidencia muestra mejor que una fuente fue leída críticamente?',o:['Una nota sobre pertinencia, alcance, límite o riesgo de uso.','Un enlace pegado sin comentario.','El archivo descargado sin nombre.','Una captura sin contexto.'],a:0,ok:'Correcto: la nota crítica demuestra comprensión y valoración de la fuente.',bad:'Leer críticamente implica registrar utilidad, límites y relación con el caso.'},
  {module:3,q:'Al finalizar el módulo, ¿qué producto sería más completo?',o:['Matriz organizada con fuentes clasificadas, enlaces, fechas, notas de pertinencia y estado de revisión.','Carpeta de descargas sin ordenar.','Listado de títulos sin enlaces.','Resumen general sin fuentes identificadas.'],a:0,ok:'Correcto: ese producto integra organización, clasificación y trazabilidad.',bad:'El producto debe permitir revisar, recuperar y justificar cada fuente.'},

  {module:4,q:'Un memorando jurídico debe responder una consulta institucional. ¿Cuál estructura es más clara?',o:['Saludo informal, opinión extensa y cierre sin fuentes.','Problema, hechos relevantes, fuentes verificadas, análisis, conclusión y recomendación.','Solo transcripción de normas.','Lista de enlaces sin explicación.'],a:1,ok:'Correcto: esa estructura facilita comprensión, verificación y decisión.',bad:'La comunicación jurídica clara exige orden, fuentes y respuesta al problema.'},
  {module:4,q:'¿Qué diferencia un resumen normativo de una copia extensa de la norma?',o:['El resumen identifica la norma, sintetiza su contenido y conserva cita y fuente.','El resumen elimina toda referencia.','El resumen cambia el sentido de la norma para hacerlo más breve.','El resumen solo incluye opiniones personales.'],a:0,ok:'Correcto: resumir implica sintetizar sin perder identificación ni trazabilidad.',bad:'Un resumen normativo debe conservar fidelidad, fuente e identificación.'},
  {module:4,q:'Al citar una sentencia, ¿cuál información es más completa?',o:['“Sentencia sobre datos personales”.','Corte, sala si aplica, radicado o número, fecha, magistrado ponente cuando aplique y enlace oficial.','Solo el enlace corto.','El nombre del archivo descargado.'],a:1,ok:'Correcto: esos datos permiten identificar y recuperar la providencia.',bad:'La cita debe ser completa y verificable, no solo descriptiva.'},
  {module:4,q:'Una cita textual se modifica para mejorar redacción. ¿Qué práctica ética corresponde?',o:['Modificarla sin avisar.','Indicar la intervención cuando sea permitida y no alterar el sentido.','Eliminar comillas para que parezca paráfrasis.','Atribuirla a otra fuente más conocida.'],a:1,ok:'Correcto: toda intervención debe ser transparente y respetar el sentido original.',bad:'La ética académica exige fidelidad, atribución y transparencia.'},
  {module:4,q:'¿Cuál versión comunica mejor una conclusión jurídica?',o:['“Creo que sí porque me parece justo”.','“Con base en la fuente verificada y los hechos descritos, la solicitud es procedente por las siguientes razones…”.','“La respuesta está en el enlace”.','“Depende, pero no revisé la norma”.'],a:1,ok:'Correcto: la conclusión debe conectar fuente, hechos y razón jurídica.',bad:'La conclusión jurídica debe ser argumentada, no meramente opinativa.'},
  {module:4,q:'En un documento para usuarios no expertos, ¿qué lenguaje conviene usar?',o:['Técnico innecesario y frases extensas para mostrar dominio.','Claro, preciso, sin sacrificar exactitud jurídica ni fuentes.','Coloquial sin referencias.','Ambiguo para evitar comprometerse.'],a:1,ok:'Correcto: claridad y precisión pueden coexistir en comunicación jurídica.',bad:'El lenguaje jurídico debe ser comprensible, exacto y verificable.'},
  {module:4,q:'¿Qué elemento ayuda a evitar plagio en un documento jurídico digital?',o:['Diferenciar ideas propias, paráfrasis y citas, con atribución completa.','Cambiar algunas palabras sin citar.','Ocultar los enlaces consultados.','Usar fragmentos ajenos si son de internet.'],a:0,ok:'Correcto: atribución y diferenciación protegen la integridad académica.',bad:'Usar información digital también exige citar y distinguir autoría.'},
  {module:4,q:'Un estudiante incluye enlaces al final, pero no los conecta con el análisis. ¿Qué mejora debe hacer?',o:['Explicar qué fuente respalda cada afirmación relevante.','Eliminar todos los enlaces.','Dejar los enlaces sin revisar.','Agregar más enlaces aunque no los use.'],a:0,ok:'Correcto: las fuentes deben integrarse al razonamiento jurídico.',bad:'No basta acumular enlaces; hay que mostrar su función en el argumento.'},
  {module:4,q:'¿Cuál criterio mejora la presentación final de un documento jurídico?',o:['Títulos claros, numeración, párrafos breves, citas verificables y conclusión explícita.','Un bloque de texto sin divisiones.','Imágenes decorativas sin función.','Ausencia de fecha y fuente.'],a:0,ok:'Correcto: la forma también ayuda a la comprensión y verificación.',bad:'La presentación jurídica debe facilitar lectura, revisión y decisión.'},
  {module:4,q:'Para cerrar un caso de alfabetización jurídica digital, ¿qué evidencia final es más sólida?',o:['Documento claro con problema, fuentes oficiales verificadas, análisis propio, citas completas y fecha de consulta.','Opinión sin soporte.','Capturas sin explicación.','Texto copiado de varias páginas sin referencias.'],a:0,ok:'Correcto: esa evidencia integra claridad, ética y verificabilidad.',bad:'El cierre debe demostrar comprensión, fuente oficial, análisis y citación ética.'}
];

function defaultState(){
  return {diagnostic:null,resources:{},grades:{},attempts:{},forum:[],notificationsRead:false,lastSection:'inicio'};
}
function storageStatus(){
  try{
    const testKey=`${STORAGE_KEY}_test`;
    localStorage.setItem(testKey,'1');
    localStorage.removeItem(testKey);
    return {available:true,error:null};
  }catch(error){
    return {available:false,error};
  }
}
const storageInfo=storageStatus();
let memoryState=null;
function loadState(){
  if(!storageInfo.available)return defaultState();
  try {
    const raw=localStorage.getItem(STORAGE_KEY)||LEGACY_STORAGE_KEYS.map(key=>localStorage.getItem(key)).find(Boolean)||'{}';
    return {...defaultState(),...JSON.parse(raw)};
  }
  catch(e){ return defaultState(); }
}
let appState=loadState();
function saveState(){
  if(!storageInfo.available){memoryState=JSON.parse(JSON.stringify(appState));return false;}
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(appState));return true;}
  catch(error){storageInfo.available=false;memoryState=JSON.parse(JSON.stringify(appState));showStorageWarning();return false;}
}
function clearStoredState(){
  if(storageInfo.available){
    try{[STORAGE_KEY,...LEGACY_STORAGE_KEYS].forEach(key=>localStorage.removeItem(key));}catch(error){storageInfo.available=false;}
  }
  memoryState=null;
}
function showStorageWarning(){
  if(storageInfo.available||document.getElementById('storageWarning'))return;
  const warning=document.createElement('div');
  warning.id='storageWarning';
  warning.className='storage-warning';
  warning.setAttribute('role','status');
  warning.innerHTML='<strong>Aviso de guardado local:</strong> El navegador no permite guardar el progreso en este modo. Puedes utilizar la herramienta, pero tus respuestas podrían no conservarse al cerrar la ventana.';
  const main=document.querySelector('.main-content')||document.body;
  main.prepend(warning);
}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));}
function resourceKey(moduleNumber,index){return `m${moduleNumber}r${index}`;}
function totalResources(){return courseModules.reduce((sum,m)=>sum+m.resources.length,0);}
function completedResources(moduleNumber){
  const module=courseModules.find(m=>m.number===moduleNumber);
  return module.resources.filter((r,i)=>appState.resources[resourceKey(moduleNumber,i)]?.completed).length;
}
function moduleGrade(moduleNumber){return Number(appState.grades[moduleNumber]||0);}
function moduleAssessmentDone(moduleNumber){return Number(appState.attempts[moduleNumber]||0)>0;}
function moduleComplete(moduleNumber){
  const module=courseModules.find(m=>m.number===moduleNumber);
  return completedResources(moduleNumber)===module.resources.length && moduleAssessmentDone(moduleNumber);
}
function completedModules(){return courseModules.filter(m=>moduleComplete(m.number)).length;}
function averageGrade(){
  const grades=courseModules.map(m=>moduleGrade(m.number)).filter(n=>n>0);
  return grades.length?Math.round(grades.reduce((a,b)=>a+b,0)/grades.length):0;
}
function overallProgress(){
  return Math.round((Object.values(appState.resources).filter(r=>r.completed).length/totalResources())*100);
}
function recommendationText(){
  if(!appState.diagnostic)return 'Realiza la orientación inicial para recibir una recomendación.';
  const lowest=appState.diagnostic.byModule.slice().sort((a,b)=>a.score-b.score)[0];
  const module=courseModules.find(m=>m.number===lowest.module);
  if(lowest.score===100)return 'Ruta sugerida: comenzar por el Módulo 1 y avanzar en orden por toda la ruta formativa de LEXIA.';
  return `Ruta sugerida: comenzar por el Módulo ${module.number}: ${module.title}. Este módulo aparece como prioridad de refuerzo inicial; después continúa en orden.`;
}

function showSection(id,focus=true){
  document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active-section',s.id===id));
  document.querySelectorAll('.menu-item').forEach(i=>{const active=i.dataset.section===id;i.classList.toggle('active',active);if(active)i.setAttribute('aria-current','page');else i.removeAttribute('aria-current');});
  closeSidebar();
  appState.lastSection=id;saveState();
  if(focus){document.getElementById('contenidoPrincipal').focus({preventScroll:true});window.scrollTo({top:0,behavior:'smooth'});}
}
function closeSidebar(){
  document.getElementById('sidebar').classList.remove('open');
  document.body.classList.remove('menu-open');
  document.getElementById('sidebarBackdrop').classList.remove('open');
  document.getElementById('toggleSidebar').setAttribute('aria-expanded','false');
  if(window.matchMedia('(max-width: 920px)').matches)document.getElementById('sidebar').setAttribute('aria-hidden','true');
}
function toggleSidebar(){
  const open=document.getElementById('sidebar').classList.toggle('open');
  document.body.classList.toggle('menu-open',open);
  document.getElementById('sidebarBackdrop').classList.toggle('open',open);
  document.getElementById('toggleSidebar').setAttribute('aria-expanded',String(open));
  document.getElementById('sidebar').setAttribute('aria-hidden',String(!open));
  if(open)document.querySelector('.menu-item.active')?.focus();
}

function renderDiagnostic(){
  const root=document.getElementById('diagnosticForm');
  root.innerHTML=diagnosticQuestions.map((q,i)=>`<article class="quiz-card"><fieldset><legend>${i+1}. ${esc(q.q)}</legend>${q.o.map((o,j)=>`<label><input type="radio" name="diagnostic-${i}" value="${j}"> ${esc(o)}</label>`).join('')}</fieldset></article>`).join('')+`<button class="primary-btn diagnostic-submit" id="submitDiagnostic">Obtener ruta sugerida</button>`;
  document.getElementById('submitDiagnostic').addEventListener('click',submitDiagnostic);
  const result=document.getElementById('diagnosticResult');
  if(appState.diagnostic)result.innerHTML=`<h3>Ruta sugerida guardada</h3><p>${esc(recommendationText())}</p><button class="secondary-btn" data-go-module="${appState.diagnostic.recommended}">Ir al módulo recomendado</button>`;
  attachGoModuleEvents();
}
function submitDiagnostic(){
  const answers=diagnosticQuestions.map((q,i)=>document.querySelector(`input[name="diagnostic-${i}"]:checked`));
  if(answers.some(a=>!a)){document.getElementById('diagnosticResult').innerHTML='<p class="feedback-error">Responde todas las preguntas antes de continuar.</p>';return;}
  let correct=0;
  const byModule=courseModules.map(m=>({module:m.number,correct:0,total:0,score:0}));
  answers.forEach((input,i)=>{const q=diagnosticQuestions[i],entry=byModule.find(x=>x.module===q.module);entry.total++;if(Number(input.value)===q.a){correct++;entry.correct++;}});
  byModule.forEach(x=>x.score=x.total?Math.round(x.correct/x.total*100):100);
  const recommended=byModule.slice().sort((a,b)=>a.score-b.score)[0].module;
  appState.diagnostic={score:Math.round(correct/diagnosticQuestions.length*100),byModule,recommended,date:new Date().toISOString()};
  saveState();renderDiagnostic();renderAllDynamic();
}

function renderModules(){
  const tabs=document.getElementById('moduleTabs');
  tabs.innerHTML=courseModules.map((m,i)=>{const completed=completedResources(m.number),activityPercent=Math.round(completed/m.resources.length*100),grade=moduleGrade(m.number);return `<button id="module-tab-${m.number}" role="tab" aria-controls="module-${m.number}" aria-selected="${i===0}" tabindex="${i===0?'0':'-1'}" class="module-tab module-tab-${m.number} ${i===0?'active':''}" data-module-tab="${m.number}"><span class="module-tab-number">${m.number}</span><span>Módulo ${m.number}</span><small>${esc(m.title)}</small><span class="status-dot ${moduleComplete(m.number)?'done':''}">${moduleComplete(m.number)?'Finalizado':`${completed}/${m.resources.length}`}</span><span class="module-tab-progress"><span style="width:${activityPercent}%"></span></span></button>`}).join('');
  document.getElementById('modulePanels').innerHTML=courseModules.map((m,i)=>{const completed=completedResources(m.number),activityPercent=Math.round(completed/m.resources.length*100),grade=moduleGrade(m.number),assessmentDone=moduleAssessmentDone(m.number),panelProgress=activityPercent;return `<article class="module-panel module-panel-${m.number} ${i===0?'active':''}" id="module-${m.number}" role="tabpanel" aria-labelledby="module-tab-${m.number}" ${i===0?'':'hidden'}>
    <div class="module-visual-grid"><div class="module-panel-main">
      <div class="module-panel-header"><div class="module-title-wrap"><div class="module-number-mark">${m.icon}</div><div><div class="module-kicker">Módulo ${m.number} · Ruta de aprendizaje</div><h3>${esc(m.title)}</h3><p><strong>Temas:</strong> ${esc(m.themes)}</p></div></div><span class="priority-badge ${m.priorityClass}">${esc(m.priority)}</span></div>
      <div class="module-progress-hero"><div><span>Avance por actividades</span><strong>${panelProgress}%</strong></div><div class="bar"><span style="width:${panelProgress}%"></span></div><small>${completed}/${m.resources.length} actividades · Autoevaluación ${assessmentDone?'realizada':'pendiente'}${assessmentDone?` · mejor resultado ${grade}%`:''}</small></div>
      <div class="module-lexia-callout"><img src="${m.miniImage}" alt=""><div><span class="mini-chip">Lexia te explica</span><strong>${esc(m.tipTitle)}</strong><p>${esc(m.tipText)}</p></div></div>
      <div class="objective-box"><strong>Objetivo de aprendizaje</strong><p>${esc(m.objective)}</p></div>
      <div class="detail-grid"><div class="detail-box"><strong>Contenidos centrales</strong><ul>${m.contents.map(c=>`<li>${esc(c)}</li>`).join('')}</ul></div><div class="detail-box"><strong>Actividades prácticas</strong><ul>${m.activities.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div></div>
    </div><div class="module-visual-aside"><div class="module-illustration"><span class="module-image-badge">Módulo ${m.number}</span><img src="${m.moduleImage}" alt="Ilustración del módulo ${m.number}"></div><div class="module-score"><strong>${completed}/${m.resources.length}</strong><span>actividades completas</span><strong>${assessmentDone?'Sí':'No'}</strong><span>autoevaluación realizada</span></div></div></div>
    <div class="module-resource-list">${m.resources.map((r,index)=>resourceCompact(m,r,index)).join('')}</div>
    <button class="secondary-btn go-evaluation" data-evaluation-module="${m.number}">Realizar autoevaluación del módulo</button>
  </article>`}).join('');
  tabs.querySelectorAll('[data-module-tab]').forEach(t=>t.addEventListener('click',()=>showModule(Number(t.dataset.moduleTab))));
  tabs.addEventListener('keydown',handleModuleTabKeys);
  document.querySelectorAll('.open-activity').forEach(b=>b.addEventListener('click',()=>openActivity(Number(b.dataset.module),Number(b.dataset.resource))));
  document.querySelectorAll('.go-evaluation').forEach(b=>b.addEventListener('click',()=>{showSection('evaluacion');const card=document.getElementById(`evaluation-module-${b.dataset.evaluationModule}`);card?.querySelector('details')?.setAttribute('open','');card?.scrollIntoView({behavior:'smooth'});}));
}
function showModule(number){
  document.querySelectorAll('.module-tab').forEach(t=>{const active=Number(t.dataset.moduleTab)===number;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
  document.querySelectorAll('.module-panel').forEach(p=>{const active=p.id===`module-${number}`;p.classList.toggle('active',active);p.hidden=!active;});
}
function handleModuleTabKeys(event){
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  const tabs=[...document.querySelectorAll('.module-tab')],current=tabs.indexOf(document.activeElement);
  if(current<0)return;
  event.preventDefault();
  let next=event.key==='Home'?0:event.key==='End'?tabs.length-1:event.key==='ArrowRight'?(current+1)%tabs.length:(current-1+tabs.length)%tabs.length;
  tabs[next].focus();showModule(Number(tabs[next].dataset.moduleTab));
}
function resourceCompact(module,r,index){
  const done=Boolean(appState.resources[resourceKey(module.number,index)]?.completed);
  const type=(r.type||'Recurso').toLowerCase();
  const icon=type.includes('video')?'🎬':type.includes('infograf')?'🧠':type.includes('tutorial')||type.includes('guía')?'🧭':type.includes('situación')||type.includes('caso')?'⚖️':type.includes('plantilla')||type.includes('matriz')?'📋':type.includes('evaluación')||type.includes('autoevaluación')?'✅':type.includes('ejercicio')?'✍️':'📌';
  const difficulty=index===0?'Inicial':index>=module.resources.length-1?'Reto':'Práctica';
  const minutes=type.includes('video')?'5 min':type.includes('misión')||type.includes('situación')||type.includes('caso')?'25 min':type.includes('plantilla')||type.includes('matriz')?'20 min':'15 min';
  return `<article class="resource-row premium-resource ${done?'completed':''}"><div class="resource-icon" aria-hidden="true">${icon}</div><div class="resource-copy"><div class="resource-meta"><span class="resource-number">Recurso ${index+1}</span><span class="type">${esc(r.type)}</span><span>${minutes}</span><span>${difficulty}</span></div><h4>${esc(r.title)}</h4><p>${esc(r.description)}</p></div><div class="resource-action-zone"><span class="resource-state ${done?'done':'pending'}">${done?'Completado':'Pendiente'}</span><button class="open-activity ${done?'done':''}" data-module="${module.number}" data-resource="${index}">${done?'Revisar recurso':'Abrir actividad'}</button></div></article>`;
}

function renderResources(filter='all'){
  const modules=filter==='all'?courseModules:courseModules.filter(m=>m.number===Number(filter));
  document.getElementById('resourceAccordion').innerHTML=modules.map(m=>`<article class="resource-group"><h3>Módulo ${m.number}. ${esc(m.title)}</h3><p>${completedResources(m.number)} de ${m.resources.length} completadas</p><div class="resource-mini-grid">${m.resources.map((r,i)=>resourceCompact(m,r,i)).join('')}</div></article>`).join('');
  document.querySelectorAll('#resourceAccordion .open-activity').forEach(b=>b.addEventListener('click',()=>openActivity(Number(b.dataset.module),Number(b.dataset.resource))));
}
function activityPrompt(resource){
  const type=resource.type.toLowerCase();
  if(type.includes('video')||type.includes('presentación'))return 'Escribe tres ideas principales que debería comunicar este recurso audiovisual.';
  if(type.includes('guía')||type.includes('tutorial'))return 'Describe cómo aplicarías los pasos de esta guía en una búsqueda o caso real.';
  if(type.includes('tabla')||type.includes('matriz')||type.includes('plantilla'))return 'Registra un ejemplo concreto que incluirías en la tabla o matriz.';
  if(type.includes('situación')||type.includes('caso'))return 'Propón una decisión argumentada para el caso y menciona la fuente que verificarías.';
  if(type.includes('ejercicio')||type.includes('actividad'))return 'Resuelve la práctica con una respuesta breve y justifica el criterio utilizado.';
  return 'Resume el aporte de este recurso y explica cómo lo usarías.';
}
function openIntroVideo(){
  const key=resourceKey(1,0),saved=appState.resources[key]||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','video-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="course-video-activity"><header class="video-activity-heading"><div><span class="module-label">Video introductorio · 4:19 min</span><h2 id="activityDialogTitle">Ecosistema de fuentes jurídicas oficiales colombianas</h2><p>Lexia presenta las principales fuentes normativas y jurisprudenciales y una ruta de verificación antes de utilizar información jurídica.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía del video"></header><div class="video-frame"><video id="courseIntroVideo" controls preload="metadata" poster="assets/videos/ecosistema-fuentes-poster.png"><source src="assets/videos/ecosistema-fuentes-juridicas.mp4" type="video/mp4"><track kind="subtitles" src="assets/videos/ecosistema-fuentes-juridicas.vtt" srclang="es" label="Español" default>Tu navegador no puede reproducir este video.</video></div><div class="video-completion"><div><strong id="videoWatchProgress">${saved.completed?'Video completado':'Visualización: 0%'}</strong><div class="bar"><span id="videoWatchBar" style="width:${saved.completed?'100':'0'}%"></span></div><small>Observa al menos el 80% para habilitar la finalización.</small></div><button type="button" class="primary-btn compact" id="completeIntroVideo" ${saved.completed?'disabled':''}>${saved.completed?'Actividad completada ✓':'Marcar como completado'}</button></div><p id="videoActivityFeedback" role="status">${saved.completed?'Esta actividad ya está registrada en tu progreso.':''}</p></div>`;
  const dialog=document.getElementById('activityDialog'),video=document.getElementById('courseIntroVideo'),button=document.getElementById('completeIntroVideo');
  let maxProgress=saved.completed?1:0;
  video.addEventListener('timeupdate',()=>{
    if(!video.duration)return;
    maxProgress=Math.max(maxProgress,video.currentTime/video.duration);
    const percentage=Math.min(100,Math.round(maxProgress*100));
    document.getElementById('videoWatchProgress').textContent=`Visualización: ${percentage}%`;
    document.getElementById('videoWatchBar').style.width=`${percentage}%`;
    if(percentage>=80&&!saved.completed){button.classList.add('ready');document.getElementById('videoActivityFeedback').textContent='Ya puedes registrar la actividad como completada.';}
  });
  button.addEventListener('click',()=>{
    if(maxProgress<.8){document.getElementById('videoActivityFeedback').textContent='Observa al menos el 80% del video antes de finalizar.';return;}
    appState.resources[key]={response:'Video introductorio sobre fuentes jurídicas oficiales completado.',completed:true,watchedPercentage:Math.round(maxProgress*100),updated:new Date().toISOString(),video:'ecosistema-fuentes-v1'};saveState();
    button.disabled=true;button.textContent='Actividad completada ✓';document.getElementById('videoActivityFeedback').textContent='El video quedó registrado en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);},800);
  });
  dialog.showModal();
}
const suinTutorialSteps=[
  {
    eyebrow:'Paso 1 · Acceso seguro',
    title:'Ingresa al portal oficial',
    instruction:'Comprueba la dirección antes de iniciar. Una consulta jurídica rigurosa empieza en una fuente institucional.',
    content:`<div class="suin-browser"><div class="suin-browser-bar"><span></span><span></span><span></span><div class="suin-address">🔒 https://www.suin-juriscol.gov.co/</div></div><div class="suin-browser-body"><div class="suin-screen-title">Sistema Único de Información Normativa</div><p>Consulta normas y documentos jurídicos del ordenamiento colombiano.</p><button type="button" class="suin-hotspot" data-tip="El candado y el dominio oficial ayudan a reconocer que estás en el sitio correcto.">1</button></div></div><div class="suin-tip" role="status">Pulsa el punto <strong>1</strong> para descubrir qué debes verificar.</div><a class="suin-official-link" href="https://www.suin-juriscol.gov.co/" target="_blank" rel="noopener noreferrer">Abrir SUIN-Juriscol oficial <span class="sr-only">(abre en una pestaña nueva)</span> ↗</a>`
  },
  {
    eyebrow:'Paso 2 · Estrategia',
    title:'Elige cómo realizarás la búsqueda',
    instruction:'La mejor opción depende de los datos que ya conoces.',
    content:`<div class="suin-choice-grid" role="group" aria-label="Estrategias de búsqueda"><button type="button" class="suin-choice" data-strategy="Número y año"><strong>🔢 Número y año</strong><span>Úsala cuando conoces la identificación exacta.</span></button><button type="button" class="suin-choice" data-strategy="Palabras clave"><strong>🔎 Palabras clave</strong><span>Úsala cuando conoces el asunto, pero no la norma.</span></button><button type="button" class="suin-choice" data-strategy="Tipo y entidad"><strong>🏛️ Tipo y entidad</strong><span>Úsala para explorar normas de una autoridad.</span></button></div><div class="suin-tip" id="strategyFeedback" role="status">Selecciona una estrategia para ver cuándo conviene utilizarla.</div>`
  },
  {
    eyebrow:'Paso 3 · Datos disponibles',
    title:'Define qué información conoces',
    instruction:'No necesitas completar todos los campos. Selecciona los datos que realmente posees.',
    content:`<div class="suin-known-data" role="group" aria-label="Datos conocidos"><label><input type="checkbox" value="Tipo de norma"> Tipo de norma</label><label><input type="checkbox" value="Número"> Número</label><label><input type="checkbox" value="Año"> Año</label><label><input type="checkbox" value="Tema"> Tema</label><label><input type="checkbox" value="Entidad"> Entidad emisora</label></div><div class="suin-tip" id="knownDataFeedback" role="status">Marca al menos un dato. Cuantos más datos confiables tengas, más precisa será la consulta.</div>`
  },
  {
    eyebrow:'Paso 4 · Simulación',
    title:'Completa los campos de búsqueda',
    instruction:'Practica con la Ley 1581 de 2012, relacionada con la protección de datos personales.',
    content:`<div class="suin-search-form"><label>Tipo de norma<select id="suinType"><option value="">Selecciona</option><option value="ley">Ley</option><option value="decreto">Decreto</option><option value="resolucion">Resolución</option></select></label><label>Número<input id="suinNumber" inputmode="numeric" placeholder="Ej.: 1581"></label><label>Año<input id="suinYear" inputmode="numeric" placeholder="Ej.: 2012"></label><label class="wide">Palabras clave<input id="suinKeywords" placeholder="Ej.: protección de datos personales"></label><button type="button" class="primary-btn compact" id="testSuinSearch">Probar búsqueda</button></div><div class="suin-tip" id="searchSimulationFeedback" role="status">Completa los datos y prueba tu búsqueda.</div>`
  },
  {
    eyebrow:'Paso 5 · Precisión',
    title:'Aplica filtros sin cerrar demasiado la búsqueda',
    instruction:'Los filtros reducen resultados. Actívalos progresivamente y conserva solo los que aportan precisión.',
    content:`<div class="suin-filter-demo"><button type="button" class="suin-filter" aria-pressed="false">Tipo: Ley</button><button type="button" class="suin-filter" aria-pressed="false">Año: 2012</button><button type="button" class="suin-filter" aria-pressed="false">Entidad: Congreso</button><button type="button" class="suin-filter" aria-pressed="false">Sector: Tecnologías</button></div><div class="suin-results-counter"><strong id="filterResultCount">128 resultados estimados</strong><span>Activa filtros y observa cómo mejora la precisión.</span></div><div class="suin-tip">Consejo de Lexia: si obtienes cero resultados, retira primero el filtro menos seguro.</div>`
  },
  {
    eyebrow:'Paso 6 · Selección',
    title:'Identifica el resultado correcto',
    instruction:'No elijas únicamente por una coincidencia de palabras. Compara tipo, número, año, título y autoridad.',
    content:`<div class="suin-result-options"><button type="button" class="suin-result-card" data-correct="false"><span>Documento relacionado</span><strong>Decreto 1377 de 2013</strong><small>Reglamentación parcial sobre datos personales</small></button><button type="button" class="suin-result-card" data-correct="true"><span>Resultado principal</span><strong>Ley 1581 de 2012</strong><small>Disposiciones generales para la protección de datos personales</small></button><button type="button" class="suin-result-card" data-correct="false"><span>Documento temático</span><strong>Concepto sobre tratamiento de datos</strong><small>Documento orientador posterior</small></button></div><div class="suin-tip" id="resultChoiceFeedback" role="status">Selecciona el documento que corresponde exactamente a la búsqueda.</div>`
  },
  {
    eyebrow:'Paso 7 · Registro',
    title:'Abre la norma y registra sus datos',
    instruction:'Antes de usarla, registra la identificación, el enlace, la fecha de consulta y la información disponible sobre afectaciones. La verificación detallada de vigencia se desarrolla en el Módulo 2.',
    content:`<div class="suin-verify-layout"><div class="suin-document"><span>Ley 1581 de 2012</span><h3>Protección de datos personales</h3><button type="button" class="suin-disclosure" aria-expanded="false">Identificación <span>＋</span></button><div class="suin-disclosure-panel"><p>Tipo, número, fecha, autoridad emisora y título oficial.</p></div><button type="button" class="suin-disclosure" aria-expanded="false">Información sobre afectaciones <span>＋</span></button><div class="suin-disclosure-panel"><p>Registra si el portal muestra modificaciones, reglamentaciones, derogatorias o concordancias disponibles. El análisis detallado se trabaja en el Módulo 2.</p></div><button type="button" class="suin-disclosure" aria-expanded="false">Datos para citar <span>＋</span></button><div class="suin-disclosure-panel"><p>Conserva la identificación completa, el enlace oficial y la fecha en que realizaste la consulta.</p></div></div><div class="suin-final-check"><h3>Reto final</h3><label><input type="checkbox" class="suin-final-item"> Confirmé que la fuente es oficial.</label><label><input type="checkbox" class="suin-final-item"> Verifiqué número y año.</label><label><input type="checkbox" class="suin-final-item"> Registré información disponible sobre afectaciones.</label><label><input type="checkbox" class="suin-final-item"> Registré enlace y fecha de consulta.</label><p class="suin-tip">Nota de Lexia: este tutorial te ayuda a localizar y registrar la norma; la verificación detallada de vigencia se desarrolla en el Módulo 2.</p><button type="button" class="primary-btn compact" id="completeSuinTutorial">Comprobar y finalizar</button><p id="suinFinalFeedback" role="status"></p></div></div>`
  }
];
let suinCurrentStep=0;
function openSuinTutorial(){
  suinCurrentStep=0;
  document.getElementById('activityDialog').classList.add('suin-dialog');
  renderSuinTutorial();
  document.getElementById('activityDialog').showModal();
}
function renderSuinTutorial(){
  const step=suinTutorialSteps[suinCurrentStep],percent=Math.round((suinCurrentStep+1)/suinTutorialSteps.length*100);
  document.getElementById('activityDialogContent').innerHTML=`<div class="suin-infographic"><header class="suin-hero"><div><span class="module-label">Tutorial interactivo</span><p class="suin-eyebrow">${step.eyebrow}</p><h2 id="activityDialogTitle">${step.title}</h2><p>${step.instruction}</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de la actividad"></header><div class="suin-progress" role="progressbar" aria-label="Progreso del tutorial" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div><nav class="suin-step-dots" aria-label="Pasos del tutorial">${suinTutorialSteps.map((item,index)=>`<button type="button" data-suin-step="${index}" class="${index===suinCurrentStep?'active':''} ${index<suinCurrentStep?'visited':''}" aria-label="Ir al paso ${index+1}" aria-current="${index===suinCurrentStep?'step':'false'}">${index+1}</button>`).join('')}</nav><section class="suin-stage">${step.content}</section><footer class="suin-navigation"><button type="button" class="secondary-btn compact" id="suinPrevious" ${suinCurrentStep===0?'disabled':''}>← Anterior</button><span>Paso ${suinCurrentStep+1} de ${suinTutorialSteps.length}</span><button type="button" class="primary-btn compact" id="suinNext" ${suinCurrentStep===suinTutorialSteps.length-1?'disabled':''}>Siguiente →</button></footer></div>`;
  attachSuinInteractions();
}
function attachSuinInteractions(){
  document.getElementById('suinPrevious').addEventListener('click',()=>{if(suinCurrentStep>0){suinCurrentStep--;renderSuinTutorial();}});
  document.getElementById('suinNext').addEventListener('click',()=>{if(suinCurrentStep<suinTutorialSteps.length-1){suinCurrentStep++;renderSuinTutorial();}});
  document.querySelectorAll('[data-suin-step]').forEach(button=>button.addEventListener('click',()=>{suinCurrentStep=Number(button.dataset.suinStep);renderSuinTutorial();}));
  document.querySelectorAll('.suin-hotspot').forEach(button=>button.addEventListener('click',()=>button.closest('.suin-stage').querySelector('.suin-tip').innerHTML=`<strong>Verificación:</strong> ${esc(button.dataset.tip)}`));
  document.querySelectorAll('.suin-choice').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.suin-choice').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');document.getElementById('strategyFeedback').textContent=`Elegiste “${button.dataset.strategy}”. Buena estrategia cuando cuentas con esos datos.`;}));
  document.querySelectorAll('.suin-known-data input').forEach(input=>input.addEventListener('change',()=>{const chosen=[...document.querySelectorAll('.suin-known-data input:checked')].map(item=>item.value);document.getElementById('knownDataFeedback').textContent=chosen.length?`Tu búsqueda utilizará: ${chosen.join(', ')}.`:'Marca al menos un dato para construir tu estrategia.';}));
  document.getElementById('testSuinSearch')?.addEventListener('click',testSuinSearch);
  document.querySelectorAll('.suin-filter').forEach(button=>button.addEventListener('click',()=>{const pressed=button.getAttribute('aria-pressed')==='true';button.setAttribute('aria-pressed',String(!pressed));button.classList.toggle('active',!pressed);const count=document.querySelectorAll('.suin-filter.active').length;document.getElementById('filterResultCount').textContent=`${[128,42,12,4,1][count]} resultado${count===4?'':'s'} estimado${count===4?'':'s'}`;}));
  document.querySelectorAll('.suin-result-card').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.suin-result-card').forEach(item=>item.classList.remove('correct','incorrect'));const correct=button.dataset.correct==='true';button.classList.add(correct?'correct':'incorrect');document.getElementById('resultChoiceFeedback').textContent=correct?'¡Correcto! Coinciden tipo, número, año y tema.':'Este documento está relacionado, pero no corresponde exactamente a la norma solicitada.';}));
  document.querySelectorAll('.suin-disclosure').forEach(button=>button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));button.nextElementSibling.classList.toggle('open',!expanded);button.querySelector('span').textContent=expanded?'＋':'−';}));
  document.getElementById('completeSuinTutorial')?.addEventListener('click',completeSuinTutorial);
}
function testSuinSearch(){
  const type=document.getElementById('suinType').value,number=document.getElementById('suinNumber').value.trim(),year=document.getElementById('suinYear').value.trim(),keywords=document.getElementById('suinKeywords').value.toLowerCase(),feedback=document.getElementById('searchSimulationFeedback');
  const correct=type==='ley'&&number==='1581'&&year==='2012'&&(keywords.includes('dato')||keywords.includes('protección'));
  feedback.className=`suin-tip ${correct?'success':'error'}`;
  feedback.textContent=correct?'¡Búsqueda bien formulada! Los datos identifican la norma y el tema con precisión.':'Revisa los campos: Ley, número 1581, año 2012 y una palabra clave relacionada con datos personales.';
}
function completeSuinTutorial(){
  const checks=[...document.querySelectorAll('.suin-final-item')],feedback=document.getElementById('suinFinalFeedback');
  if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Completa los cuatro puntos de registro antes de finalizar.';return;}
  const key=resourceKey(1,1);
  appState.resources[key]={response:'Tutorial interactivo de búsqueda normativa en SUIN-Juriscol completado.',completed:true,updated:new Date().toISOString(),tutorial:'suin-v1'};saveState();
  feedback.className='feedback-success';feedback.textContent='¡Excelente! Completaste el tutorial y la actividad quedó registrada en tu progreso.';
  document.getElementById('completeSuinTutorial').disabled=true;
  setTimeout(()=>{document.getElementById('activityDialog').close();document.getElementById('activityDialog').classList.remove('suin-dialog');renderAllDynamic();showSection(appState.lastSection||'modulos',false);},900);
}
const jurisprudenceTutorialSteps=[
  {
    eyebrow:'Paso 1 · Problema jurídico',
    title:'Convierte el caso en una pregunta investigable',
    instruction:'Una búsqueda jurisprudencial precisa comienza con hechos, derecho involucrado y controversia.',
    content:`<div class="jur-case"><div class="jur-case-icon">⚖️</div><div><span>Caso de práctica</span><h3>Tratamiento no autorizado de datos personales</h3><p>Una persona solicita eliminar información personal publicada sin autorización y considera vulnerado su derecho al habeas data.</p></div></div><div class="jur-question-builder"><p><strong>Ordena mentalmente los componentes:</strong></p><button type="button" class="jur-term" data-term="derecho al habeas data">Derecho: habeas data</button><button type="button" class="jur-term" data-term="tratamiento sin autorización">Hecho: tratamiento sin autorización</button><button type="button" class="jur-term" data-term="protección constitucional">Finalidad: protección constitucional</button></div><div class="suin-tip" id="jurQuestionFeedback" role="status">Selecciona los tres componentes para construir la pregunta jurídica.</div>`
  },
  {
    eyebrow:'Paso 2 · Corporación',
    title:'Selecciona la alta corte adecuada',
    instruction:'Relaciona la naturaleza del problema con la competencia de cada corporación.',
    content:`<div class="jur-court-grid"><button type="button" class="jur-court" data-court="constitutional" data-correct="true"><span>🏛️</span><strong>Corte Constitucional</strong><small>Derechos fundamentales, tutela y control constitucional.</small></button><button type="button" class="jur-court" data-court="supreme" data-correct="false"><span>⚖️</span><strong>Corte Suprema</strong><small>Casación y asuntos de las jurisdicciones ordinarias.</small></button><button type="button" class="jur-court" data-court="state" data-correct="false"><span>🏢</span><strong>Consejo de Estado</strong><small>Controversias administrativas y control de actos estatales.</small></button></div><div class="suin-tip" id="jurCourtFeedback" role="status">¿Cuál corporación desarrolla jurisprudencia de tutela sobre habeas data?</div><div class="jur-official-links"><a href="https://www.corteconstitucional.gov.co/relatoria/" target="_blank" rel="noopener noreferrer">Corte Constitucional ↗</a><a href="https://cortesuprema.gov.co/corte/index.php/jurisprudencia/" target="_blank" rel="noopener noreferrer">Corte Suprema ↗</a><a href="https://www.consejodeestado.gov.co/buscador-de-jurisprudencia2/index.htm" target="_blank" rel="noopener noreferrer">Consejo de Estado ↗</a></div>`
  },
  {
    eyebrow:'Paso 3 · Criterios',
    title:'Elige los datos que pueden orientar la consulta',
    instruction:'Puedes buscar por tema, número de sentencia, radicado, sala, fecha o magistrado ponente.',
    content:`<div class="jur-criteria-grid" role="group" aria-label="Criterios jurisprudenciales"><label><input type="checkbox" value="tema"> 💡 Tema o derecho</label><label><input type="checkbox" value="sentencia"> 📄 Número de sentencia</label><label><input type="checkbox" value="radicado"> 🔢 Radicado</label><label><input type="checkbox" value="sala"> 🏛️ Sala o sección</label><label><input type="checkbox" value="fecha"> 📅 Fecha o año</label><label><input type="checkbox" value="ponente"> 👤 Magistrado ponente</label></div><div class="suin-tip" id="jurCriteriaFeedback" role="status">Para este caso, comienza por tema y derecho fundamental.</div>`
  },
  {
    eyebrow:'Paso 4 · Palabras clave',
    title:'Construye una combinación de búsqueda',
    instruction:'Combina el concepto principal con sinónimos o situaciones relacionadas.',
    content:`<div class="jur-keyword-builder"><div><h3>Conceptos disponibles</h3><div class="jur-keyword-bank"><button type="button" data-word="habeas data">habeas data</button><button type="button" data-word="datos personales">datos personales</button><button type="button" data-word="autorización">autorización</button><button type="button" data-word="rectificación">rectificación</button><button type="button" data-word="eliminación">eliminación</button><button type="button" data-word="redes sociales">redes sociales</button></div></div><div class="jur-query-preview"><span>Tu consulta</span><strong id="jurQueryText">Selecciona entre dos y cuatro conceptos</strong><button type="button" class="secondary-btn compact" id="clearJurKeywords">Limpiar</button></div></div><div class="suin-tip" id="jurKeywordFeedback" role="status">Evita preguntas completas. Usa conceptos jurídicos breves y combinables.</div>`
  },
  {
    eyebrow:'Paso 5 · Buscador simulado',
    title:'Completa una consulta jurisprudencial',
    instruction:'Practica una búsqueda temática en la Relatoría de la Corte Constitucional.',
    content:`<div class="jur-search-panel"><div class="jur-search-heading"><span>Relatoría · Simulación educativa</span><strong>Búsqueda de jurisprudencia</strong></div><div class="jur-search-fields"><label>Corporación<select id="jurSearchCourt"><option value="">Selecciona</option><option value="constitucional">Corte Constitucional</option><option value="suprema">Corte Suprema</option><option value="estado">Consejo de Estado</option></select></label><label>Tema<input id="jurSearchTopic" placeholder="Ej.: habeas data"></label><label>Año<input id="jurSearchYear" inputmode="numeric" placeholder="Ej.: 2020"></label><label>Tipo de providencia<select id="jurSearchType"><option value="">Cualquiera</option><option value="tutela">Tutela</option><option value="constitucionalidad">Constitucionalidad</option><option value="unificacion">Unificación</option></select></label><button type="button" class="primary-btn compact" id="testJurSearch">Ejecutar búsqueda</button></div></div><div class="suin-tip" id="jurSearchFeedback" role="status">Configura una búsqueda sobre habeas data en la Corte Constitucional.</div>`
  },
  {
    eyebrow:'Paso 6 · Filtros',
    title:'Reduce resultados de manera estratégica',
    instruction:'Aplica solo filtros que correspondan a datos conocidos o al alcance de tu investigación.',
    content:`<div class="jur-filter-area"><div class="suin-filter-demo"><button type="button" class="jur-filter" aria-pressed="false">Corporación: Constitucional</button><button type="button" class="jur-filter" aria-pressed="false">Tipo: Tutela</button><button type="button" class="jur-filter" aria-pressed="false">Año: 2020–2025</button><button type="button" class="jur-filter" aria-pressed="false">Tema: Habeas data</button></div><div class="suin-results-counter"><strong id="jurFilterCount">96 resultados estimados</strong><span>Activa filtros hasta obtener un conjunto manejable.</span></div></div><div class="suin-tip">Consejo de Lexia: un filtro muy específico puede ocultar decisiones útiles con vocabulario diferente.</div>`
  },
  {
    eyebrow:'Paso 7 · Resultados',
    title:'Compara pertinencia, no solo coincidencias',
    instruction:'Lee la ficha y determina qué decisión responde mejor al problema jurídico.',
    content:`<div class="jur-result-list"><button type="button" class="jur-result" data-correct="false"><span>C-748 de 2011</span><strong>Control constitucional de proyecto estatutario sobre datos personales</strong><small>Es relevante para el marco normativo, pero no resuelve directamente una tutela individual.</small></button><button type="button" class="jur-result" data-correct="true"><span>T-277 de 2015</span><strong>Habeas data, información personal y contenidos disponibles en internet</strong><small>Analiza derechos fundamentales y medidas de protección en un caso concreto.</small></button><button type="button" class="jur-result" data-correct="false"><span>Documento de doctrina</span><strong>Protección de datos en entornos digitales</strong><small>Puede orientar, pero no es una providencia judicial.</small></button></div><div class="suin-tip" id="jurResultFeedback" role="status">Selecciona la decisión más relacionada con la situación planteada.</div>`
  },
  {
    eyebrow:'Paso 8 · Verificación y registro',
    title:'Comprueba la providencia antes de citarla',
    instruction:'Registra los datos esenciales y confirma que el documento provenga del portal oficial.',
    content:`<div class="suin-verify-layout"><div class="jur-ruling-file"><div class="jur-file-header"><span>Corte Constitucional</span><h3>Sentencia T-277 de 2015</h3><small>Ejemplo didáctico para practicar la lectura de una ficha jurisprudencial.</small></div><button type="button" class="suin-disclosure" aria-expanded="false">Identificación de la providencia <span>＋</span></button><div class="suin-disclosure-panel"><p>Corporación, sala, tipo y número de sentencia, fecha y magistrado ponente.</p></div><button type="button" class="suin-disclosure" aria-expanded="false">Problema jurídico y decisión <span>＋</span></button><div class="suin-disclosure-panel"><p>Identifica la pregunta que resolvió la Corte, las reglas utilizadas y el sentido de la decisión.</p></div><button type="button" class="suin-disclosure" aria-expanded="false">Citación y trazabilidad <span>＋</span></button><div class="suin-disclosure-panel"><p>Registra enlace oficial, fecha de consulta y datos completos para recuperar la providencia.</p></div></div><div class="suin-final-check"><h3>Reto final</h3><label><input type="checkbox" class="jur-final-item"> Elegí la corporación competente.</label><label><input type="checkbox" class="jur-final-item"> Usé palabras clave jurídicas.</label><label><input type="checkbox" class="jur-final-item"> Comparé pertinencia y tipo de documento.</label><label><input type="checkbox" class="jur-final-item"> Registré identificación, enlace y fecha.</label><button type="button" class="primary-btn compact" id="completeJurTutorial">Comprobar y finalizar</button><p id="jurFinalFeedback" role="status"></p></div></div>`
  }
];
let jurisprudenceCurrentStep=0;
let selectedJurKeywords=[];
function openJurisprudenceTutorial(){
  jurisprudenceCurrentStep=0;selectedJurKeywords=[];
  document.getElementById('activityDialog').classList.add('suin-dialog','jur-dialog');
  renderJurisprudenceTutorial();
  document.getElementById('activityDialog').showModal();
}
function renderJurisprudenceTutorial(){
  const step=jurisprudenceTutorialSteps[jurisprudenceCurrentStep],percent=Math.round((jurisprudenceCurrentStep+1)/jurisprudenceTutorialSteps.length*100);
  document.getElementById('activityDialogContent').innerHTML=`<div class="suin-infographic jur-infographic"><header class="suin-hero jur-hero"><div><span class="module-label">Guía paso a paso interactiva</span><p class="suin-eyebrow">${step.eyebrow}</p><h2 id="activityDialogTitle">${step.title}</h2><p>${step.instruction}</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de búsqueda jurisprudencial"></header><div class="suin-progress" role="progressbar" aria-label="Progreso del tutorial jurisprudencial" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div><nav class="suin-step-dots jur-step-dots" aria-label="Pasos del tutorial jurisprudencial">${jurisprudenceTutorialSteps.map((item,index)=>`<button type="button" data-jur-step="${index}" class="${index===jurisprudenceCurrentStep?'active':''} ${index<jurisprudenceCurrentStep?'visited':''}" aria-label="Ir al paso ${index+1}" aria-current="${index===jurisprudenceCurrentStep?'step':'false'}">${index+1}</button>`).join('')}</nav><section class="suin-stage jur-stage">${step.content}</section><footer class="suin-navigation"><button type="button" class="secondary-btn compact" id="jurPrevious" ${jurisprudenceCurrentStep===0?'disabled':''}>← Anterior</button><span>Paso ${jurisprudenceCurrentStep+1} de ${jurisprudenceTutorialSteps.length}</span><button type="button" class="primary-btn compact" id="jurNext" ${jurisprudenceCurrentStep===jurisprudenceTutorialSteps.length-1?'disabled':''}>Siguiente →</button></footer></div>`;
  attachJurisprudenceInteractions();
}
function attachJurisprudenceInteractions(){
  document.getElementById('jurPrevious').addEventListener('click',()=>{if(jurisprudenceCurrentStep>0){jurisprudenceCurrentStep--;renderJurisprudenceTutorial();}});
  document.getElementById('jurNext').addEventListener('click',()=>{if(jurisprudenceCurrentStep<jurisprudenceTutorialSteps.length-1){jurisprudenceCurrentStep++;renderJurisprudenceTutorial();}});
  document.querySelectorAll('[data-jur-step]').forEach(button=>button.addEventListener('click',()=>{jurisprudenceCurrentStep=Number(button.dataset.jurStep);renderJurisprudenceTutorial();}));
  const selectedTerms=[];
  document.querySelectorAll('.jur-term').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('selected');const term=button.dataset.term,index=selectedTerms.indexOf(term);if(index>=0)selectedTerms.splice(index,1);else selectedTerms.push(term);document.getElementById('jurQuestionFeedback').textContent=selectedTerms.length===3?'Pregunta construida: ¿Cómo protege la jurisprudencia constitucional el derecho al habeas data frente al tratamiento de información sin autorización?':`Has seleccionado ${selectedTerms.length} de 3 componentes.`;}));
  document.querySelectorAll('.jur-court').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.jur-court').forEach(item=>item.classList.remove('correct','incorrect'));const correct=button.dataset.correct==='true';button.classList.add(correct?'correct':'incorrect');document.getElementById('jurCourtFeedback').textContent=correct?'¡Correcto! La Corte Constitucional revisa tutelas y desarrolla el alcance de los derechos fundamentales.':'Esa corporación cumple otra función principal. Revisa la naturaleza constitucional del problema.';}));
  document.querySelectorAll('.jur-criteria-grid input').forEach(input=>input.addEventListener('change',()=>{const chosen=[...document.querySelectorAll('.jur-criteria-grid input:checked')].map(item=>item.value);document.getElementById('jurCriteriaFeedback').textContent=chosen.length?`Criterios seleccionados: ${chosen.join(', ')}.`:'Selecciona al menos un criterio de búsqueda.';}));
  document.querySelectorAll('.jur-keyword-bank button').forEach(button=>button.addEventListener('click',()=>{const word=button.dataset.word,index=selectedJurKeywords.indexOf(word);if(index>=0){selectedJurKeywords.splice(index,1);button.classList.remove('selected');}else if(selectedJurKeywords.length<4){selectedJurKeywords.push(word);button.classList.add('selected');}document.getElementById('jurQueryText').textContent=selectedJurKeywords.length?selectedJurKeywords.join(' + '):'Selecciona entre dos y cuatro conceptos';document.getElementById('jurKeywordFeedback').textContent=selectedJurKeywords.length>=2?'La combinación ya puede utilizarse como consulta temática.':'Selecciona al menos dos conceptos relacionados.';}));
  document.getElementById('clearJurKeywords')?.addEventListener('click',()=>{selectedJurKeywords=[];document.querySelectorAll('.jur-keyword-bank button').forEach(button=>button.classList.remove('selected'));document.getElementById('jurQueryText').textContent='Selecciona entre dos y cuatro conceptos';});
  document.getElementById('testJurSearch')?.addEventListener('click',testJurisprudenceSearch);
  document.querySelectorAll('.jur-filter').forEach(button=>button.addEventListener('click',()=>{const pressed=button.getAttribute('aria-pressed')==='true';button.setAttribute('aria-pressed',String(!pressed));button.classList.toggle('active',!pressed);const count=document.querySelectorAll('.jur-filter.active').length;document.getElementById('jurFilterCount').textContent=`${[96,38,14,5,2][count]} resultado${count===4?'':'s'} estimado${count===4?'':'s'}`;}));
  document.querySelectorAll('.jur-result').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.jur-result').forEach(item=>item.classList.remove('correct','incorrect'));const correct=button.dataset.correct==='true';button.classList.add(correct?'correct':'incorrect');document.getElementById('jurResultFeedback').textContent=correct?'¡Correcto! Es una sentencia de tutela directamente relacionada con habeas data e información en internet.':'El documento puede ser útil como contexto, pero no responde tan directamente al problema planteado.';}));
  document.querySelectorAll('.jur-stage .suin-disclosure').forEach(button=>button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));button.nextElementSibling.classList.toggle('open',!expanded);button.querySelector('span').textContent=expanded?'＋':'−';}));
  document.getElementById('completeJurTutorial')?.addEventListener('click',completeJurisprudenceTutorial);
}
function testJurisprudenceSearch(){
  const court=document.getElementById('jurSearchCourt').value,topic=document.getElementById('jurSearchTopic').value.toLowerCase(),type=document.getElementById('jurSearchType').value,feedback=document.getElementById('jurSearchFeedback');
  const correct=court==='constitucional'&&(topic.includes('habeas')||topic.includes('dato'))&&(type===''||type==='tutela');
  feedback.className=`suin-tip ${correct?'success':'error'}`;
  feedback.textContent=correct?'¡Consulta pertinente! La corporación y el tema corresponden al problema jurídico.':'Revisa la consulta: Corte Constitucional, tema habeas data o datos personales y, de ser necesario, providencias de tutela.';
}
function completeJurisprudenceTutorial(){
  const checks=[...document.querySelectorAll('.jur-final-item')],feedback=document.getElementById('jurFinalFeedback');
  if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Completa los cuatro puntos de verificación antes de finalizar.';return;}
  const key=resourceKey(1,2);
  appState.resources[key]={response:'Tutorial interactivo de búsqueda jurisprudencial en altas cortes completado.',completed:true,updated:new Date().toISOString(),tutorial:'jurisprudencia-v1'};saveState();
  feedback.className='feedback-success';feedback.textContent='¡Muy bien! Completaste la búsqueda jurisprudencial y la actividad quedó registrada.';
  document.getElementById('completeJurTutorial').disabled=true;
  setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);},900);
}
const legalMissionStages=[
  {title:'Conoce el caso',short:'Caso'},
  {title:'Formula el problema jurídico',short:'Problema'},
  {title:'Diseña tu plan de búsqueda',short:'Plan'},
  {title:'Registra la norma oficial',short:'Norma'},
  {title:'Registra la sentencia',short:'Sentencia'},
  {title:'Analiza la pertinencia',short:'Análisis'},
  {title:'Construye una decisión argumentada',short:'Decisión'},
  {title:'Revisa la rúbrica y entrega',short:'Entrega'}
];
let legalMissionStep=0;
let legalMissionHints=0;
let legalMissionSaveTimer;
function legalMissionKey(){return resourceKey(1,3);}
function legalMissionData(){
  return appState.resources[legalMissionKey()]?.missionData||{
    relevantFacts:[],right:'',legalQuestion:'',keywords:'',normSource:'SUIN-Juriscol',court:'Corte Constitucional',
    normType:'',normNumber:'',normYear:'',normArticle:'',normUrl:'',normDate:'',
    rulingId:'',rulingCourt:'',rulingJudge:'',rulingUrl:'',rulingDate:'',
    normRelevance:'',rulingRelevance:'',legalRule:'',decision:'',selfScores:{problem:0,strategy:0,norm:0,ruling:0,argument:0,citation:0}
  };
}
function saveLegalMissionDraft(data){
  const previous=appState.resources[legalMissionKey()]||{};
  appState.resources[legalMissionKey()]={...previous,missionData:data,completed:Boolean(previous.completed),updated:new Date().toISOString()};
  saveState();
}
function openLegalMission(){
  legalMissionStep=0;legalMissionHints=0;
  document.getElementById('activityDialog').classList.add('suin-dialog','mission-dialog');
  renderLegalMission();
  document.getElementById('activityDialog').showModal();
}
function renderLegalMission(){
  const data=legalMissionData(),stage=legalMissionStages[legalMissionStep],percent=Math.round((legalMissionStep+1)/legalMissionStages.length*100);
  document.getElementById('activityDialogContent').innerHTML=`<div class="legal-mission"><header class="mission-hero"><div><span class="module-label">Misión jurídica interactiva</span><p class="suin-eyebrow">Etapa ${legalMissionStep+1} · ${stage.short}</p><h2 id="activityDialogTitle">${stage.title}</h2><p>Resuelve un caso aplicando búsqueda normativa, jurisprudencial y argumentación jurídica.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de la misión jurídica"></header><div class="suin-progress" role="progressbar" aria-label="Progreso de la misión" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div><nav class="mission-map" aria-label="Etapas de la misión">${legalMissionStages.map((item,index)=>`<button type="button" data-mission-step="${index}" class="${index===legalMissionStep?'active':''} ${index<legalMissionStep?'visited':''}" aria-label="Ir a ${item.title}"><span>${index+1}</span><small>${item.short}</small></button>`).join('')}</nav><section class="mission-stage">${legalMissionStageContent(data)}</section><div class="mission-assistance"><button type="button" class="lexia-hint-btn" id="requestMissionHint">💡 Pedir pista a Lexia</button><p id="missionHint" role="status">Dispones de pistas orientadoras; intenta resolver primero por tu cuenta.</p></div><footer class="suin-navigation"><button type="button" class="secondary-btn compact" id="missionPrevious" ${legalMissionStep===0?'disabled':''}>← Anterior</button><span>Etapa ${legalMissionStep+1} de ${legalMissionStages.length}</span><button type="button" class="primary-btn compact" id="missionNext" ${legalMissionStep===legalMissionStages.length-1?'disabled':''}>Guardar y continuar →</button></footer></div>`;
  attachLegalMissionInteractions();
}
function legalMissionStageContent(data){
  if(legalMissionStep===0)return `<div class="mission-case-card"><div class="mission-case-label">Caso ficticio · Derecho constitucional</div><h3>La información que nunca desapareció</h3><p>Laura descubre que una entidad privada publicó en internet información personal relacionada con una obligación ya pagada. Aunque solicitó su actualización y eliminación, la entidad respondió que conservaría los datos por “interés informativo”. La publicación afecta sus oportunidades laborales.</p><div class="mission-brief"><strong>Tu misión</strong><p>Identifica una norma colombiana aplicable y una sentencia pertinente de una fuente oficial. Luego formula una respuesta jurídica breve y sustentada.</p></div><div class="mission-facts"><button type="button" class="mission-fact" data-fact="Publicación de información personal">Información personal publicada</button><button type="button" class="mission-fact" data-fact="Obligación ya pagada">Obligación pagada</button><button type="button" class="mission-fact" data-fact="Solicitud de actualización y eliminación">Solicitud de corrección</button><button type="button" class="mission-fact" data-fact="Afectación de oportunidades laborales">Perjuicio laboral</button></div><p class="mission-status" id="missionStageStatus">Selecciona los hechos que consideras jurídicamente relevantes.</p></div>`;
  if(legalMissionStep===1)return `<div class="mission-form"><fieldset><legend>¿Qué derecho se encuentra principalmente involucrado?</legend><label><input type="radio" name="missionRight" value="Habeas data y protección de datos personales" ${data.right==='Habeas data y protección de datos personales'?'checked':''}> Habeas data y protección de datos personales</label><label><input type="radio" name="missionRight" value="Libertad de locomoción" ${data.right==='Libertad de locomoción'?'checked':''}> Libertad de locomoción</label><label><input type="radio" name="missionRight" value="Libertad de cultos" ${data.right==='Libertad de cultos'?'checked':''}> Libertad de cultos</label></fieldset><label for="missionLegalQuestion"><strong>Formula una pregunta jurídica</strong><span>Incluye el derecho, la conducta y la posible obligación de la entidad.</span></label><textarea id="missionLegalQuestion" maxlength="600" placeholder="Ej.: ¿Vulnera una entidad el derecho...">${esc(data.legalQuestion)}</textarea><p class="mission-status" id="missionStageStatus">Una buena pregunta puede responderse mediante normas y jurisprudencia.</p></div>`;
  if(legalMissionStep===2)return `<div class="mission-plan-grid"><div class="mission-form"><label for="missionKeywords"><strong>Palabras clave</strong><span>Separa los conceptos con comas.</span></label><input id="missionKeywords" value="${esc(data.keywords)}" placeholder="habeas data, datos personales, rectificación"><label for="missionNormSource"><strong>Fuente normativa</strong></label><select id="missionNormSource"><option ${data.normSource==='SUIN-Juriscol'?'selected':''}>SUIN-Juriscol</option><option ${data.normSource==='Gestor Normativo'?'selected':''}>Gestor Normativo</option></select><label for="missionCourt"><strong>Fuente jurisprudencial</strong></label><select id="missionCourt"><option ${data.court==='Corte Constitucional'?'selected':''}>Corte Constitucional</option><option ${data.court==='Corte Suprema de Justicia'?'selected':''}>Corte Suprema de Justicia</option><option ${data.court==='Consejo de Estado'?'selected':''}>Consejo de Estado</option></select></div><div class="mission-webquest"><h3>WebQuest jurídica</h3><p>Abre las fuentes en otra pestaña y conserva esta actividad abierta.</p><a href="https://www.suin-juriscol.gov.co/" target="_blank" rel="noopener noreferrer">Consultar SUIN-Juriscol ↗</a><a href="https://www.corteconstitucional.gov.co/relatoria/" target="_blank" rel="noopener noreferrer">Consultar Corte Constitucional ↗</a><a href="https://www1.funcionpublica.gov.co/eva/gestorNormativo/gestor-normativo" target="_blank" rel="noopener noreferrer">Consultar Gestor Normativo ↗</a></div></div><p class="mission-status" id="missionStageStatus">Construye una ruta coherente con el derecho identificado.</p>`;
  if(legalMissionStep===3)return `<div class="mission-evidence"><div class="mission-evidence-heading"><span>📜</span><div><h3>Ficha de evidencia normativa</h3><p>Registra una norma consultada en una fuente oficial.</p></div></div><div class="mission-fields"><label>Tipo de norma<input id="missionNormType" value="${esc(data.normType)}" placeholder="Ley"></label><label>Número<input id="missionNormNumber" value="${esc(data.normNumber)}" placeholder="1581"></label><label>Año<input id="missionNormYear" value="${esc(data.normYear)}" placeholder="2012"></label><label>Artículo pertinente<input id="missionNormArticle" value="${esc(data.normArticle)}" placeholder="Artículo 8"></label><label class="wide">Enlace oficial<input id="missionNormUrl" type="url" value="${esc(data.normUrl)}" placeholder="https://www.suin-juriscol.gov.co/..."></label><label>Fecha de consulta<input id="missionNormDate" type="date" value="${esc(data.normDate)}"></label></div><button type="button" class="secondary-btn compact" id="validateNormEvidence">Validar evidencia</button><p class="mission-status" id="missionStageStatus">La URL debe corresponder a un dominio institucional.</p></div>`;
  if(legalMissionStep===4)return `<div class="mission-evidence"><div class="mission-evidence-heading"><span>⚖️</span><div><h3>Ficha de evidencia jurisprudencial</h3><p>Registra una sentencia relacionada con el problema jurídico.</p></div></div><div class="mission-fields"><label>Sentencia o radicado<input id="missionRulingId" value="${esc(data.rulingId)}" placeholder="T-277 de 2015"></label><label>Corporación<input id="missionRulingCourt" value="${esc(data.rulingCourt)}" placeholder="Corte Constitucional"></label><label>Magistrado ponente<input id="missionRulingJudge" value="${esc(data.rulingJudge)}" placeholder="Nombre del ponente"></label><label>Fecha de consulta<input id="missionRulingDate" type="date" value="${esc(data.rulingDate)}"></label><label class="wide">Enlace oficial<input id="missionRulingUrl" type="url" value="${esc(data.rulingUrl)}" placeholder="https://www.corteconstitucional.gov.co/..."></label></div><button type="button" class="secondary-btn compact" id="validateRulingEvidence">Validar evidencia</button><p class="mission-status" id="missionStageStatus">Confirma corporación, identificación y enlace oficial.</p></div>`;
  if(legalMissionStep===5)return `<div class="mission-analysis"><label for="missionNormRelevance"><strong>¿Por qué la norma se aplica al caso?</strong></label><textarea id="missionNormRelevance" maxlength="900" placeholder="Relaciona la norma con los hechos y el derecho involucrado.">${esc(data.normRelevance)}</textarea><label for="missionRulingRelevance"><strong>¿Por qué la sentencia es pertinente?</strong></label><textarea id="missionRulingRelevance" maxlength="900" placeholder="Explica la semejanza entre el problema resuelto y el caso de Laura.">${esc(data.rulingRelevance)}</textarea><label for="missionLegalRule"><strong>Regla jurídica identificada</strong></label><textarea id="missionLegalRule" maxlength="700" placeholder="Resume el criterio que podría aplicarse al caso.">${esc(data.legalRule)}</textarea><p class="mission-status" id="missionStageStatus">No basta con citar: debes explicar la relación entre fuente, hechos y problema.</p></div>`;
  if(legalMissionStep===6)return `<div class="mission-decision"><div class="lexia-decision"><img src="assets/lexia-variantes/lexia-mini.png" alt=""><p><strong>Lexia te recuerda:</strong> responde la pregunta jurídica, menciona la norma, integra la regla jurisprudencial y propone una consecuencia para el caso.</p></div><label for="missionDecision"><strong>Decisión argumentada</strong></label><textarea id="missionDecision" maxlength="1800" placeholder="Redacta entre 120 y 250 palabras...">${esc(data.decision)}</textarea><div class="mission-writing-checks"><span id="decisionLength">${data.decision.trim()?data.decision.trim().split(/\s+/).length:0} palabras</span><span>✓ Tesis</span><span>✓ Norma</span><span>✓ Sentencia</span><span>✓ Conclusión</span></div><button type="button" class="secondary-btn compact" id="showModelStructure">Ver estructura orientadora</button><div id="modelStructure" class="mission-model" hidden><ol><li><strong>Tesis:</strong> respuesta directa al problema.</li><li><strong>Fundamento normativo:</strong> norma y artículo aplicable.</li><li><strong>Fundamento jurisprudencial:</strong> regla relevante.</li><li><strong>Aplicación:</strong> relación con los hechos.</li><li><strong>Conclusión:</strong> medida o consecuencia jurídica.</li></ol></div><p class="mission-status" id="missionStageStatus">La respuesta debe tener mínimo 120 palabras para completar la misión.</p></div>`;
  return `<div class="mission-review"><div class="mission-rubric"><h3>Rúbrica de autoevaluación</h3>${missionRubricRows(data)}</div><div class="mission-score-card"><span>Puntaje estimado</span><strong id="missionScore">${calculateMissionScore(data)}%</strong><p id="missionScoreMessage">${missionScoreMessage(calculateMissionScore(data))}</p><button type="button" class="primary-btn" id="submitLegalMission">Entregar misión</button></div></div><div class="mission-summary">${missionEvidenceSummary(data)}</div><p class="mission-status" id="missionStageStatus">Revisa los campos pendientes. Para completar la misión se requiere una decisión de al menos 120 palabras.</p>`;
}
function missionRubricRows(data){
  const criteria=[
    ['problem','Problema jurídico',15],['strategy','Estrategia de búsqueda',15],['norm','Norma oficial y vigente',20],
    ['ruling','Sentencia pertinente',20],['argument','Argumentación jurídica',20],['citation','Citación y trazabilidad',10]
  ];
  return criteria.map(([key,label,weight])=>`<label><span>${label}<small>${weight}%</small></span><select class="mission-self-score" data-rubric="${key}"><option value="0" ${Number(data.selfScores[key])===0?'selected':''}>Pendiente</option><option value="1" ${Number(data.selfScores[key])===1?'selected':''}>Inicial</option><option value="2" ${Number(data.selfScores[key])===2?'selected':''}>Adecuado</option><option value="3" ${Number(data.selfScores[key])===3?'selected':''}>Logrado</option></select></label>`).join('');
}
function missionEvidenceSummary(data){
  return `<h3>Resumen de evidencias</h3><dl><dt>Pregunta jurídica</dt><dd>${esc(data.legalQuestion||'Pendiente')}</dd><dt>Norma</dt><dd>${esc([data.normType,data.normNumber,data.normYear].filter(Boolean).join(' ')||'Pendiente')}</dd><dt>Sentencia</dt><dd>${esc(data.rulingId||'Pendiente')}</dd><dt>Decisión</dt><dd>${data.decision?`${data.decision.trim().split(/\s+/).length} palabras`:'Pendiente'}</dd></dl>`;
}
function isOfficialLegalUrl(value,type){
  try{
    const host=new URL(value).hostname.toLowerCase();
    const allowed=type==='norm'?['suin-juriscol.gov.co','funcionpublica.gov.co','secretariasenado.gov.co']:['corteconstitucional.gov.co','cortesuprema.gov.co','consejodeestado.gov.co','ramajudicial.gov.co'];
    return allowed.some(domain=>host===domain||host.endsWith(`.${domain}`));
  }catch{return false;}
}
function collectLegalMissionStage(data){
  const value=id=>document.getElementById(id)?.value.trim();
  if(legalMissionStep===0)data.relevantFacts=[...document.querySelectorAll('.mission-fact.selected')].map(button=>button.dataset.fact);
  if(legalMissionStep===1){data.right=document.querySelector('input[name="missionRight"]:checked')?.value||data.right;data.legalQuestion=value('missionLegalQuestion')??data.legalQuestion;}
  if(legalMissionStep===2){data.keywords=value('missionKeywords')??data.keywords;data.normSource=value('missionNormSource')??data.normSource;data.court=value('missionCourt')??data.court;}
  if(legalMissionStep===3){data.normType=value('missionNormType')??data.normType;data.normNumber=value('missionNormNumber')??data.normNumber;data.normYear=value('missionNormYear')??data.normYear;data.normArticle=value('missionNormArticle')??data.normArticle;data.normUrl=value('missionNormUrl')??data.normUrl;data.normDate=value('missionNormDate')??data.normDate;}
  if(legalMissionStep===4){data.rulingId=value('missionRulingId')??data.rulingId;data.rulingCourt=value('missionRulingCourt')??data.rulingCourt;data.rulingJudge=value('missionRulingJudge')??data.rulingJudge;data.rulingUrl=value('missionRulingUrl')??data.rulingUrl;data.rulingDate=value('missionRulingDate')??data.rulingDate;}
  if(legalMissionStep===5){data.normRelevance=value('missionNormRelevance')??data.normRelevance;data.rulingRelevance=value('missionRulingRelevance')??data.rulingRelevance;data.legalRule=value('missionLegalRule')??data.legalRule;}
  if(legalMissionStep===6)data.decision=value('missionDecision')??data.decision;
  if(legalMissionStep===7)document.querySelectorAll('.mission-self-score').forEach(select=>data.selfScores[select.dataset.rubric]=Number(select.value));
  saveLegalMissionDraft(data);return data;
}
function calculateMissionScore(data){
  let score=0;
  if(data.right.includes('Habeas')&&data.legalQuestion.length>=40)score+=15;
  if(data.keywords.split(',').filter(Boolean).length>=2&&data.normSource&&data.court)score+=15;
  if(data.normType&&data.normNumber&&data.normYear&&data.normArticle&&isOfficialLegalUrl(data.normUrl,'norm')&&data.normDate)score+=20;
  if(data.rulingId&&data.rulingCourt&&data.rulingJudge&&isOfficialLegalUrl(data.rulingUrl,'ruling')&&data.rulingDate)score+=20;
  if(data.normRelevance.length>=100&&data.rulingRelevance.length>=100&&data.legalRule.length>=60)score+=10;
  const words=data.decision.trim()?data.decision.trim().split(/\s+/).length:0;
  if(words>=120)score+=10;
  if(data.normUrl&&data.rulingUrl&&data.normDate&&data.rulingDate)score+=10;
  return score;
}
function missionScoreMessage(score){return score>=80?'Muy buen trabajo: la solución está suficientemente sustentada.':score>=60?'La misión cumple lo esencial; revisa la rúbrica para fortalecerla.':'Aún faltan evidencias o desarrollo argumentativo.';}
function attachLegalMissionInteractions(){
  const data=legalMissionData();
  document.getElementById('missionPrevious').addEventListener('click',()=>{collectLegalMissionStage(data);if(legalMissionStep>0){legalMissionStep--;renderLegalMission();}});
  document.getElementById('missionNext').addEventListener('click',()=>{collectLegalMissionStage(data);if(legalMissionStep<legalMissionStages.length-1){legalMissionStep++;renderLegalMission();}});
  document.querySelectorAll('[data-mission-step]').forEach(button=>button.addEventListener('click',()=>{collectLegalMissionStage(data);legalMissionStep=Number(button.dataset.missionStep);renderLegalMission();}));
  document.querySelectorAll('.mission-fact').forEach(button=>{if(data.relevantFacts.includes(button.dataset.fact))button.classList.add('selected');button.addEventListener('click',()=>{button.classList.toggle('selected');collectLegalMissionStage(data);document.getElementById('missionStageStatus').textContent=`${document.querySelectorAll('.mission-fact.selected').length} hecho(s) seleccionado(s). Borrador guardado.`;});});
  document.querySelectorAll('.mission-stage input,.mission-stage textarea,.mission-stage select').forEach(control=>control.addEventListener('input',()=>{clearTimeout(legalMissionSaveTimer);legalMissionSaveTimer=setTimeout(()=>collectLegalMissionStage(data),350);}));
  document.getElementById('validateNormEvidence')?.addEventListener('click',()=>{collectLegalMissionStage(data);const valid=isOfficialLegalUrl(data.normUrl,'norm');document.getElementById('missionStageStatus').className=`mission-status ${valid?'valid':'invalid'}`;document.getElementById('missionStageStatus').textContent=valid?'Enlace normativo oficial reconocido. Revisa también número, año, artículo y fecha.':'Utiliza un enlace de SUIN-Juriscol, Función Pública o Secretaría del Senado.';});
  document.getElementById('validateRulingEvidence')?.addEventListener('click',()=>{collectLegalMissionStage(data);const valid=isOfficialLegalUrl(data.rulingUrl,'ruling');document.getElementById('missionStageStatus').className=`mission-status ${valid?'valid':'invalid'}`;document.getElementById('missionStageStatus').textContent=valid?'Enlace jurisprudencial oficial reconocido.':'Utiliza un enlace de una alta corte o de la Rama Judicial.';});
  document.getElementById('missionDecision')?.addEventListener('input',event=>document.getElementById('decisionLength').textContent=`${event.target.value.trim()?event.target.value.trim().split(/\s+/).length:0} palabras`);
  document.getElementById('showModelStructure')?.addEventListener('click',()=>{const model=document.getElementById('modelStructure');model.hidden=!model.hidden;});
  document.querySelectorAll('.mission-self-score').forEach(select=>select.addEventListener('change',()=>{collectLegalMissionStage(data);document.getElementById('missionScore').textContent=`${calculateMissionScore(data)}%`;document.getElementById('missionScoreMessage').textContent=missionScoreMessage(calculateMissionScore(data));}));
  document.getElementById('requestMissionHint').addEventListener('click',()=>showLegalMissionHint());
  document.getElementById('submitLegalMission')?.addEventListener('click',()=>submitLegalMission(data));
}
function showLegalMissionHint(){
  const hints=[
    'Distingue entre hechos narrativos y hechos que afectan un derecho.',
    'Formula la pregunta con esta estructura: ¿vulnera X conducta el derecho Y cuando ocurre Z?',
    'Combina “habeas data”, “datos personales”, “rectificación” y “eliminación”.',
    'Una referencia útil para iniciar es la Ley 1581 de 2012; verifica el artículo exacto.',
    'Busca una sentencia de tutela sobre habeas data e información publicada en internet.',
    'Explica semejanzas entre los hechos del caso y los hechos analizados por la Corte.',
    'Empieza con una respuesta directa y después susténtala con norma y jurisprudencia.',
    'Antes de entregar, comprueba enlaces oficiales, fechas y extensión de la decisión.'
  ];
  legalMissionHints++;
  document.getElementById('missionHint').innerHTML=`<strong>Pista de Lexia:</strong> ${hints[legalMissionStep]}`;
}
function submitLegalMission(data){
  collectLegalMissionStage(data);
  const score=calculateMissionScore(data),words=data.decision.trim()?data.decision.trim().split(/\s+/).length:0,status=document.getElementById('missionStageStatus');
  if(words<120){status.className='mission-status invalid';status.textContent=`Tu misión tiene ${words} palabras. Completa una decisión de mínimo 120 palabras para registrarla.`;return;}
  appState.resources[legalMissionKey()]={missionData:data,response:data.decision,completed:true,score,hintsUsed:legalMissionHints,updated:new Date().toISOString(),activity:'legal-mission-v1'};saveState();
  status.className='mission-status valid';status.textContent=`Misión entregada con ${score}%. La actividad quedó registrada en tu progreso.`;
  document.getElementById('submitLegalMission').disabled=true;
  setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);},1100);
}

function openNormativeVersionComparator(){
  const key=resourceKey(2,0),saved=appState.resources[key]||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','compare-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="version-comparator">
    <header class="compare-hero">
      <div><span class="module-label">Recurso comparativo interactivo</span><h2 id="activityDialogTitle">Dos versiones del mismo artículo normativo</h2><p>Observa cómo una fuente no oficial puede presentar una versión incompleta o desactualizada. Lexia te ayudará a decidir cuál versión puede usarse con rigor académico.</p></div>
      <img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de comparación normativa">
    </header>
    <section class="compare-case">
      <span>Situación de partida</span>
      <p>En un trabajo académico sobre protección de datos, una estudiante encuentra dos textos del mismo artículo. Ambos parecen útiles, pero solo uno permite verificar origen, estado informado, afectaciones y trazabilidad.</p>
    </section>
    <section class="compare-criteria">
      <div class="compare-section-heading"><span>Antes de decidir</span><h3>¿Qué debo mirar primero?</h3><p>Una norma no se evalúa solo por el texto que aparece en pantalla. Se evalúa por la posibilidad de comprobar quién la publica, cuándo fue actualizada y si sigue produciendo efectos jurídicos.</p></div>
      <div class="criteria-grid">
        <article><strong>1. Oficialidad</strong><p>¿La fuente pertenece a una entidad pública, corte, diario oficial o sistema normativo institucional?</p></article>
        <article><strong>2. Autoridad</strong><p>¿Se identifica la entidad responsable del documento y su competencia para publicarlo?</p></article>
        <article><strong>3. Fecha</strong><p>¿Puedes ver expedición, publicación, actualización o fecha de consulta?</p></article>
        <article><strong>4. Estado informado</strong><p>¿La fuente permite revisar modificaciones, derogatorias, concordancias, afectaciones o historial?</p></article>
        <article><strong>5. Trazabilidad</strong><p>¿Puedes guardar enlace, número, año, autoridad y datos suficientes para volver a encontrarla?</p></article>
      </div>
    </section>
    <div class="compare-actions" aria-label="Herramientas de comparación">
      <button type="button" class="secondary-btn compact" data-compare-highlight="source">Resaltar fuente</button>
      <button type="button" class="secondary-btn compact" data-compare-highlight="date">Resaltar fecha e historial</button>
      <button type="button" class="secondary-btn compact" data-compare-highlight="risk">Resaltar riesgos</button>
      <button type="button" class="secondary-btn compact" id="clearCompareHighlights">Limpiar resaltados</button>
    </div>
    <section class="version-grid" aria-label="Comparación de versiones normativas">
      <article class="version-card unofficial" data-version="unofficial">
        <div class="version-card-heading"><span>Versión A</span><strong>Fuente no oficial</strong></div>
        <p class="version-source compare-source">Blog jurídico / resumen copiado de internet</p>
        <h3>Artículo 15. Datos personales</h3>
        <p>“El titular podrá conocer, actualizar y rectificar sus datos personales cuando estos sean tratados por entidades públicas o privadas”.</p>
        <div class="version-meta danger">
          <span class="compare-risk">Texto resumido</span>
          <span class="compare-date">Sin fecha visible</span>
          <span class="compare-source">Sin autoridad verificable</span>
        </div>
        <ul>
          <li class="compare-date">No muestra fecha de actualización.</li>
          <li class="compare-source">No enlaza al texto oficial ni al Diario Oficial.</li>
          <li class="compare-risk">No informa modificaciones, reglamentaciones ni afectaciones registradas.</li>
          <li class="compare-risk">Puede omitir expresiones, parágrafos o notas que cambian la interpretación.</li>
          <li class="compare-risk">Puede servir como orientación inicial, pero no como soporte principal.</li>
        </ul>
      </article>
      <article class="version-card official" data-version="official">
        <div class="version-card-heading"><span>Versión B</span><strong>Fuente oficial verificable</strong></div>
        <p class="version-source compare-source">SUIN-Juriscol / fuente oficial de consulta normativa</p>
        <h3>Ley 1581 de 2012 · Artículo 15</h3>
        <p>Texto normativo identificado con número, año, autoridad emisora, publicación oficial y datos para consulta.</p>
        <div class="version-meta success">
          <span class="compare-source">Entidad oficial</span>
          <span class="compare-date">Historial consultable</span>
          <span>Datos de citación</span>
        </div>
        <ul>
          <li class="compare-date">Incluye datos de expedición, publicación y consulta.</li>
          <li class="compare-source">Permite verificar autoridad, enlace oficial y trazabilidad.</li>
          <li class="compare-date">Facilita revisar estado informado, modificaciones, afectaciones y concordancias.</li>
          <li>Permite contrastar el texto con otras fuentes oficiales cuando exista duda.</li>
          <li>Es la versión que debe citarse o contrastarse en un trabajo académico.</li>
        </ul>
      </article>
    </section>
    <section class="compare-table-section">
      <div class="compare-section-heading"><span>Lectura comparada</span><h3>Tabla de diferencias clave</h3></div>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead><tr><th>Criterio</th><th>Versión A · no oficial</th><th>Versión B · oficial</th></tr></thead>
          <tbody>
            <tr><th>Fuente</th><td class="compare-source">Blog, resumen o copia sin entidad responsable clara.</td><td class="compare-source">Sistema institucional consultable, como SUIN-Juriscol.</td></tr>
            <tr><th>Fecha</th><td class="compare-date">No informa actualización ni consulta.</td><td class="compare-date">Permite registrar expedición, publicación y fecha de consulta.</td></tr>
            <tr><th>Estado informado</th><td class="compare-risk">No permite saber si el artículo fue modificado, derogado o afectado por disposiciones posteriores.</td><td>Permite revisar notas, afectaciones, concordancias e historial.</td></tr>
            <tr><th>Citación</th><td>Referencia incompleta o difícil de recuperar.</td><td>Referencia completa: tipo, número, año, artículo, fuente y enlace.</td></tr>
            <tr><th>Uso académico</th><td class="compare-risk">Riesgoso como soporte principal.</td><td>Recomendado como base de verificación y citación.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="risk-lab">
      <div class="compare-section-heading"><span>Alertas de riesgo</span><h3>¿Qué podría salir mal si no verifico?</h3></div>
      <div class="risk-grid">
        <button type="button" class="risk-card" data-risk="derogada"><strong>Norma derogada</strong><span>Citas una regla que puede no ser aplicable.</span></button>
        <button type="button" class="risk-card" data-risk="modificada"><strong>Texto modificado</strong><span>Usas una versión anterior del artículo.</span></button>
        <button type="button" class="risk-card" data-risk="captura"><strong>Captura o resumen</strong><span>No puedes reconstruir la fuente original.</span></button>
        <button type="button" class="risk-card" data-risk="sinfecha"><strong>Sin fecha de consulta</strong><span>No puedes demostrar cuándo verificaste la información.</span></button>
      </div>
      <p id="riskFeedback" class="compare-inline-feedback" role="status">Selecciona una alerta para ver la explicación de Lexia.</p>
    </section>
    <section class="mini-case">
      <div>
        <span>Caso breve</span>
        <h3>El problema de citar sin verificar</h3>
        <p>Un estudiante cita una versión encontrada en internet. Después descubre que el artículo había sido modificado y que su análisis se basaba en una regla incompleta. ¿Qué consecuencia puede generar?</p>
      </div>
      <div class="mini-case-options">
        <button type="button" class="case-option" data-case="parcial">El análisis queda parcialmente desactualizado.</button>
        <button type="button" class="case-option" data-case="cita">La cita pierde fuerza académica.</button>
        <button type="button" class="case-option" data-case="todas">Todas las anteriores.</button>
      </div>
      <p id="caseFeedback" class="compare-inline-feedback" role="status"></p>
    </section>
    <section class="verification-route">
      <div class="compare-section-heading"><span>Ruta segura</span><h3>Pasos para verificar una norma antes de usarla</h3></div>
      <ol>
        <li><strong>Identifica</strong> tipo, número, año, artículo y tema.</li>
        <li><strong>Busca</strong> la norma en SUIN-Juriscol o en una fuente institucional equivalente.</li>
        <li><strong>Consulta</strong> en SUIN-Juriscol el estado informado, las afectaciones, modificaciones y concordancias.</li>
        <li><strong>Contrasta</strong> la información necesaria con las fuentes oficiales correspondientes y, cuando corresponda, con la publicación oficial en el Diario Oficial.</li>
        <li><strong>Registra</strong> enlace, fecha de consulta y datos mínimos de citación.</li>
        <li><strong>Decide</strong> si puedes usarla, si debes advertir una modificación o si debes descartarla.</li>
      </ol>
    </section>
    <details class="compare-glossary">
      <summary>Glosario rápido de Lexia</summary>
      <dl>
        <dt>Vigencia</dt><dd>Condición de una norma que sigue produciendo efectos jurídicos.</dd>
        <dt>Derogatoria</dt><dd>Eliminación total o parcial de una norma por otra norma posterior o superior.</dd>
        <dt>Modificación</dt><dd>Cambio en el texto o alcance de una disposición normativa.</dd>
        <dt>Concordancia</dt><dd>Relación entre una norma y otras disposiciones que la complementan o desarrollan.</dd>
        <dt>Fuente primaria</dt><dd>Documento jurídico oficial: norma, sentencia, acto administrativo o publicación institucional.</dd>
        <dt>Trazabilidad</dt><dd>Capacidad de reconstruir de dónde salió la información, cuándo se consultó y cómo se puede verificar.</dd>
      </dl>
    </details>
    <section class="compare-questions">
      <div class="compare-question-card">
        <h3>1. ¿Cuál versión usarías como soporte principal?</h3>
        <div class="compare-choice-group" role="radiogroup" aria-label="Selecciona versión confiable">
          <button type="button" class="compare-choice" data-answer="unofficial">Versión A</button>
          <button type="button" class="compare-choice" data-answer="official">Versión B</button>
        </div>
        <p id="compareChoiceFeedback" role="status"></p>
      </div>
      <div class="compare-question-card">
        <h3>2. Checklist mínimo antes de usar una norma</h3>
        <label><input type="checkbox" class="compare-check" value="oficialidad" ${saved.completed?'checked':''}> Confirmé que la fuente es oficial o institucional.</label>
        <label><input type="checkbox" class="compare-check" value="vigencia" ${saved.completed?'checked':''}> Revisé estado informado, afectaciones, modificaciones o derogatorias.</label>
        <label><input type="checkbox" class="compare-check" value="trazabilidad" ${saved.completed?'checked':''}> Registré enlace, identificación y fecha de consulta.</label>
        <label><input type="checkbox" class="compare-check" value="riesgos" ${saved.completed?'checked':''}> Identifiqué el riesgo de usar una versión no verificable.</label>
      </div>
    </section>
    <section class="compare-decision">
      <label for="compareJustification"><strong>Decisión final</strong><span>Responde cuál versión usarías, qué señales de alerta encontraste y qué datos registrarías para citarla.</span></label>
      <textarea id="compareJustification" maxlength="1200" placeholder="Ej.: Usaría la versión B porque permite verificar oficialidad, estado informado y trazabilidad. La versión A tiene alertas: no muestra fecha, no enlaza fuente oficial y no permite revisar modificaciones. Para citar registraría tipo de norma, número, año, artículo, fuente, enlace y fecha de consulta.">${esc(saved.response||'')}</textarea>
      <button type="button" class="primary-btn" id="finishComparator">${saved.completed?'Actualizar actividad':'Finalizar comparación'}</button>
      <p id="compareFinalFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso. Puedes revisarla o actualizar tu justificación.':''}</p>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  let selected=saved.selectedVersion||'';
  if(selected)document.querySelector(`[data-answer="${selected}"]`)?.classList.add(selected==='official'?'correct':'incorrect');
  document.querySelectorAll('[data-compare-highlight]').forEach(button=>button.addEventListener('click',()=>{
    const group=button.dataset.compareHighlight;
    document.querySelectorAll('.compare-highlight').forEach(item=>item.classList.remove('compare-highlight'));
    document.querySelectorAll(`.compare-${group}`).forEach(item=>item.classList.add('compare-highlight'));
  }));
  document.getElementById('clearCompareHighlights').addEventListener('click',()=>document.querySelectorAll('.compare-highlight').forEach(item=>item.classList.remove('compare-highlight')));
  document.querySelectorAll('.risk-card').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('.risk-card').forEach(item=>item.classList.remove('selected'));
    button.classList.add('selected');
    const messages={
      derogada:'Si una norma fue derogada, usarla como fundamento principal puede llevar a una conclusión jurídicamente incorrecta.',
      modificada:'Una modificación puede cambiar palabras clave, obligaciones, excepciones o autoridades competentes.',
      captura:'Una captura o resumen no permite comprobar integridad, origen ni actualización del texto.',
      sinfecha:'La fecha de consulta ayuda a explicar cuándo verificaste la información, especialmente si la fuente cambia después.'
    };
    document.getElementById('riskFeedback').textContent=messages[button.dataset.risk];
  }));
  document.querySelectorAll('.case-option').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('.case-option').forEach(item=>item.classList.remove('correct','incorrect'));
    const ok=button.dataset.case==='todas';
    button.classList.add(ok?'correct':'incorrect');
    document.getElementById('caseFeedback').textContent=ok?'Correcto: una fuente no verificada puede afectar aplicabilidad, citación y calidad del análisis.':'Es una consecuencia posible, pero el problema es más amplio: también afecta citación y confiabilidad.';
  }));
  document.querySelectorAll('.compare-choice').forEach(button=>button.addEventListener('click',()=>{
    selected=button.dataset.answer;
    document.querySelectorAll('.compare-choice').forEach(item=>item.classList.remove('correct','incorrect'));
    button.classList.add(selected==='official'?'correct':'incorrect');
    document.getElementById('compareChoiceFeedback').textContent=selected==='official'?'Correcto: la versión oficial permite verificar origen, estado informado, afectaciones y trazabilidad.':'Cuidado: una fuente no oficial puede orientar, pero no debe ser el soporte principal si no permite verificar el texto aplicable.';
  }));
  document.getElementById('finishComparator').addEventListener('click',()=>{
    const checks=[...document.querySelectorAll('.compare-check')],justification=document.getElementById('compareJustification').value.trim(),feedback=document.getElementById('compareFinalFeedback');
    if(selected!=='official'){feedback.className='feedback-error';feedback.textContent='Selecciona la versión oficial verificable como soporte principal.';return;}
    if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Completa los tres criterios mínimos de verificación.';return;}
    if(justification.length<90){feedback.className='feedback-error';feedback.textContent='Escribe una justificación más completa: versión elegida, alertas encontradas y datos de citación.';return;}
    appState.resources[key]={response:justification,completed:true,selectedVersion:selected,updated:new Date().toISOString(),activity:'normative-version-comparator-v2'};saveState();
    feedback.className='feedback-success';feedback.textContent='Comparación completada. La actividad quedó registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(2);},900);
  });
}

function openSourceTypologyInfographic(){
  const key=resourceKey(2,1),saved=appState.resources[key]||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','source-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="source-infographic">
    <header class="source-hero">
      <div><span class="module-label">Infografía interactiva</span><h2 id="activityDialogTitle">Tipos de fuentes de información jurídica digital y criterios de confiabilidad</h2><p>Lexia te guía para distinguir fuentes oficiales, institucionales, académicas, secundarias e informales, y decidir cuándo una fuente puede usarse con seguridad académica.</p></div>
      <img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de confiabilidad de fuentes">
    </header>
    <section class="source-map">
      <article class="source-type-card primary-source">
        <span>Fuente primaria</span><h3>Documento jurídico oficial</h3>
        <p>Contiene directamente la norma, sentencia, acto administrativo o publicación institucional que produce efectos jurídicos.</p>
        <button type="button" class="source-disclosure" aria-expanded="false">Ver ejemplos y uso <span>＋</span></button>
        <div class="source-panel"><ul><li>SUIN-Juriscol.</li><li>Diario Oficial.</li><li>Relatorías de altas cortes.</li><li>Gestor Normativo de Función Pública.</li></ul><p><strong>Uso:</strong> base principal para verificar, citar y sustentar.</p></div>
      </article>
      <article class="source-type-card secondary-source">
        <span>Fuente secundaria</span><h3>Análisis o interpretación especializada</h3>
        <p>Explica, comenta o interpreta el derecho. Puede orientar, pero no reemplaza la verificación oficial.</p>
        <button type="button" class="source-disclosure" aria-expanded="false">Ver ejemplos y uso <span>＋</span></button>
        <div class="source-panel"><ul><li>Libros y artículos académicos.</li><li>Comentarios doctrinales.</li><li>Boletines institucionales explicativos.</li><li>Guías universitarias.</li></ul><p><strong>Uso:</strong> apoyo argumentativo, siempre contrastado con fuente primaria.</p></div>
      </article>
      <article class="source-type-card informal-source">
        <span>Fuente informal</span><h3>Contenido sin verificación suficiente</h3>
        <p>Puede servir como pista inicial, pero suele carecer de autoridad, actualización o trazabilidad.</p>
        <button type="button" class="source-disclosure" aria-expanded="false">Ver ejemplos y riesgos <span>＋</span></button>
        <div class="source-panel"><ul><li>Blogs sin autor institucional.</li><li>Redes sociales.</li><li>Capturas de pantalla.</li><li>Resúmenes copiados sin enlace oficial.</li></ul><p><strong>Riesgo:</strong> citar información incompleta, modificada o no verificable.</p></div>
      </article>
    </section>
    <section class="traffic-light">
      <div class="source-section-heading"><span>Semáforo de confiabilidad</span><h3>¿Qué tan segura es la fuente?</h3></div>
      <div class="light-grid">
        <button type="button" class="light-card green" data-light="green"><strong>Verde</strong><span>Uso recomendado</span></button>
        <button type="button" class="light-card yellow" data-light="yellow"><strong>Amarillo</strong><span>Uso condicionado</span></button>
        <button type="button" class="light-card red" data-light="red"><strong>Rojo</strong><span>No usar como soporte principal</span></button>
      </div>
      <p id="lightFeedback" class="source-feedback" role="status">Selecciona un color para ver el criterio de Lexia.</p>
    </section>
    <section class="decision-matrix">
      <div class="source-section-heading"><span>Matriz de decisión</span><h3>Ruta rápida para decidir si uso una fuente</h3><p>Responde en orden. Si una fuente falla en los criterios esenciales, no debe ser tu soporte principal.</p></div>
      <div class="decision-flow">
        <article><span>1</span><strong>¿Es oficial?</strong><p>Sí: continúa con estado informado y trazabilidad. No: revisa si al menos es académica o institucional.</p></article>
        <article><span>2</span><strong>¿Tiene autoridad identificable?</strong><p>Busca entidad responsable, autor institucional o publicación académica reconocible.</p></article>
        <article><span>3</span><strong>¿Permite verificar fecha y estado informado?</strong><p>Si no muestra fecha, historial, afectaciones o concordancias, úsala solo como pista inicial.</p></article>
        <article><span>4</span><strong>¿Puedo recuperarla y citarla?</strong><p>Registra enlace, datos del documento y fecha de consulta.</p></article>
      </div>
      <div class="decision-result"><strong>Regla de Lexia:</strong> fuente oficial + fecha + autoridad + trazabilidad = fuente apta para sustentar. Si falta alguno, justifica el uso o contrasta antes de citar.</div>
    </section>
    <section class="common-errors">
      <div class="source-section-heading"><span>Errores comunes</span><h3>Señales que deben encender la alerta</h3></div>
      <div class="error-grid">
        <article><strong>Primer resultado de Google</strong><p>La posición en el buscador no prueba confiabilidad jurídica.</p></article>
        <article><strong>Captura de pantalla</strong><p>No permite verificar origen, integridad ni actualización.</p></article>
        <article><strong>Blog como fuente oficial</strong><p>Puede orientar, pero no reemplaza el documento jurídico original.</p></article>
        <article><strong>Sin fecha de consulta</strong><p>Dificulta demostrar cuándo verificaste la información.</p></article>
        <article><strong>Confundir doctrina con norma</strong><p>La doctrina interpreta; la norma o sentencia oficial sustenta.</p></article>
      </div>
    </section>
    <section class="reliability-criteria">
      <div class="source-section-heading"><span>Criterios de evaluación</span><h3>La prueba rápida de confiabilidad</h3></div>
      <div class="reliability-grid">
        <label><input type="checkbox" class="source-check" value="oficialidad" ${saved.completed?'checked':''}> <strong>Oficialidad</strong><span>Proviene de una entidad competente.</span></label>
        <label><input type="checkbox" class="source-check" value="actualizacion" ${saved.completed?'checked':''}> <strong>Actualización</strong><span>Muestra fecha, estado informado o historial.</span></label>
        <label><input type="checkbox" class="source-check" value="autoria" ${saved.completed?'checked':''}> <strong>Autoría</strong><span>Identifica responsable institucional o académico.</span></label>
        <label><input type="checkbox" class="source-check" value="trazabilidad" ${saved.completed?'checked':''}> <strong>Trazabilidad</strong><span>Permite recuperar enlace, documento y fecha.</span></label>
      </div>
    </section>
    <section class="source-classifier">
      <div class="source-section-heading"><span>Mini reto</span><h3>Clasifica estas fuentes</h3><p>Elige el tipo correcto. No estás todavía en el ejercicio evaluativo; aquí solo estás entrenando el criterio.</p></div>
      <div class="classifier-grid">
        <article><strong>SUIN-Juriscol</strong><select class="classifier-select" data-correct="primaria"><option value="">Selecciona...</option><option value="primaria">Primaria</option><option value="secundaria">Secundaria</option><option value="informal">Informal</option></select></article>
        <article><strong>Artículo académico sobre una ley</strong><select class="classifier-select" data-correct="secundaria"><option value="">Selecciona...</option><option value="primaria">Primaria</option><option value="secundaria">Secundaria</option><option value="informal">Informal</option></select></article>
        <article><strong>Captura de una norma en redes</strong><select class="classifier-select" data-correct="informal"><option value="">Selecciona...</option><option value="primaria">Primaria</option><option value="secundaria">Secundaria</option><option value="informal">Informal</option></select></article>
      </div>
      <p id="classifierFeedback" class="source-feedback" role="status"></p>
    </section>
    <section class="source-microquiz">
      <div class="source-section-heading"><span>Microquiz</span><h3>Comprueba tu criterio</h3></div>
      <div class="microquiz-grid">
        <fieldset><legend>1. ¿Una fuente secundaria puede reemplazar una fuente primaria?</legend><label><input type="radio" name="sourceQuiz1" value="no"> No, solo la complementa.</label><label><input type="radio" name="sourceQuiz1" value="si"> Sí, si está bien escrita.</label></fieldset>
        <fieldset><legend>2. ¿Una captura de pantalla sirve como soporte principal?</legend><label><input type="radio" name="sourceQuiz2" value="no"> No, porque no garantiza trazabilidad.</label><label><input type="radio" name="sourceQuiz2" value="si"> Sí, si se ve clara.</label></fieldset>
        <fieldset><legend>3. ¿Qué dato permite recuperar una fuente?</legend><label><input type="radio" name="sourceQuiz3" value="enlace"> Enlace, identificación y fecha de consulta.</label><label><input type="radio" name="sourceQuiz3" value="color"> El color o diseño de la página.</label></fieldset>
      </div>
      <button type="button" class="secondary-btn compact" id="checkSourceQuiz">Revisar microquiz</button>
      <p id="sourceQuizFeedback" class="source-feedback" role="status"></p>
    </section>
    <section class="source-evaluation-card">
      <div class="source-section-heading"><span>Ficha práctica</span><h3>Evalúa una fuente antes de citarla</h3></div>
      <div class="source-form-grid">
        <label>Nombre de la fuente<input id="sourceName" value="${esc(saved.sourceCard?.name||'')}" placeholder="Ej.: SUIN-Juriscol"></label>
        <label>Tipo de fuente<select id="sourceType"><option value="">Selecciona...</option><option value="Primaria" ${saved.sourceCard?.type==='Primaria'?'selected':''}>Primaria</option><option value="Secundaria" ${saved.sourceCard?.type==='Secundaria'?'selected':''}>Secundaria</option><option value="Informal" ${saved.sourceCard?.type==='Informal'?'selected':''}>Informal</option></select></label>
        <label>Autoridad responsable<input id="sourceAuthority" value="${esc(saved.sourceCard?.authority||'')}" placeholder="Entidad, corte, autor o institución"></label>
        <label>Fecha de consulta<input id="sourceDate" type="date" value="${esc(saved.sourceCard?.date||'')}"></label>
        <label>Nivel de confiabilidad<select id="sourceLevel"><option value="">Selecciona...</option><option value="Alta" ${saved.sourceCard?.level==='Alta'?'selected':''}>Alta</option><option value="Media" ${saved.sourceCard?.level==='Media'?'selected':''}>Media</option><option value="Baja" ${saved.sourceCard?.level==='Baja'?'selected':''}>Baja</option></select></label>
        <label>Uso recomendado<input id="sourceUse" value="${esc(saved.sourceCard?.use||'')}" placeholder="Ej.: soporte principal, apoyo, pista inicial"></label>
      </div>
    </section>
    <section class="source-decision">
      <label for="sourceReflection"><strong>Cierre de aprendizaje</strong><span>Explica cómo decidirías si una fuente jurídica digital puede usarse en un trabajo académico.</span></label>
      <textarea id="sourceReflection" maxlength="1000" placeholder="Ej.: Primero verifico si la fuente es oficial; luego reviso fecha, autoridad, estado informado y trazabilidad. Si es secundaria, la uso como apoyo, no como reemplazo de la fuente oficial.">${esc(saved.response||'')}</textarea>
      <button type="button" class="primary-btn" id="finishSourceInfographic">${saved.completed?'Actualizar actividad':'Finalizar infografía'}</button>
      <p id="sourceFinalFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso. Puedes actualizar tu reflexión.':''}</p>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  document.querySelectorAll('.source-disclosure').forEach(button=>button.addEventListener('click',()=>{
    const panel=button.nextElementSibling,open=!panel.classList.contains('open');
    panel.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.querySelector('span').textContent=open?'−':'＋';
  }));
  const lightMessages={
    green:'Verde: puedes citarla como fuente principal si además registras enlace, identificación y fecha de consulta.',
    yellow:'Amarillo: puedes usarla para contexto o apoyo argumentativo, pero verifica el dato jurídico en una fuente primaria.',
    red:'Rojo: no la cites como soporte jurídico principal; úsala solo como pista inicial para buscar la fuente oficial.'
  };
  document.querySelectorAll('.light-card').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('.light-card').forEach(item=>item.classList.remove('selected'));
    button.classList.add('selected');document.getElementById('lightFeedback').textContent=lightMessages[button.dataset.light];
  }));
  document.querySelectorAll('.classifier-select').forEach(select=>select.addEventListener('change',()=>{
    const items=[...document.querySelectorAll('.classifier-select')],answered=items.filter(item=>item.value),correct=items.filter(item=>item.value&&item.value===item.dataset.correct).length;
    const explanations=['SUIN-Juriscol es primaria porque publica normas oficiales verificables.','Un artículo académico es secundario porque interpreta o analiza, pero no crea la norma.','Una captura en redes es informal porque no garantiza origen, integridad ni actualización.'];
    document.getElementById('classifierFeedback').textContent=answered.length===items.length?`Resultado: ${correct}/${items.length}. ${explanations.join(' ')}`:`Has clasificado ${answered.length}/${items.length} fuentes.`;
  }));
  let quizPassed=saved.completed;
  document.getElementById('checkSourceQuiz').addEventListener('click',()=>{
    const answers=['sourceQuiz1','sourceQuiz2','sourceQuiz3'].map(name=>document.querySelector(`input[name="${name}"]:checked`)?.value);
    const ok=answers[0]==='no'&&answers[1]==='no'&&answers[2]==='enlace';
    quizPassed=ok;
    document.getElementById('sourceQuizFeedback').textContent=ok?'Microquiz correcto. Ya puedes completar la ficha y cerrar la actividad.':'Revisa: la fuente secundaria complementa, la captura no prueba trazabilidad y la fuente debe poder recuperarse.';
    document.getElementById('sourceQuizFeedback').className=`source-feedback ${ok?'feedback-success':'feedback-error'}`;
  });
  document.getElementById('finishSourceInfographic').addEventListener('click',()=>{
    const checks=[...document.querySelectorAll('.source-check')],reflection=document.getElementById('sourceReflection').value.trim(),items=[...document.querySelectorAll('.classifier-select')],feedback=document.getElementById('sourceFinalFeedback');
    const sourceCard={name:document.getElementById('sourceName').value.trim(),type:document.getElementById('sourceType').value,authority:document.getElementById('sourceAuthority').value.trim(),date:document.getElementById('sourceDate').value,level:document.getElementById('sourceLevel').value,use:document.getElementById('sourceUse').value.trim()};
    if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Marca los cuatro criterios de confiabilidad antes de finalizar.';return;}
    if(!items.every(item=>item.value===item.dataset.correct)){feedback.className='feedback-error';feedback.textContent='Clasifica correctamente las tres fuentes del mini reto.';return;}
    if(!quizPassed){feedback.className='feedback-error';feedback.textContent='Resuelve correctamente el microquiz antes de finalizar.';return;}
    if(Object.values(sourceCard).some(value=>!value)){feedback.className='feedback-error';feedback.textContent='Completa todos los campos de la ficha práctica de evaluación de fuente.';return;}
    if(reflection.length<90){feedback.className='feedback-error';feedback.textContent='Escribe una reflexión más completa: menciona oficialidad, actualización, autoría, trazabilidad y uso recomendado.';return;}
    appState.resources[key]={response:reflection,sourceCard,completed:true,updated:new Date().toISOString(),activity:'source-typology-infographic-v2'};saveState();
    feedback.className='feedback-success';feedback.textContent='Infografía completada. La actividad quedó registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(2);},900);
  });
}

function openValidityVerificationTutorial(){
  const key=resourceKey(2,2),saved=appState.resources[key]||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','validity-dialog');
  const steps=[
    {title:'Identifica la norma',eyebrow:'Paso 1 · Punto de partida',instruction:'Antes de entrar a una base de datos, separa los datos mínimos de la norma que vas a verificar.',content:`<div class="validity-card"><h3>Datos disponibles</h3><p>Una estudiante encontró una referencia a la <strong>Ley 1581 de 2012, artículo 15</strong>, relacionada con reclamos del titular de datos personales.</p><div class="validity-tags"><span>Tipo: Ley</span><span>Número: 1581</span><span>Año: 2012</span><span>Artículo: 15</span><span>Tema: datos personales</span></div><p class="suin-tip">Si no tienes número o año, usa palabras clave. Si los tienes, la búsqueda debe ser más precisa.</p></div>`},
    {title:'Busca en fuente oficial',eyebrow:'Paso 2 · Fuente confiable',instruction:'La verificación debe hacerse en una fuente oficial o institucional, no en una copia aislada.',content:`<div class="validity-browser"><div class="suin-browser-bar"><span></span><span></span><span></span><div class="suin-address">https://www.suin-juriscol.gov.co/</div></div><div class="validity-search"><h3>Consulta simulada en SUIN-Juriscol</h3><label>Número de norma<input value="1581" readonly></label><label>Año<input value="2012" readonly></label><label>Palabra clave<input value="protección de datos personales" readonly></label><a href="https://www.suin-juriscol.gov.co/" target="_blank" rel="noopener noreferrer">Abrir SUIN-Juriscol ↗</a></div></div>`},
    {title:'Confirma identificación',eyebrow:'Paso 3 · Coincidencia',instruction:'No basta con que el título se parezca. Verifica tipo, número, año, autoridad y tema.',content:`<div class="validity-options"><button type="button" class="validity-result" data-validity-result="wrong"><span>Decreto 1377 de 2013</span><strong>Reglamentación parcial</strong><small>Relacionado, pero no es la norma buscada.</small></button><button type="button" class="validity-result" data-validity-result="correct"><span>Ley 1581 de 2012</span><strong>Régimen general de protección de datos personales</strong><small>Coincide tipo, número, año y tema.</small></button><button type="button" class="validity-result" data-validity-result="wrong"><span>Concepto institucional</span><strong>Interpretación administrativa</strong><small>Puede orientar, pero no reemplaza la norma.</small></button></div><p id="validityResultFeedback" class="suin-tip" role="status">Selecciona el resultado que corresponde exactamente a la norma.</p>`},
    {title:'Consulta estado informado y afectaciones',eyebrow:'Paso 4 · Historial normativo',instruction:'Busca señales sobre modificaciones, derogatorias, reglamentaciones, afectaciones y concordancias.',content:`<div class="validity-document"><div><span>Ley 1581 de 2012 · Artículo 15</span><h3>Reclamos del titular</h3><p>El texto oficial debe revisarse junto con sus notas, concordancias y afectaciones normativas.</p></div><div class="validity-note-grid"><button type="button" class="validity-note" data-note="vigencia"><strong>Estado informado</strong><span>Indica si el texto tiene afectaciones registradas.</span></button><button type="button" class="validity-note" data-note="modificaciones"><strong>Modificaciones</strong><span>Permiten saber si el texto cambió.</span></button><button type="button" class="validity-note" data-note="reglamentacion"><strong>Reglamentación</strong><span>Identifica normas que desarrollan la ley.</span></button><button type="button" class="validity-note" data-note="concordancias"><strong>Concordancias</strong><span>Relacionan normas complementarias.</span></button></div><p id="validityNoteFeedback" class="suin-tip" role="status">Explora cada nota para entender qué debes mirar.</p></div>`},
    {title:'Distingue derogación expresa y tácita',eyebrow:'Paso 5 · Criterio jurídico',instruction:'El estado aplicable de una norma puede afectarse de forma directa o por incompatibilidad con una norma posterior.',content:`<div class="derogation-grid"><article><strong>Derogación expresa</strong><p>Una norma posterior dice claramente que deroga total o parcialmente una disposición anterior.</p><small>Se identifica por fórmulas como “deróguese”, “queda derogado” o listados de normas derogadas.</small></article><article><strong>Derogación tácita</strong><p>No hay frase directa, pero una norma posterior regula la materia de forma incompatible.</p><small>Exige análisis: comparar contenidos, jerarquía, especialidad y temporalidad.</small></article></div><div class="derogation-question"><h3>Mini decisión</h3><p>Si una norma posterior dice “deróguese el artículo 15 de la Ley X”, ¿qué tipo de derogación es?</p><button type="button" class="derogation-choice" data-derogation="tacita">Tácita</button><button type="button" class="derogation-choice" data-derogation="expresa">Expresa</button><p id="derogationFeedback" class="suin-tip" role="status"></p></div>`},
    {title:'Contrasta si hay duda',eyebrow:'Paso 6 · Verificación cruzada',instruction:'Cuando encuentres diferencias entre versiones, contrasta la información necesaria con fuentes oficiales correspondientes.',content:`<div class="cross-check-grid"><article><span>1</span><strong>SUIN-Juriscol</strong><p>Texto normativo, estado informado, afectaciones, concordancias e historial.</p></article><article><span>2</span><strong>Diario Oficial</strong><p>Publicación oficial de expedición o modificación, cuando corresponda.</p></article><article><span>3</span><strong>Entidad competente</strong><p>Ministerio, corte, Función Pública o secretaría que publique información institucional.</p></article></div><p class="suin-tip">Si dos fuentes oficiales parecen diferir, registra la diferencia y contrasta la información disponible en SUIN-Juriscol y, cuando corresponda, la publicación oficial en el Diario Oficial.</p>`},
    {title:'Registra evidencia',eyebrow:'Paso 7 · Trazabilidad',instruction:'Una verificación sin registro se vuelve difícil de defender después.',content:`<div class="validity-evidence-form"><label>Fuente oficial consultada<input id="validitySource" value="${esc(saved.evidence?.source||'SUIN-Juriscol')}" placeholder="Ej.: SUIN-Juriscol"></label><label>Norma y artículo<input id="validityNorm" value="${esc(saved.evidence?.norm||'Ley 1581 de 2012, artículo 15')}" placeholder="Tipo, número, año y artículo"></label><label>Fecha de consulta<input id="validityDate" type="date" value="${esc(saved.evidence?.date||'')}"></label><label class="wide">Enlace oficial<input id="validityUrl" value="${esc(saved.evidence?.url||'')}" placeholder="https://..."></label></div><p class="suin-tip">Estos datos serán usados en la decisión final del ejercicio.</p>`},
    {title:'Decide y justifica',eyebrow:'Paso 8 · Cierre',instruction:'Con la evidencia reunida, formula una conclusión sobre el uso académico de la norma.',content:`<div class="validity-final"><h3>Checklist final</h3><label><input type="checkbox" class="validity-final-check" ${saved.completed?'checked':''}> Identifiqué la norma exacta.</label><label><input type="checkbox" class="validity-final-check" ${saved.completed?'checked':''}> Consulté una fuente oficial.</label><label><input type="checkbox" class="validity-final-check" ${saved.completed?'checked':''}> Revisé estado informado, afectaciones, modificaciones o concordancias.</label><label><input type="checkbox" class="validity-final-check" ${saved.completed?'checked':''}> Registré enlace y fecha de consulta.</label><label for="validityDecision"><strong>Conclusión de verificación</strong></label><textarea id="validityDecision" maxlength="1200" placeholder="Ej.: La norma puede usarse porque fue localizada en fuente oficial, se consultó su estado informado, afectaciones y concordancias, y se registró enlace y fecha de consulta.">${esc(saved.response||'')}</textarea><button type="button" class="primary-btn" id="finishValidityTutorial">${saved.completed?'Actualizar actividad':'Finalizar guía'}</button><p id="validityFinalFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso. Puedes actualizar la conclusión.':''}</p></div>`}
  ];
  let current=0,visited=new Set(saved.completed?steps.map((_,i)=>i):[0]),resultOk=saved.completed,derogationOk=saved.completed;
  function collectEvidence(){
    return {source:document.getElementById('validitySource')?.value.trim()||saved.evidence?.source||'',norm:document.getElementById('validityNorm')?.value.trim()||saved.evidence?.norm||'',date:document.getElementById('validityDate')?.value||saved.evidence?.date||'',url:document.getElementById('validityUrl')?.value.trim()||saved.evidence?.url||''};
  }
  function render(){
    const step=steps[current],percent=Math.round(((current+1)/steps.length)*100);
    visited.add(current);
    document.getElementById('activityDialogContent').innerHTML=`<div class="validity-tutorial"><header class="source-hero validity-hero"><div><span class="module-label">Guía paso a paso</span><p class="suin-eyebrow">${step.eyebrow}</p><h2 id="activityDialogTitle">${step.title}</h2><p>${step.instruction}</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de consulta del estado informado"></header><div class="suin-progress" role="progressbar" aria-label="Progreso de la guía" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div><nav class="suin-step-dots validity-dots" aria-label="Pasos de verificación">${steps.map((item,index)=>`<button type="button" data-validity-step="${index}" class="${index===current?'active':''} ${visited.has(index)?'visited':''}" aria-label="Ir al paso ${index+1}" aria-current="${index===current?'step':'false'}">${index+1}</button>`).join('')}</nav><section class="suin-stage validity-stage">${step.content}</section><footer class="suin-navigation"><button type="button" class="secondary-btn compact" id="validityPrevious" ${current===0?'disabled':''}>← Anterior</button><span>Paso ${current+1} de ${steps.length}</span><button type="button" class="primary-btn compact" id="validityNext" ${current===steps.length-1?'disabled':''}>Siguiente →</button></footer></div>`;
    attach();
  }
  function attach(){
    document.getElementById('validityPrevious').addEventListener('click',()=>{if(current>0){current--;render();}});
    document.getElementById('validityNext').addEventListener('click',()=>{if(current<steps.length-1){current++;render();}});
    document.querySelectorAll('[data-validity-step]').forEach(button=>button.addEventListener('click',()=>{current=Number(button.dataset.validityStep);render();}));
    document.querySelectorAll('.validity-result').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.validity-result').forEach(item=>item.classList.remove('correct','incorrect'));resultOk=button.dataset.validityResult==='correct';button.classList.add(resultOk?'correct':'incorrect');document.getElementById('validityResultFeedback').textContent=resultOk?'Correcto: coincide la identificación normativa completa.':'Está relacionado, pero no corresponde exactamente a la norma que buscas verificar.';}));
    document.querySelectorAll('.validity-note').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.validity-note').forEach(item=>item.classList.remove('selected'));button.classList.add('selected');const messages={vigencia:'El estado informado indica afectaciones registradas sobre el texto, sin reemplazar el análisis jurídico cuando haya duda.',modificaciones:'Las modificaciones muestran si el contenido fue cambiado por normas posteriores.',reglamentacion:'La reglamentación ayuda a entender cómo se desarrolla o aplica la ley.',concordancias:'Las concordancias conectan la norma con disposiciones relacionadas.'};document.getElementById('validityNoteFeedback').textContent=messages[button.dataset.note];}));
    document.querySelectorAll('.derogation-choice').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.derogation-choice').forEach(item=>item.classList.remove('correct','incorrect'));derogationOk=button.dataset.derogation==='expresa';button.classList.add(derogationOk?'correct':'incorrect');document.getElementById('derogationFeedback').textContent=derogationOk?'Correcto: la derogación es expresa porque la norma posterior lo dice directamente.':'No exactamente. Si la norma posterior lo declara de forma directa, es derogación expresa.';}));
    document.getElementById('finishValidityTutorial')?.addEventListener('click',()=>{
      const evidence=collectEvidence(),checks=[...document.querySelectorAll('.validity-final-check')],decision=document.getElementById('validityDecision').value.trim(),feedback=document.getElementById('validityFinalFeedback');
      if(!resultOk){feedback.className='feedback-error';feedback.textContent='Antes de finalizar, identifica correctamente la norma en el paso 3.';return;}
      if(!derogationOk){feedback.className='feedback-error';feedback.textContent='Antes de finalizar, responde correctamente la mini decisión sobre derogación expresa.';return;}
      if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Completa el checklist final de verificación.';return;}
      if(Object.values(evidence).some(value=>!value)){feedback.className='feedback-error';feedback.textContent='Completa la evidencia del paso 7: fuente, norma, fecha y enlace.';return;}
      if(decision.length<90){feedback.className='feedback-error';feedback.textContent='Escribe una conclusión más completa sobre fuente oficial, estado informado, afectaciones y trazabilidad.';return;}
      appState.resources[key]={response:decision,evidence,completed:true,updated:new Date().toISOString(),activity:'validity-verification-tutorial-v1'};saveState();
      feedback.className='feedback-success';feedback.textContent='Guía completada. La verificación quedó registrada en tu progreso.';
      setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(2);},900);
    });
  }
  document.getElementById('activityDialog').showModal();
  render();
}

function openSourceClassificationExercise(){
  const key=resourceKey(2,3),saved=appState.resources[key]||{};
  const sources=[
    {id:'suin',name:'SUIN-Juriscol',hint:'Sistema oficial de información normativa colombiano.',type:'primaria',level:'alta',feedback:'Es fuente primaria y de alta confiabilidad porque permite consultar normas oficiales, datos de identificación, estado informado, afectaciones y trazabilidad.'},
    {id:'corte',name:'Relatoría de la Corte Constitucional',hint:'Portal institucional con providencias y datos de identificación.',type:'primaria',level:'alta',feedback:'Es fuente primaria y de alta confiabilidad para jurisprudencia constitucional, siempre que se verifique la providencia completa y sus datos.'},
    {id:'articulo',name:'Artículo académico de revista jurídica',hint:'Texto escrito por especialistas que analiza una norma o sentencia.',type:'secundaria',level:'media',feedback:'Es fuente secundaria: ayuda a interpretar y argumentar, pero debe contrastarse con la norma o sentencia oficial.'},
    {id:'boletin',name:'Boletín explicativo de una universidad',hint:'Material pedagógico que resume cambios normativos.',type:'secundaria',level:'media',feedback:'Es fuente secundaria de uso condicionado. Puede orientar, pero no reemplaza la fuente primaria oficial.'},
    {id:'blog',name:'Blog jurídico sin fecha ni autor institucional',hint:'Entrada que copia fragmentos de una ley sin enlazar fuente oficial.',type:'informal',level:'baja',feedback:'Es fuente informal y de baja confiabilidad: no garantiza autoridad, actualización ni trazabilidad.'},
    {id:'redes',name:'Captura de pantalla compartida en redes sociales',hint:'Imagen con texto normativo sin enlace ni fecha verificable.',type:'informal',level:'baja',feedback:'Es fuente informal. Puede servir como pista, pero no como soporte jurídico principal.'}
  ];
  document.getElementById('activityDialog').classList.add('suin-dialog','source-exercise-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="source-exercise">
    <header class="source-hero exercise-hero">
      <div><span class="module-label">Ejercicio interactivo</span><h2 id="activityDialogTitle">Clasificación de fuentes jurídicas con retroalimentación</h2><p>Clasifica seis fuentes según su tipo y nivel de confiabilidad. Lexia te explicará el criterio después de cada revisión.</p></div>
      <img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía del ejercicio de clasificación">
    </header>
    <section class="exercise-instructions">
      <span>Reto</span>
      <p>Para cada fuente, selecciona si es <strong>primaria</strong>, <strong>secundaria</strong> o <strong>informal</strong>, y asigna su confiabilidad: <strong>alta</strong>, <strong>media</strong> o <strong>baja</strong>. Luego escribe una justificación breve.</p>
    </section>
    <section class="classification-board">
      ${sources.map(source=>`<article class="classification-card" data-source-card="${source.id}">
        <div class="classification-heading"><span>${esc(source.name)}</span><p>${esc(source.hint)}</p></div>
        <div class="classification-controls">
          <label>Tipo de fuente<select class="source-type-select" data-source="${source.id}" data-correct="${source.type}">
            <option value="">Selecciona...</option><option value="primaria">Primaria</option><option value="secundaria">Secundaria</option><option value="informal">Informal</option>
          </select></label>
          <label>Confiabilidad<select class="source-level-select" data-source="${source.id}" data-correct="${source.level}">
            <option value="">Selecciona...</option><option value="alta">Alta</option><option value="media">Media</option><option value="baja">Baja</option>
          </select></label>
        </div>
        <label class="classification-justify">Justificación breve<textarea class="source-justification" data-source="${source.id}" maxlength="350" placeholder="Explica el criterio usado...">${esc(saved.answers?.[source.id]?.justification||'')}</textarea></label>
        <p class="classification-feedback" id="classificationFeedback-${source.id}" role="status"></p>
      </article>`).join('')}
    </section>
    <section class="classification-summary">
      <div><span>Puntaje</span><strong id="classificationScore">${saved.score||0}%</strong><p id="classificationMessage">${saved.completed?'Actividad completada. Puedes revisar o mejorar tus respuestas.':'Revisa tus respuestas para recibir retroalimentación.'}</p></div>
      <div class="classification-actions"><button type="button" class="secondary-btn" id="checkClassification">Revisar respuestas</button><button type="button" class="primary-btn" id="finishClassification">${saved.completed?'Actualizar actividad':'Finalizar ejercicio'}</button></div>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  if(saved.answers){
    sources.forEach(source=>{
      const answer=saved.answers[source.id]||{};
      document.querySelector(`.source-type-select[data-source="${source.id}"]`).value=answer.type||'';
      document.querySelector(`.source-level-select[data-source="${source.id}"]`).value=answer.level||'';
    });
  }
  function collectClassification(){
    const answers={};
    sources.forEach(source=>{
      answers[source.id]={
        type:document.querySelector(`.source-type-select[data-source="${source.id}"]`).value,
        level:document.querySelector(`.source-level-select[data-source="${source.id}"]`).value,
        justification:document.querySelector(`.source-justification[data-source="${source.id}"]`).value.trim()
      };
    });
    return answers;
  }
  function evaluateClassification(showFeedback=true){
    const answers=collectClassification();
    let points=0;
    sources.forEach(source=>{
      const answer=answers[source.id],typeOk=answer.type===source.type,levelOk=answer.level===source.level,justOk=answer.justification.length>=25,card=document.querySelector(`[data-source-card="${source.id}"]`),feedback=document.getElementById(`classificationFeedback-${source.id}`);
      const sourceScore=(typeOk?1:0)+(levelOk?1:0)+(justOk?1:0);
      points+=sourceScore;
      card.classList.remove('correct','partial','incorrect');
      card.classList.add(sourceScore===3?'correct':sourceScore>0?'partial':'incorrect');
      if(showFeedback)feedback.textContent=`${sourceScore===3?'Correcto.':sourceScore>0?'Vas bien, pero falta ajustar.':'Revisa esta fuente.'} ${source.feedback} ${justOk?'':'Añade una justificación más clara.'}`;
    });
    const score=Math.round(points/(sources.length*3)*100);
    document.getElementById('classificationScore').textContent=`${score}%`;
    document.getElementById('classificationMessage').textContent=score>=80?'Muy bien: clasificas fuentes con criterio jurídico y académico.':score>=60?'Buen avance: revisa las tarjetas marcadas como parciales.':'Aún necesitas reforzar tipo, confiabilidad o justificación.';
    return {answers,score};
  }
  document.getElementById('checkClassification').addEventListener('click',()=>evaluateClassification(true));
  document.getElementById('finishClassification').addEventListener('click',()=>{
    const result=evaluateClassification(true);
    if(result.score<80){document.getElementById('classificationMessage').textContent='Para completar el ejercicio necesitas al menos 80%. Revisa la retroalimentación de Lexia.';return;}
    appState.resources[key]={answers:result.answers,response:Object.values(result.answers).map(item=>item.justification).join(' | '),score:result.score,completed:true,updated:new Date().toISOString(),activity:'source-classification-exercise-v1'};saveState();
    document.getElementById('classificationMessage').textContent='Ejercicio completado. La actividad quedó registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(2);},900);
  });
}

function openValidityMission(){
  const key=resourceKey(2,4),saved=appState.resources[key]||{};
  const defaultData={facts:[],normType:'Ley',normNumber:'1581',normYear:'2012',article:'15',webSource:'',officialSource:'',officialUrl:'',consultDate:'',status:'',risks:[],decision:'',selfScores:{identificacion:0,contraste:0,vigencia:0,evidencia:0,argumento:0}};
  let data={...defaultData,...(saved.missionData||{})},step=0,hints=Number(saved.hints||0);
  const stages=[
    {short:'Caso',title:'Comprende la situación'},
    {short:'Datos',title:'Identifica la norma'},
    {short:'Contraste',title:'Compara fuentes'},
    {short:'Estado',title:'Determina el estado informado'},
    {short:'Evidencia',title:'Registra trazabilidad'},
    {short:'Decisión',title:'Justifica el uso'},
    {short:'Rúbrica',title:'Revisa y entrega'}
  ];
  function missionScore(){
    let score=0;
    if(data.facts.length>=3)score+=10;
    if(data.normType&&data.normNumber&&data.normYear&&data.article)score+=15;
    if(data.webSource.length>=20&&data.officialSource)score+=15;
    if(data.status==='vigente-con-verificacion'||data.status==='modificada-con-advertencia')score+=15;
    if(data.officialUrl.startsWith('http')&&data.consultDate)score+=15;
    if(data.risks.length>=2)score+=10;
    if(data.decision.trim().split(/\s+/).filter(Boolean).length>=90)score+=20;
    return score;
  }
  function saveDraft(){appState.resources[key]={...(appState.resources[key]||{}),missionData:data,hints,completed:Boolean(saved.completed),updated:new Date().toISOString()};saveState();}
  function collect(){
    const value=id=>document.getElementById(id)?.value.trim();
    if(step===0)data.facts=[...document.querySelectorAll('.validity-mission-fact.selected')].map(item=>item.dataset.fact);
    if(step===1){data.normType=value('vmNormType')||data.normType;data.normNumber=value('vmNormNumber')||data.normNumber;data.normYear=value('vmNormYear')||data.normYear;data.article=value('vmArticle')||data.article;}
    if(step===2){data.webSource=value('vmWebSource')||data.webSource;data.officialSource=value('vmOfficialSource')||data.officialSource;}
    if(step===3){data.status=document.querySelector('input[name="vmStatus"]:checked')?.value||data.status;data.risks=[...document.querySelectorAll('.vm-risk:checked')].map(item=>item.value);}
    if(step===4){data.officialUrl=value('vmOfficialUrl')||data.officialUrl;data.consultDate=value('vmConsultDate')||data.consultDate;}
    if(step===5)data.decision=value('vmDecision')||data.decision;
    if(step===6)document.querySelectorAll('.vm-self-score').forEach(select=>data.selfScores[select.dataset.criterion]=Number(select.value));
    saveDraft();
  }
  function content(){
    if(step===0)return `<div class="validity-mission-case"><span>Situación jurídica digital 2</span><h3>La norma encontrada en internet</h3><p>Camila prepara un trabajo sobre protección de datos personales. Encuentra en una página no oficial un fragmento del artículo 15 de la Ley 1581 de 2012. El sitio no muestra fecha de actualización, no enlaza a SUIN-Juriscol y resume el contenido. Antes de citarlo, Camila debe consultar en SUIN-Juriscol el estado informado, las afectaciones, modificaciones y concordancias de la norma, y contrastar la información necesaria con fuentes oficiales correspondientes.</p><div class="validity-mission-facts"><button type="button" class="validity-mission-fact" data-fact="fuente-no-oficial">Fuente no oficial</button><button type="button" class="validity-mission-fact" data-fact="sin-fecha">No muestra fecha</button><button type="button" class="validity-mission-fact" data-fact="ley-1581">Ley 1581 de 2012</button><button type="button" class="validity-mission-fact" data-fact="articulo-15">Artículo 15</button><button type="button" class="validity-mission-fact" data-fact="requiere-vigencia">Debe consultar estado informado y afectaciones</button><button type="button" class="validity-mission-fact" data-fact="redes-sociales">Publicado en redes sociales</button></div><p class="mission-status" id="vmStageStatus">Selecciona los hechos relevantes para orientar la verificación.</p></div>`;
    if(step===1)return `<div class="mission-form validity-mission-form"><label>Tipo de norma<input id="vmNormType" value="${esc(data.normType)}"></label><label>Número<input id="vmNormNumber" value="${esc(data.normNumber)}"></label><label>Año<input id="vmNormYear" value="${esc(data.normYear)}"></label><label>Artículo<input id="vmArticle" value="${esc(data.article)}"></label><p class="mission-status" id="vmStageStatus">Estos datos permiten hacer una búsqueda precisa en fuente oficial.</p></div>`;
    if(step===2)return `<div class="vm-contrast-grid"><article><span>Versión encontrada</span><h3>Fuente no oficial</h3><textarea id="vmWebSource" maxlength="900" placeholder="Describe lo que encontraste: página, ausencia de fecha, resumen, falta de enlace oficial...">${esc(data.webSource)}</textarea></article><article><span>Fuente para contrastar</span><h3>Fuente oficial</h3><select id="vmOfficialSource"><option value="">Selecciona...</option><option ${data.officialSource==='SUIN-Juriscol'?'selected':''}>SUIN-Juriscol</option><option ${data.officialSource==='Diario Oficial'?'selected':''}>Diario Oficial</option><option ${data.officialSource==='Gestor Normativo'?'selected':''}>Gestor Normativo</option></select><p>La fuente oficial permite revisar identificación, estado informado, afectaciones y trazabilidad.</p><a href="https://www.suin-juriscol.gov.co/" target="_blank" rel="noopener noreferrer">Abrir SUIN-Juriscol ↗</a></article></div><p class="mission-status" id="vmStageStatus">Contrasta la fuente encontrada con una fuente oficial antes de decidir.</p>`;
    if(step===3)return `<div class="vm-status-panel"><fieldset><legend>Estado que asignas después de consultar y contrastar</legend><label><input type="radio" name="vmStatus" value="vigente-con-verificacion" ${data.status==='vigente-con-verificacion'?'checked':''}> Puede usarse si se cita la fuente oficial y se registra la fecha.</label><label><input type="radio" name="vmStatus" value="modificada-con-advertencia" ${data.status==='modificada-con-advertencia'?'checked':''}> Puede usarse con advertencia si presenta modificaciones, afectaciones o concordancias relevantes.</label><label><input type="radio" name="vmStatus" value="usar-blog" ${data.status==='usar-blog'?'checked':''}> Se puede citar directamente el blog porque el texto parece correcto.</label></fieldset><div class="vm-risk-list"><h3>Riesgos detectados</h3><label><input type="checkbox" class="vm-risk" value="sin-trazabilidad" ${data.risks.includes('sin-trazabilidad')?'checked':''}> Falta de trazabilidad</label><label><input type="checkbox" class="vm-risk" value="texto-resumido" ${data.risks.includes('texto-resumido')?'checked':''}> Texto resumido o incompleto</label><label><input type="checkbox" class="vm-risk" value="sin-vigencia" ${data.risks.includes('sin-vigencia')?'checked':''}> No permite revisar estado informado o afectaciones</label><label><input type="checkbox" class="vm-risk" value="sin-autoridad" ${data.risks.includes('sin-autoridad')?'checked':''}> No identifica autoridad responsable</label></div><p class="mission-status" id="vmStageStatus">No cites directamente la fuente no oficial. Úsala solo como pista.</p></div>`;
    if(step===4)return `<div class="validity-evidence-form"><label>Enlace oficial<input id="vmOfficialUrl" value="${esc(data.officialUrl)}" placeholder="https://..."></label><label>Fecha de consulta<input id="vmConsultDate" type="date" value="${esc(data.consultDate)}"></label><label class="wide">Registro sugerido<input value="${esc(`${data.normType} ${data.normNumber} de ${data.normYear}, artículo ${data.article}. Fuente: ${data.officialSource||'fuente oficial'}. Fecha de consulta: ${data.consultDate||'pendiente'}.`)}" readonly></label></div><p class="mission-status" id="vmStageStatus">El registro permite recuperar y defender la fuente usada.</p>`;
    if(step===5)return `<div class="mission-decision"><div class="lexia-decision"><img src="assets/lexia-variantes/lexia-mini.png" alt=""><p><strong>Lexia te recuerda:</strong> tu decisión debe decir qué fuente usarás, por qué descartas o condicionas la fuente no oficial y qué evidencia registraste.</p></div><label for="vmDecision"><strong>Decisión argumentada</strong></label><textarea id="vmDecision" maxlength="1800" placeholder="Redacta mínimo 90 palabras...">${esc(data.decision)}</textarea><div class="mission-writing-checks"><span id="vmDecisionLength">${data.decision.trim()?data.decision.trim().split(/\s+/).length:0} palabras</span><span>✓ Fuente oficial</span><span>✓ Estado informado</span><span>✓ Riesgos</span><span>✓ Trazabilidad</span></div><p class="mission-status" id="vmStageStatus">Mínimo 90 palabras para completar la misión.</p></div>`;
    const score=missionScore();
    return `<div class="mission-review"><div class="mission-rubric"><h3>Rúbrica de autoevaluación</h3>${[['identificacion','Identificación normativa',15],['contraste','Contraste de fuentes',20],['vigencia','Análisis del estado informado',20],['evidencia','Trazabilidad',20],['argumento','Decisión argumentada',25]].map(([id,label,weight])=>`<label><span>${label}<small>${weight}%</small></span><select class="vm-self-score" data-criterion="${id}"><option value="0" ${data.selfScores[id]===0?'selected':''}>Pendiente</option><option value="1" ${data.selfScores[id]===1?'selected':''}>Inicial</option><option value="2" ${data.selfScores[id]===2?'selected':''}>Adecuado</option><option value="3" ${data.selfScores[id]===3?'selected':''}>Logrado</option></select></label>`).join('')}</div><div class="mission-score-card"><span>Puntaje estimado</span><strong id="vmScore">${score}%</strong><p id="vmScoreMessage">${score>=80?'Muy buen trabajo: la verificación está bien sustentada.':score>=60?'Cumple lo esencial, pero puedes fortalecer evidencia o argumento.':'Aún faltan datos clave para una verificación sólida.'}</p><button type="button" class="primary-btn" id="submitValidityMission">Entregar misión</button></div></div><div class="mission-summary"><h3>Resumen</h3><dl><dt>Norma</dt><dd>${esc(`${data.normType} ${data.normNumber} de ${data.normYear}, art. ${data.article}`)}</dd><dt>Fuente oficial</dt><dd>${esc(data.officialSource||'Pendiente')}</dd><dt>Estado</dt><dd>${esc(data.status||'Pendiente')}</dd><dt>Riesgos</dt><dd>${esc(data.risks.join(', ')||'Pendiente')}</dd></dl></div><p class="mission-status" id="vmStageStatus">Revisa antes de entregar. Para completar la misión se requiere una decisión de mínimo 90 palabras.</p>`;
  }
  function render(){
    const percent=Math.round(((step+1)/stages.length)*100),stage=stages[step];
    document.getElementById('activityDialogContent').innerHTML=`<div class="validity-mission"><header class="mission-hero vm-hero"><div><span class="module-label">Situación jurídica digital</span><p class="suin-eyebrow">Etapa ${step+1} · ${stage.short}</p><h2 id="activityDialogTitle">${stage.title}</h2><p>Resuelve un caso de consulta del estado informado y contraste de fuentes oficiales.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de la misión de consulta normativa"></header><div class="suin-progress" role="progressbar" aria-label="Progreso de la situación jurídica" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><span style="width:${percent}%"></span></div><nav class="mission-map" aria-label="Etapas de la misión">${stages.map((item,index)=>`<button type="button" data-vm-step="${index}" class="${index===step?'active':''} ${index<step?'visited':''}"><span>${index+1}</span><small>${item.short}</small></button>`).join('')}</nav><section class="mission-stage validity-mission-stage">${content()}</section><div class="mission-assistance"><button type="button" class="lexia-hint-btn" id="vmHintButton">💡 Pedir pista a Lexia</button><p id="vmHint" role="status">Intenta resolver primero; Lexia puede darte una pista por etapa.</p></div><footer class="suin-navigation"><button type="button" class="secondary-btn compact" id="vmPrevious" ${step===0?'disabled':''}>← Anterior</button><span>Etapa ${step+1} de ${stages.length}</span><button type="button" class="primary-btn compact" id="vmNext" ${step===stages.length-1?'disabled':''}>Guardar y continuar →</button></footer></div>`;
    attach();
  }
  function attach(){
    document.querySelectorAll('[data-vm-step]').forEach(button=>button.addEventListener('click',()=>{collect();step=Number(button.dataset.vmStep);render();}));
    document.getElementById('vmPrevious').addEventListener('click',()=>{collect();if(step>0){step--;render();}});
    document.getElementById('vmNext').addEventListener('click',()=>{collect();if(step<stages.length-1){step++;render();}});
    document.querySelectorAll('.validity-mission-fact').forEach(button=>{if(data.facts.includes(button.dataset.fact))button.classList.add('selected');button.addEventListener('click',()=>{button.classList.toggle('selected');collect();document.getElementById('vmStageStatus').textContent=`${data.facts.length} hecho(s) seleccionado(s).`;});});
    document.getElementById('vmDecision')?.addEventListener('input',event=>document.getElementById('vmDecisionLength').textContent=`${event.target.value.trim()?event.target.value.trim().split(/\s+/).length:0} palabras`);
    document.getElementById('vmHintButton').addEventListener('click',()=>{const messages=['Elige hechos que afecten la confiabilidad: fuente, fecha, norma y necesidad de verificar.','La identificación mínima evita confundir normas relacionadas con la norma exacta.','La fuente no oficial puede orientar, pero el soporte debe venir de la fuente oficial.','Selecciona riesgos que expliquen por qué no basta con copiar el blog.','Sin enlace y fecha no hay trazabilidad suficiente.','No solo digas “sí se usa”: explica condiciones y evidencia.','Si el puntaje es bajo, vuelve a etapas anteriores y completa datos.'];hints++;document.getElementById('vmHint').innerHTML=`<strong>Pista de Lexia:</strong> ${messages[step]}`;saveDraft();});
    document.getElementById('submitValidityMission')?.addEventListener('click',()=>{collect();const score=missionScore(),words=data.decision.trim()?data.decision.trim().split(/\s+/).length:0,status=document.getElementById('vmStageStatus');if(words<90){status.className='mission-status invalid';status.textContent=`Tu misión tiene ${words} palabras. Completa una decisión de mínimo 90 palabras para registrarla.`;return;}appState.resources[key]={missionData:data,response:data.decision,score,hints,completed:true,updated:new Date().toISOString(),activity:'validity-mission-v1'};saveState();status.className='mission-status valid';status.textContent=`Misión entregada con ${score}%. La actividad quedó registrada en tu progreso.`;setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(2);},1000);});
  }
  document.getElementById('activityDialog').classList.add('suin-dialog','mission-dialog','validity-mission-dialog');
  document.getElementById('activityDialog').showModal();
  render();
}

function openOrganizationIntroVideo(){
  const key=resourceKey(3,0),saved=appState.resources[key]||{};
  const scenes=[
    {title:'El problema: guardar no es organizar',tag:'Escena 1',icon:'📚',text:'Mateo, estudiante de Derecho, tiene veinte pestañas abiertas, capturas en el celular y enlaces guardados sin nombre. Cuando necesita una sentencia, no logra recuperarla.'},
    {title:'Consecuencia académica',tag:'Escena 2',icon:'⚠️',text:'Si no puedes volver a encontrar una fuente, tampoco puedes defender con seguridad su cita, su fecha de consulta ni su vigencia.'},
    {title:'Organizar es registrar evidencia',tag:'Escena 3',icon:'🧾',text:'Una fuente jurídica debe quedar registrada con tipo, título, autoridad, enlace, fecha de consulta, estado o condición de la fuente —vigencia, cuando aplique— y uso dentro del trabajo.'},
    {title:'Clasificar antes de acumular',tag:'Escena 4',icon:'🗂️',text:'No todas las fuentes cumplen la misma función: una norma puede ser soporte principal, una doctrina puede ser apoyo y una captura solo una pista inicial.'},
    {title:'La matriz como memoria del proceso',tag:'Escena 5',icon:'📊',text:'Una matriz permite comparar fuentes, evitar duplicados, recuperar documentos y explicar cómo se construyó la investigación.'},
    {title:'Regla de Lexia',tag:'Escena 6',icon:'✅',text:'Fuente que no puedes identificar, recuperar y citar con fecha es una fuente débil. Ordenar es parte del rigor jurídico.'}
  ];
  const durationPerScene=18,totalDuration=durationPerScene*scenes.length;
  let elapsed=Math.round((saved.watchProgress||0)*totalDuration),timer=null,playing=false,maxProgress=saved.completed?1:(saved.watchProgress||0);
  document.getElementById('activityDialog').classList.add('suin-dialog','video-dialog','org-video-dialog');
  function render(){
    const sceneIndex=Math.min(scenes.length-1,Math.floor(elapsed/durationPerScene)),scene=scenes[sceneIndex],percent=Math.min(100,Math.round((elapsed/totalDuration)*100));
    maxProgress=Math.max(maxProgress,elapsed/totalDuration);
    document.getElementById('activityDialogContent').innerHTML=`<div class="org-video">
      <header class="org-video-hero"><div><span class="module-label">Recurso audiovisual interactivo · ${Math.round(totalDuration/60)} min</span><h2 id="activityDialogTitle">Organizar fuentes jurídicas para investigar mejor</h2><p>Lexia presenta una situación frecuente: guardar enlaces sin gestión y no poder recuperar una fuente cuando se necesita.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía del recurso audiovisual interactivo"></header>
      <section class="org-video-stage">
        <div class="org-video-visual"><span class="org-scene-icon">${scene.icon}</span><div class="org-scene-card"><span>${scene.tag}</span><h3>${scene.title}</h3><p>${scene.text}</p></div></div>
        <aside class="org-video-notes"><h3>Ideas clave</h3><ul><li>Guardar enlaces no equivale a gestionar información.</li><li>La fecha de consulta y el enlace sostienen la trazabilidad.</li><li>La matriz ayuda a recuperar, comparar y citar.</li></ul></aside>
      </section>
      <div class="org-video-timeline"><div class="bar"><span style="width:${percent}%"></span></div><div><strong id="orgVideoTime">${percent}% visto</strong><small>Escena ${sceneIndex+1} de ${scenes.length}</small></div></div>
      <div class="org-video-controls">
        <button type="button" class="secondary-btn compact" id="orgPrevScene" ${sceneIndex===0?'disabled':''}>← Anterior</button>
        <button type="button" class="primary-btn compact" id="orgPlayPause">${playing?'Pausar':'Reproducir'}</button>
        <button type="button" class="secondary-btn compact" id="orgNextScene" ${sceneIndex===scenes.length-1?'disabled':''}>Siguiente →</button>
        <button type="button" class="primary-btn compact" id="completeOrgVideo" ${saved.completed?'disabled':''}>${saved.completed?'Actividad completada ✓':'Marcar completado'}</button>
      </div>
      <details class="org-video-transcript"><summary>Ver guion completo</summary><ol>${scenes.map(item=>`<li><strong>${item.title}:</strong> ${item.text}</li>`).join('')}</ol></details>
      <p id="orgVideoFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso.':'Observa al menos el 80% para registrar la actividad.'}</p>
    </div>`;
    attach();
  }
  function tick(){
    if(!playing)return;
    elapsed=Math.min(totalDuration,elapsed+1);
    if(elapsed>=totalDuration){playing=false;clearInterval(timer);}
    appState.resources[key]={...(appState.resources[key]||{}),watchProgress:Math.max(maxProgress,elapsed/totalDuration),completed:Boolean(appState.resources[key]?.completed),updated:new Date().toISOString(),activity:'organization-video-draft'};saveState();
    render();
  }
  function attach(){
    document.getElementById('orgPlayPause').addEventListener('click',()=>{
      playing=!playing;
      if(playing){clearInterval(timer);timer=setInterval(tick,1000);}else clearInterval(timer);
      render();
    });
    document.getElementById('orgPrevScene').addEventListener('click',()=>{elapsed=Math.max(0,elapsed-durationPerScene);render();});
    document.getElementById('orgNextScene').addEventListener('click',()=>{elapsed=Math.min(totalDuration,elapsed+durationPerScene);render();});
    document.getElementById('completeOrgVideo').addEventListener('click',()=>{
      const progress=Math.max(maxProgress,elapsed/totalDuration),feedback=document.getElementById('orgVideoFeedback');
      if(progress<.8){feedback.className='feedback-error';feedback.textContent='Observa al menos el 80% del video interactivo antes de finalizar.';return;}
      appState.resources[key]={response:'Recurso audiovisual interactivo sobre organización de fuentes jurídicas completado.',completed:true,watchProgress:progress,updated:new Date().toISOString(),activity:'organization-audiovisual-interactive-v1'};saveState();
      feedback.className='feedback-success';feedback.textContent='Video completado. La actividad quedó registrada en tu progreso.';
      clearInterval(timer);playing=false;
      setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(3);},900);
    });
  }
  document.getElementById('activityDialog').addEventListener('close',()=>{clearInterval(timer);playing=false;},{once:true});
  document.getElementById('activityDialog').showModal();
  render();
}

function openLegalSourceMatrix(){
  const key=resourceKey(3,1),saved=appState.resources[key]||{};
  const defaultRows=[
    {type:'Norma',title:'Ley 1581 de 2012, artículo 15',authority:'Congreso de la República',topic:'Protección de datos personales',url:'https://www.suin-juriscol.gov.co/',date:'',status:'Vigencia por verificar',use:'Fuente principal',notes:'Ejemplo: registrar enlace oficial y fecha real de consulta.'},
    {type:'Jurisprudencia',title:'',authority:'',topic:'',url:'',date:'',status:'Pendiente de verificar',use:'',notes:''},
    {type:'Doctrina',title:'',authority:'',topic:'',url:'',date:'',status:'No aplica',use:'',notes:''}
  ];
  let rows=Array.isArray(saved.rows)&&saved.rows.length?saved.rows:defaultRows;
  document.getElementById('activityDialog').classList.add('suin-dialog','matrix-dialog');
  function emptyRow(){return {type:'',title:'',authority:'',topic:'',url:'',date:'',status:'',use:'',notes:''};}
  function collect(){
    rows=[...document.querySelectorAll('.matrix-row-card')].map(card=>({
      type:card.querySelector('[data-field="type"]').value,
      title:card.querySelector('[data-field="title"]').value.trim(),
      authority:card.querySelector('[data-field="authority"]').value.trim(),
      topic:card.querySelector('[data-field="topic"]').value.trim(),
      url:card.querySelector('[data-field="url"]').value.trim(),
      date:card.querySelector('[data-field="date"]').value,
      status:card.querySelector('[data-field="status"]').value,
      use:card.querySelector('[data-field="use"]').value,
      notes:card.querySelector('[data-field="notes"]').value.trim()
    }));
    appState.resources[key]={...(appState.resources[key]||{}),rows,completed:Boolean(appState.resources[key]?.completed),updated:new Date().toISOString(),activity:'legal-organization-templates-draft'};saveState();
    return rows;
  }
  function rowComplete(row){
    return row.type&&row.title&&row.authority&&row.topic&&row.url.startsWith('http')&&row.date&&row.status&&row.use;
  }
  function downloadTemplateFile(name,content,type='text/plain'){
    const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=name;link.click();URL.revokeObjectURL(url);
  }
  function csvValue(value){return `"${String(value??'').replace(/"/g,'""')}"`;}
  function downloadMatrix(){
    collect();
    const headers=['Tipo','Identificación','Autoridad','Tema jurídico','Enlace','Fecha de consulta','Estado o condición','Uso','Observaciones'];
    const body=rows.map(row=>[row.type,row.title,row.authority,row.topic,row.url,row.date,row.status,row.use,row.notes].map(csvValue).join(','));
    downloadTemplateFile('matriz-registro-fuentes-lexia.csv',[headers.map(csvValue).join(','),...body].join('\n'),'text/csv');
  }
  function downloadFolderGuide(){
    downloadTemplateFile('estructura-carpetas-juridicas-lexia.txt',[
      'ESTRUCTURA SUGERIDA DE CARPETAS - LEXIA',
      '',
      '01_normas',
      '02_jurisprudencia',
      '03_doctrina',
      '04_fuentes_institucionales',
      '05_pendiente_verificacion',
      '06_documentos_producidos',
      '',
      'Regla de nombre sugerida:',
      'tipo_numero-o-radicado_anio_tema_breve_fecha-consulta',
      '',
      'Ejemplo:',
      'ley_1581_2012_datos_personales_2026-08-10'
    ].join('\n'));
  }
  function downloadClassificationTable(){
    downloadTemplateFile('tabla-rapida-clasificacion-fuentes-lexia.csv',[
      ['Tipo de fuente','Criterio de identificación','Estado o condición','Uso recomendado'].map(csvValue).join(','),
      ['Norma','Tipo, número, año, autoridad y enlace oficial','Vigencia o afectaciones cuando aplique','Fuente principal'].map(csvValue).join(','),
      ['Jurisprudencia','Corporación, sala, radicado, fecha y enlace oficial','Verificación de origen e integridad','Fuente principal o apoyo argumentativo'].map(csvValue).join(','),
      ['Doctrina','Autor, título, publicación, año y enlace','Actualización y pertinencia','Apoyo argumentativo'].map(csvValue).join(','),
      ['Fuente institucional','Entidad, título, fecha y enlace','Competencia, actualización y alcance','Contexto o apoyo'].map(csvValue).join(','),
      ['Fuente informal','Origen no institucional o sin datos suficientes','Pendiente de verificar','Solo pista inicial o descartar'].map(csvValue).join(',')
    ].join('\n'),'text/csv');
  }
  function render(){
    const completed=rows.filter(rowComplete).length;
    document.getElementById('activityDialogContent').innerHTML=`<div class="legal-matrix">
      <header class="matrix-hero"><div><span class="module-label">Plantillas descargables</span><h2 id="activityDialogTitle">Plantillas descargables de organización jurídica</h2><p>Lexia reúne tres ayudas para ordenar tus fuentes: matriz de registro, estructura de carpetas y tabla rápida de clasificación. La matriz interactiva funciona como componente práctico editable.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de las plantillas de organización"></header>
      <section class="matrix-guidance"><span>Kit de organización</span><p><strong>1.</strong> Matriz de registro de fuentes. <strong>2.</strong> Estructura de carpetas digitales. <strong>3.</strong> Tabla rápida de clasificación por tipo, autoridad, tema, estado o condición de la fuente —vigencia, cuando aplique— y utilidad.</p></section>
      <section class="matrix-board">
        ${rows.map((row,index)=>`<article class="matrix-row-card ${rowComplete(row)?'complete':''}" data-row="${index}">
          <div class="matrix-row-heading"><strong>Fuente ${index+1}</strong><button type="button" class="matrix-delete" data-delete-row="${index}" ${rows.length<=1?'disabled':''}>Eliminar</button></div>
          <div class="matrix-fields">
            <label>Tipo<select data-field="type"><option value="">Selecciona...</option>${['Norma','Jurisprudencia','Doctrina','Fuente institucional','Fuente informal'].map(item=>`<option ${row.type===item?'selected':''}>${item}</option>`).join('')}</select></label>
            <label>Identificación<input data-field="title" value="${esc(row.title)}" placeholder="Ej.: Ley 1581 de 2012, Sentencia T-..."></label>
            <label>Autoridad<input data-field="authority" value="${esc(row.authority)}" placeholder="Entidad, corte, autor o institución"></label>
            <label>Tema jurídico<input data-field="topic" value="${esc(row.topic)}" placeholder="Ej.: habeas data, vigencia normativa"></label>
            <label class="wide">Enlace<input data-field="url" value="${esc(row.url)}" placeholder="https://..."></label>
            <label>Fecha de consulta<input data-field="date" type="date" value="${esc(row.date)}"></label>
            <label>Estado o condición<select data-field="status"><option value="">Selecciona...</option>${['Vigente','Modificada','Derogada','Vigencia por verificar','Actualizada','Pendiente de verificar','No aplica'].map(item=>`<option ${row.status===item?'selected':''}>${item}</option>`).join('')}</select></label>
            <label>Uso<select data-field="use"><option value="">Selecciona...</option>${['Fuente principal','Apoyo argumentativo','Contexto','Solo pista inicial','Descartar'].map(item=>`<option ${row.use===item?'selected':''}>${item}</option>`).join('')}</select></label>
            <label class="wide">Observaciones<textarea data-field="notes" maxlength="500" placeholder="Resumen breve, criterio de uso o advertencia de verificación.">${esc(row.notes)}</textarea></label>
          </div>
          <p class="matrix-row-feedback">${rowComplete(row)?'Registro completo: esta fuente ya tiene los datos mínimos.':'Faltan datos mínimos para que esta fuente sea recuperable y citable.'}</p>
        </article>`).join('')}
      </section>
      <section class="matrix-summary">
        <div><span>Avance de plantillas</span><strong id="matrixCompleted">${completed}/${rows.length}</strong><p id="matrixFeedback">${saved.completed?'Actividad registrada. Puedes actualizar tus plantillas.':'Completa mínimo 3 fuentes en la matriz para finalizar.'}</p></div>
        <div class="matrix-actions"><button type="button" class="secondary-btn" id="downloadMatrix">Descargar matriz CSV</button><button type="button" class="secondary-btn" id="downloadFolderGuide">Descargar estructura TXT</button><button type="button" class="secondary-btn" id="downloadClassificationTable">Descargar tabla CSV</button><button type="button" class="secondary-btn" id="addMatrixRow">Agregar fuente</button><button type="button" class="secondary-btn" id="validateMatrix">Validar matriz</button><button type="button" class="primary-btn" id="finishMatrix">${saved.completed?'Actualizar actividad':'Finalizar plantillas'}</button></div>
      </section>
    </div>`;
    attach();
  }
  function validate(showDetails=true){
    collect();
    let complete=0;
    document.querySelectorAll('.matrix-row-card').forEach((card,index)=>{
      const row=rows[index],missing=[];
      if(!row.type)missing.push('tipo');
      if(!row.title)missing.push('identificación');
      if(!row.authority)missing.push('autoridad');
      if(!row.topic)missing.push('tema');
      if(!row.url.startsWith('http'))missing.push('enlace válido');
      if(!row.date)missing.push('fecha');
      if(!row.status)missing.push('estado');
      if(!row.use)missing.push('uso');
      const ok=missing.length===0;
      if(ok)complete++;
      card.classList.toggle('complete',ok);
      card.classList.toggle('incomplete',!ok);
      card.querySelector('.matrix-row-feedback').textContent=ok?'Registro completo: puedes recuperar y citar esta fuente.':`Falta: ${missing.join(', ')}.`;
    });
    document.getElementById('matrixCompleted').textContent=`${complete}/${rows.length}`;
    if(showDetails)document.getElementById('matrixFeedback').textContent=complete>=3?'La matriz cumple el mínimo. Puedes finalizar la actividad.':'Completa al menos 3 fuentes con todos los datos mínimos.';
    return complete;
  }
  function attach(){
    document.querySelectorAll('.matrix-fields input,.matrix-fields select,.matrix-fields textarea').forEach(control=>control.addEventListener('input',()=>{collect();validate(false);}));
    document.querySelectorAll('.matrix-delete').forEach(button=>button.addEventListener('click',()=>{collect();rows.splice(Number(button.dataset.deleteRow),1);render();}));
    document.getElementById('downloadMatrix').addEventListener('click',downloadMatrix);
    document.getElementById('downloadFolderGuide').addEventListener('click',downloadFolderGuide);
    document.getElementById('downloadClassificationTable').addEventListener('click',downloadClassificationTable);
    document.getElementById('addMatrixRow').addEventListener('click',()=>{collect();rows.push(emptyRow());render();});
    document.getElementById('validateMatrix').addEventListener('click',()=>validate(true));
    document.getElementById('finishMatrix').addEventListener('click',()=>{
      const complete=validate(true),feedback=document.getElementById('matrixFeedback');
      if(complete<3){feedback.className='feedback-error';feedback.textContent='Para finalizar, completa mínimo 3 fuentes con todos los campos obligatorios.';return;}
      appState.resources[key]={rows,completed:true,response:`Plantillas de organización completadas con ${complete} fuente(s) registradas en la matriz.`,completedRows:complete,updated:new Date().toISOString(),activity:'legal-organization-templates-v1'};saveState();
      feedback.className='feedback-success';feedback.textContent='Plantillas guardadas. La actividad quedó registrada en tu progreso.';
      setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(3);},900);
    });
  }
  document.getElementById('activityDialog').showModal();
  render();
}

function openLegalTemplateGuide(){
  const key=resourceKey(3,2),saved=appState.resources[key]||{};
  const previous=saved.selection||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','classification-info-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="classification-info">
    <header class="class-info-hero"><div><span class="module-label">Guía de instrucciones</span><h2 id="activityDialogTitle">Guía para usar las plantillas de organización jurídica</h2><p>Lexia te explica cómo completar la matriz, cómo nombrar carpetas digitales y cómo usar una tabla rápida de clasificación para recuperar tus fuentes después.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de clasificación jurídica"></header>
    <section class="classification-layers">
      <article><span>1</span><strong>Tipo de fuente</strong><p>Norma, jurisprudencia, doctrina, fuente institucional o fuente informal.</p></article>
      <article><span>2</span><strong>Tema jurídico</strong><p>Área o problema: constitucional, civil, penal, administrativo, laboral, comercial, datos personales u otro.</p></article>
      <article><span>3</span><strong>Autoridad</strong><p>Quién produce o publica la fuente: Congreso, Gobierno, alta corte, entidad administrativa, academia o medio no oficial.</p></article>
      <article><span>4</span><strong>Estado o condición</strong><p>Vigencia cuando aplique; en otras fuentes, registra actualización, verificación, pertinencia o si no aplica.</p></article>
      <article><span>5</span><strong>Utilidad</strong><p>Fuente principal, apoyo argumentativo, contexto, pista inicial o descartar.</p></article>
    </section>
    <section class="classification-builder">
      <div class="class-section-heading"><span>Ejemplo práctico</span><h3>Clasifica una fuente</h3><p>Selecciona los criterios. La guía construirá una recomendación automática para ubicar la fuente en tus plantillas.</p></div>
      <div class="classification-selectors">
        <label>Tipo de fuente<select id="classType"><option value="">Selecciona...</option>${['Norma','Jurisprudencia','Doctrina','Fuente institucional','Fuente informal'].map(item=>`<option ${previous.type===item?'selected':''}>${item}</option>`).join('')}</select></label>
        <label>Tema jurídico<select id="classTopic"><option value="">Selecciona...</option>${['Constitucional','Civil','Penal','Administrativo','Laboral','Comercial','Protección de datos','Otro'].map(item=>`<option ${previous.topic===item?'selected':''}>${item}</option>`).join('')}</select></label>
        <label>Autoridad<select id="classAuthority"><option value="">Selecciona...</option>${['Congreso','Gobierno','Alta corte','Entidad administrativa','Academia','Medio no oficial'].map(item=>`<option ${previous.authority===item?'selected':''}>${item}</option>`).join('')}</select></label>
        <label>Estado o condición<select id="classStatus"><option value="">Selecciona...</option>${['Vigente','Modificada','Derogada','Vigencia por verificar','Actualizada','Pendiente de verificar','No aplica'].map(item=>`<option ${previous.status===item?'selected':''}>${item}</option>`).join('')}</select></label>
        <label>Utilidad<select id="classUse"><option value="">Selecciona...</option>${['Fuente principal','Apoyo argumentativo','Contexto','Solo pista inicial','Descartar'].map(item=>`<option ${previous.use===item?'selected':''}>${item}</option>`).join('')}</select></label>
      </div>
      <div class="classification-result-card">
        <span>Resultado automático</span>
        <strong id="classificationRoute">Completa los cinco criterios para ver la ruta de archivo.</strong>
        <p id="classificationAdvice">Lexia evaluará si la fuente puede ir al expediente principal o si requiere verificación previa.</p>
      </div>
    </section>
    <section class="classification-examples">
      <div class="class-section-heading"><span>Modelos rápidos</span><h3>Ejemplos de archivo</h3></div>
      <div class="classification-example-grid">
        <button type="button" class="class-example" data-example="norma"><strong>Ley oficial con vigencia por revisar</strong><span>Norma · Protección de datos · Congreso · Vigencia por verificar · Fuente principal</span></button>
        <button type="button" class="class-example" data-example="sentencia"><strong>Sentencia de alta corte</strong><span>Jurisprudencia · Constitucional · Alta corte · No aplica · Fuente principal</span></button>
        <button type="button" class="class-example" data-example="doctrina"><strong>Artículo académico</strong><span>Doctrina · Civil · Academia · No aplica · Apoyo argumentativo</span></button>
        <button type="button" class="class-example" data-example="captura"><strong>Captura en redes</strong><span>Fuente informal · Otro · Medio no oficial · Pendiente de verificar · Solo pista inicial</span></button>
      </div>
    </section>
    <section class="classification-checklist">
      <h3>Checklist de clasificación</h3>
      <label><input type="checkbox" class="class-check" ${saved.completed?'checked':''}> Identifiqué el tipo de fuente.</label>
      <label><input type="checkbox" class="class-check" ${saved.completed?'checked':''}> Asigné tema y autoridad responsable.</label>
      <label><input type="checkbox" class="class-check" ${saved.completed?'checked':''}> Revisé estado o necesidad de verificación.</label>
      <label><input type="checkbox" class="class-check" ${saved.completed?'checked':''}> Definí el uso dentro del trabajo.</label>
    </section>
    <section class="classification-close">
      <label for="classificationReflection"><strong>Cierre de aprendizaje</strong><span>Explica cómo archivarías una fuente jurídica para poder recuperarla después.</span></label>
      <textarea id="classificationReflection" maxlength="1000" placeholder="Ej.: La archivaría por tipo, tema, autoridad, estado y utilidad. Si está pendiente de verificar, no la usaría como fuente principal.">${esc(saved.response||'')}</textarea>
      <button type="button" class="primary-btn" id="finishClassificationInfo">${saved.completed?'Actualizar actividad':'Finalizar guía'}</button>
      <p id="classificationInfoFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso. Puedes actualizar tu reflexión.':''}</p>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  function selection(){
    return {type:document.getElementById('classType').value,topic:document.getElementById('classTopic').value,authority:document.getElementById('classAuthority').value,status:document.getElementById('classStatus').value,use:document.getElementById('classUse').value};
  }
  function updateResult(){
    const s=selection(),ready=Object.values(s).every(Boolean),route=document.getElementById('classificationRoute'),advice=document.getElementById('classificationAdvice');
    if(!ready){route.textContent='Completa los cinco criterios para ver la ruta de archivo.';advice.textContent='Lexia evaluará si la fuente puede ir al expediente principal o si requiere verificación previa.';return;}
    route.textContent=`${s.type} / ${s.topic} / ${s.authority} / ${s.status} / ${s.use}`;
    const warning=s.status==='Pendiente de verificar'||s.authority==='Medio no oficial'||s.use==='Solo pista inicial'||s.use==='Descartar';
    advice.textContent=warning?'Recomendación de Lexia: archívala como referencia pendiente o pista inicial; verifica antes de citarla.':'Recomendación de Lexia: puede ir al expediente principal si conservas enlace, fecha y datos de identificación.';
    appState.resources[key]={...(appState.resources[key]||{}),selection:s,completed:Boolean(appState.resources[key]?.completed),updated:new Date().toISOString(),activity:'legal-template-guide-draft'};saveState();
  }
  const examples={
    norma:{type:'Norma',topic:'Protección de datos',authority:'Congreso',status:'Vigencia por verificar',use:'Fuente principal'},
    sentencia:{type:'Jurisprudencia',topic:'Constitucional',authority:'Alta corte',status:'No aplica',use:'Fuente principal'},
    doctrina:{type:'Doctrina',topic:'Civil',authority:'Academia',status:'No aplica',use:'Apoyo argumentativo'},
    captura:{type:'Fuente informal',topic:'Otro',authority:'Medio no oficial',status:'Pendiente de verificar',use:'Solo pista inicial'}
  };
  document.querySelectorAll('.classification-selectors select').forEach(select=>select.addEventListener('change',updateResult));
  document.querySelectorAll('.class-example').forEach(button=>button.addEventListener('click',()=>{
    const example=examples[button.dataset.example];
    document.getElementById('classType').value=example.type;
    document.getElementById('classTopic').value=example.topic;
    document.getElementById('classAuthority').value=example.authority;
    document.getElementById('classStatus').value=example.status;
    document.getElementById('classUse').value=example.use;
    document.querySelectorAll('.class-example').forEach(item=>item.classList.remove('selected'));
    button.classList.add('selected');
    updateResult();
  }));
  document.getElementById('finishClassificationInfo').addEventListener('click',()=>{
    const s=selection(),checks=[...document.querySelectorAll('.class-check')],reflection=document.getElementById('classificationReflection').value.trim(),feedback=document.getElementById('classificationInfoFeedback');
    if(!Object.values(s).every(Boolean)){feedback.className='feedback-error';feedback.textContent='Completa los cinco criterios de clasificación.';return;}
    if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Marca el checklist completo antes de finalizar.';return;}
    if(reflection.length<70){feedback.className='feedback-error';feedback.textContent='Escribe una reflexión más completa sobre cómo recuperarías la fuente después.';return;}
    appState.resources[key]={selection:s,response:reflection,completed:true,updated:new Date().toISOString(),activity:'legal-template-guide-v1'};saveState();
    feedback.className='feedback-success';feedback.textContent='Guía completada. La actividad quedó registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(3);},900);
  });
  updateResult();
}

function openDigitalFileSelfAssessment(){
  const key=resourceKey(3,3),saved=appState.resources[key]||{};
  const sources=[
    {id:'ley',name:'Ley 1581 de 2012 · Artículo 15',desc:'Norma localizada en fuente oficial sobre protección de datos personales.',type:'Norma',use:'Fuente principal',verify:'no',folder:'01_normas',feedback:'Debe ir al expediente principal como norma oficial, conservando enlace y fecha de consulta.'},
    {id:'sentencia',name:'Sentencia T-729 de 2002',desc:'Providencia de la Corte Constitucional relacionada con habeas data.',type:'Jurisprudencia',use:'Fuente principal',verify:'no',folder:'02_jurisprudencia',feedback:'Debe clasificarse como jurisprudencia y puede ser fuente principal si se conserva la identificación completa.'},
    {id:'articulo',name:'Artículo académico sobre habeas data',desc:'Texto doctrinal que explica el alcance del derecho.',type:'Doctrina',use:'Apoyo argumentativo',verify:'no',folder:'03_doctrina',feedback:'Es doctrina: útil como apoyo, pero no reemplaza norma ni sentencia oficial.'},
    {id:'concepto',name:'Concepto institucional de autoridad administrativa',desc:'Documento explicativo publicado por una entidad pública.',type:'Fuente institucional',use:'Contexto',verify:'si',folder:'04_institucional',feedback:'Puede orientar el contexto, pero conviene verificar competencia, fecha y alcance.'},
    {id:'captura',name:'Captura de redes con fragmento de una ley',desc:'Imagen sin enlace, fecha ni autoridad verificable.',type:'Fuente informal',use:'Solo pista inicial',verify:'si',folder:'05_pendiente_verificacion',feedback:'Debe quedar como pista inicial o pendiente de verificación, nunca como soporte principal.'},
    {id:'enlace',name:'Enlace guardado sin título ni fecha',desc:'URL suelta copiada de una búsqueda anterior.',type:'Fuente informal',use:'Descartar',verify:'si',folder:'05_pendiente_verificacion',feedback:'Si no puedes identificarla, debes verificarla o descartarla para no contaminar el expediente.'}
  ];
  document.getElementById('activityDialog').classList.add('suin-dialog','file-assessment-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="file-assessment">
    <header class="file-assessment-hero"><div><span class="module-label">Situación jurídica digital 3</span><h2 id="activityDialogTitle">Organización y recuperación de información jurídica</h2><p><strong>Organiza tu expediente digital.</strong> Ayuda a Lexia a ordenar seis fuentes dispersas para preparar un trabajo jurídico con trazabilidad.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de autoevaluación"></header>
    <section class="file-case"><span>Caso práctico</span><p>Recibiste seis fuentes después de una búsqueda. Debes decidir qué tipo de fuente es cada una, cómo se usará, si requiere verificación y en qué carpeta del expediente digital debe guardarse.</p></section>
    <section class="file-board">
      ${sources.map(source=>`<article class="file-source-card" data-file-source="${source.id}">
        <div class="file-source-heading"><strong>${esc(source.name)}</strong><p>${esc(source.desc)}</p></div>
        <div class="file-controls">
          <label>Tipo<select class="file-type" data-source="${source.id}"><option value="">Selecciona...</option>${['Norma','Jurisprudencia','Doctrina','Fuente institucional','Fuente informal'].map(item=>`<option ${saved.answers?.[source.id]?.type===item?'selected':''}>${item}</option>`).join('')}</select></label>
          <label>Uso<select class="file-use" data-source="${source.id}"><option value="">Selecciona...</option>${['Fuente principal','Apoyo argumentativo','Contexto','Solo pista inicial','Descartar'].map(item=>`<option ${saved.answers?.[source.id]?.use===item?'selected':''}>${item}</option>`).join('')}</select></label>
          <label>¿Requiere verificación?<select class="file-verify" data-source="${source.id}"><option value="">Selecciona...</option><option value="si" ${saved.answers?.[source.id]?.verify==='si'?'selected':''}>Sí</option><option value="no" ${saved.answers?.[source.id]?.verify==='no'?'selected':''}>No</option></select></label>
          <label>Carpeta<select class="file-folder" data-source="${source.id}"><option value="">Selecciona...</option><option value="01_normas" ${saved.answers?.[source.id]?.folder==='01_normas'?'selected':''}>01_normas</option><option value="02_jurisprudencia" ${saved.answers?.[source.id]?.folder==='02_jurisprudencia'?'selected':''}>02_jurisprudencia</option><option value="03_doctrina" ${saved.answers?.[source.id]?.folder==='03_doctrina'?'selected':''}>03_doctrina</option><option value="04_institucional" ${saved.answers?.[source.id]?.folder==='04_institucional'?'selected':''}>04_institucional</option><option value="05_pendiente_verificacion" ${saved.answers?.[source.id]?.folder==='05_pendiente_verificacion'?'selected':''}>05_pendiente_verificacion</option></select></label>
        </div>
        <label class="file-note">Nota de organización<textarea class="file-observation" data-source="${source.id}" maxlength="350" placeholder="Explica por qué la archivas así.">${esc(saved.answers?.[source.id]?.note||'')}</textarea></label>
        <p class="file-feedback" id="fileFeedback-${source.id}" role="status"></p>
      </article>`).join('')}
    </section>
    <section class="mini-matrix-review">
      <div class="file-section-heading"><span>Mini matriz final</span><h3>Resumen del expediente</h3><p>Completa estos tres datos para demostrar que tu expediente puede recuperarse después.</p></div>
      <div class="file-summary-fields">
        <label>Nombre del expediente<input id="fileCaseName" value="${esc(saved.summary?.caseName||'')}" placeholder="Ej.: Habeas data y protección de datos"></label>
        <label>Criterio principal de carpetas<select id="fileFolderCriterion"><option value="">Selecciona...</option><option ${saved.summary?.criterion==='Tipo de fuente'?'selected':''}>Tipo de fuente</option><option ${saved.summary?.criterion==='Fecha de consulta'?'selected':''}>Fecha de consulta</option><option ${saved.summary?.criterion==='Orden aleatorio'?'selected':''}>Orden aleatorio</option></select></label>
        <label>Regla de recuperación<input id="fileRecoveryRule" value="${esc(saved.summary?.recoveryRule||'')}" placeholder="Ej.: buscar por tipo, tema, autoridad y fecha"></label>
      </div>
    </section>
    <section class="file-score-panel">
      <div><span>Puntaje</span><strong id="fileScore">${saved.score||0}%</strong><p id="fileScoreMessage">${saved.completed?'Situación jurídica completada. Puedes revisarla o actualizarla.':'Revisa tus respuestas para recibir retroalimentación.'}</p></div>
      <div class="file-actions"><button type="button" class="secondary-btn" id="checkFileAssessment">Revisar respuestas</button><button type="button" class="primary-btn" id="finishFileAssessment">${saved.completed?'Actualizar actividad':'Finalizar situación jurídica'}</button></div>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  function collect(){
    const answers={};
    sources.forEach(source=>{
      answers[source.id]={
        type:document.querySelector(`.file-type[data-source="${source.id}"]`).value,
        use:document.querySelector(`.file-use[data-source="${source.id}"]`).value,
        verify:document.querySelector(`.file-verify[data-source="${source.id}"]`).value,
        folder:document.querySelector(`.file-folder[data-source="${source.id}"]`).value,
        note:document.querySelector(`.file-observation[data-source="${source.id}"]`).value.trim()
      };
    });
    const summary={caseName:document.getElementById('fileCaseName').value.trim(),criterion:document.getElementById('fileFolderCriterion').value,recoveryRule:document.getElementById('fileRecoveryRule').value.trim()};
    appState.resources[key]={...(appState.resources[key]||{}),answers,summary,completed:Boolean(appState.resources[key]?.completed),updated:new Date().toISOString(),activity:'digital-file-assessment-draft'};saveState();
    return {answers,summary};
  }
  function evaluate(show=true){
    const {answers,summary}=collect();
    let points=0,total=sources.length*5+6;
    sources.forEach(source=>{
      const answer=answers[source.id];
      let local=0;
      if(answer.type===source.type)local++;
      if(answer.use===source.use)local++;
      if(answer.verify===source.verify)local++;
      if(answer.folder===source.folder)local++;
      if(answer.note.length>=20)local++;
      points+=local;
      const card=document.querySelector(`[data-file-source="${source.id}"]`),feedback=document.getElementById(`fileFeedback-${source.id}`);
      card.classList.remove('correct','partial','incorrect');
      card.classList.add(local===5?'correct':local>=3?'partial':'incorrect');
      if(show)feedback.textContent=`${local===5?'Correcto.':local>=3?'Buen avance, revisa algún criterio.':'Revisa la clasificación.'} ${source.feedback} ${answer.note.length>=20?'':'Añade una nota de organización más clara.'}`;
    });
    if(summary.caseName.length>=8)points+=2;
    if(summary.criterion==='Tipo de fuente')points+=2;
    if(summary.recoveryRule.length>=25)points+=2;
    const score=Math.round(points/total*100);
    document.getElementById('fileScore').textContent=`${score}%`;
    document.getElementById('fileScoreMessage').textContent=score>=85?'Excelente: tu expediente está organizado y recuperable.':score>=70?'Cumple lo esencial; revisa las tarjetas parciales.':'Aún faltan criterios de clasificación, verificación o recuperación.';
    return {answers,summary,score};
  }
  document.querySelectorAll('.file-controls select,.file-observation,.file-summary-fields input,.file-summary-fields select').forEach(control=>control.addEventListener('input',()=>evaluate(false)));
  document.getElementById('checkFileAssessment').addEventListener('click',()=>evaluate(true));
  document.getElementById('finishFileAssessment').addEventListener('click',()=>{
    const result=evaluate(true),message=document.getElementById('fileScoreMessage');
    appState.resources[key]={answers:result.answers,summary:result.summary,response:`Expediente digital organizado con puntaje ${result.score}%.`,score:result.score,completed:true,updated:new Date().toISOString(),activity:'digital-file-assessment-v1'};saveState();
    message.className='feedback-success';message.textContent='Situación jurídica completada. La actividad quedó registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(3);},900);
  });
}

function openLegalDocumentComparator(){
  const key=resourceKey(4,0),saved=appState.resources[key]||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','compare-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="version-comparator">
    <header class="compare-hero">
      <div><span class="module-label">Recurso comparativo</span><h2 id="activityDialogTitle">Documento jurídico con errores y versión corregida</h2><p>Compara dos versiones de un mismo fragmento. Lexia te muestra cómo mejorar estructura, lenguaje, fuente, trazabilidad y referencia.</p></div>
      <img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de comparación documental">
    </header>
    <section class="compare-grid">
      <article class="version-card informal">
        <div class="version-card-heading"><span>Versión con errores</span><strong>Respuesta débil</strong></div>
        <p>“La ley de datos dice que la persona puede pedir que borren información. También hay sentencias sobre eso. Entonces la empresa debe quitar todo porque afecta a Laura.”</p>
        <ul>
          <li>No identifica norma, número, año ni artículo.</li>
          <li>No menciona fuente oficial ni fecha de consulta.</li>
          <li>No identifica sentencia, corporación ni radicado.</li>
          <li>Usa una conclusión general sin explicar el fundamento.</li>
        </ul>
      </article>
      <article class="version-card official">
        <div class="version-card-heading"><span>Versión corregida</span><strong>Respuesta verificable</strong></div>
        <p>“La situación debe analizarse a partir de la Ley 1581 de 2012, consultada en fuente oficial, y de jurisprudencia constitucional pertinente sobre habeas data. La respuesta debe indicar el artículo aplicable, explicar su relación con los hechos y registrar enlace y fecha de consulta.”</p>
        <ul>
          <li>Identifica la fuente jurídica y su función.</li>
          <li>Integra norma, jurisprudencia y hechos del caso.</li>
          <li>Permite recuperar la fuente consultada.</li>
          <li>Usa lenguaje claro, prudente y verificable.</li>
        </ul>
      </article>
    </section>
    <section class="source-checklist">
      <h3>Checklist de mejora</h3>
      <label><input type="checkbox" class="doc-compare-check" ${saved.completed?'checked':''}> Identifiqué errores de estructura.</label>
      <label><input type="checkbox" class="doc-compare-check" ${saved.completed?'checked':''}> Reconocí datos faltantes de norma o sentencia.</label>
      <label><input type="checkbox" class="doc-compare-check" ${saved.completed?'checked':''}> Revisé la necesidad de fuente oficial, enlace y fecha.</label>
      <label><input type="checkbox" class="doc-compare-check" ${saved.completed?'checked':''}> Distinguí una respuesta genérica de una respuesta verificable.</label>
      <button type="button" class="primary-btn compact" id="finishDocumentComparator">${saved.completed?'Actualizar actividad':'Finalizar recurso comparativo'}</button>
      <p id="documentComparatorFeedback" role="status">${saved.completed?'Recurso ya registrado. Puedes actualizarlo.':''}</p>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  document.getElementById('finishDocumentComparator').addEventListener('click',()=>{
    const checks=[...document.querySelectorAll('.doc-compare-check')],feedback=document.getElementById('documentComparatorFeedback');
    if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Marca los cuatro criterios para registrar el recurso.';return;}
    appState.resources[key]={completed:true,response:'Recurso comparativo de documento jurídico con errores y versión corregida revisado.',updated:new Date().toISOString(),activity:'legal-document-comparator-v1'};saveState();
    feedback.className='feedback-success';feedback.textContent='Recurso comparativo registrado en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(4);},800);
  });
}

function openCitationCorrectionWorkshop(){
  const key=resourceKey(4,3),saved=appState.resources[key]||{};
  const cases=[
    {id:'norma',label:'Norma incompleta',wrong:'Ley 1581',missing:'faltan-datos-norma',model:'Ley 1581 de 2012, artículo 15. Fuente oficial consultada: SUIN-Juriscol. Fecha de consulta: [día/mes/año].',feedback:'Una norma debe identificarse con tipo, número, año, artículo cuando aplique, fuente y fecha de consulta.'},
    {id:'sentencia',label:'Sentencia incompleta',wrong:'Sentencia habeas data Corte Constitucional',missing:'faltan-datos-sentencia',model:'Corte Constitucional, Sentencia T-729 de 2002, magistrado ponente [si se conoce], enlace oficial de relatoría y fecha de consulta.',feedback:'Una sentencia requiere corporación, número, año, datos de identificación y fuente oficial.'},
    {id:'enlace',label:'Enlace suelto',wrong:'https://www.suin-juriscol.gov.co/',missing:'enlace-no-reemplaza',model:'Ley 1581 de 2012, artículo 15, consultada en SUIN-Juriscol, enlace oficial y fecha de consulta.',feedback:'El enlace ayuda a recuperar, pero no reemplaza la referencia jurídica.'},
    {id:'blog',label:'Fuente no oficial',wrong:'Tomado de un blog jurídico sobre protección de datos',missing:'falta-fuente-oficial',model:'Contrastar el contenido con SUIN-Juriscol o fuente institucional; citar la norma oficial y usar el blog solo como apoyo si corresponde.',feedback:'Una fuente no oficial no debe ser soporte principal si existe fuente primaria verificable.'},
    {id:'fecha',label:'Sin fecha de consulta',wrong:'Ley 1581 de 2012, artículo 15, SUIN-Juriscol',missing:'falta-fecha',model:'Ley 1581 de 2012, artículo 15, SUIN-Juriscol, enlace oficial, fecha de consulta: [día/mes/año].',feedback:'La fecha de consulta aporta trazabilidad, especialmente en fuentes digitales.'}
  ];
  document.getElementById('activityDialog').classList.add('suin-dialog','citation-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="citation-workshop">
    <header class="citation-hero"><div><span class="module-label">Taller interactivo</span><h2 id="activityDialogTitle">Corrección de citas jurídicas con errores</h2><p>Identifica qué falla en cada referencia y redacta una versión corregida con trazabilidad suficiente.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de corrección de citas"></header>
    <section class="citation-guidance"><span>Regla rápida</span><p>Una cita jurídica digital debe permitir identificar la fuente, ubicarla nuevamente y entender por qué se usa dentro del documento.</p></section>
    <section class="citation-case-grid">
      ${cases.map(item=>`<article class="citation-card" data-citation="${item.id}">
        <div class="citation-card-heading"><span>${esc(item.label)}</span><blockquote>${esc(item.wrong)}</blockquote></div>
        <label>Error principal<select class="citation-error" data-case="${item.id}" data-correct="${item.missing}">
          <option value="">Selecciona...</option>
          <option value="faltan-datos-norma">Faltan año, artículo, fuente o fecha de consulta de la norma</option>
          <option value="faltan-datos-sentencia">Faltan número, año, corporación o datos de la sentencia</option>
          <option value="enlace-no-reemplaza">El enlace no reemplaza la referencia jurídica</option>
          <option value="falta-fuente-oficial">Falta contrastar con fuente oficial</option>
          <option value="falta-fecha">Falta fecha de consulta</option>
        </select></label>
        <label>Versión corregida<textarea class="citation-fix" data-case="${item.id}" maxlength="700" placeholder="Redacta la cita corregida...">${esc(saved.answers?.[item.id]?.fix||'')}</textarea></label>
        <p class="citation-feedback" id="citationFeedback-${item.id}" role="status"></p>
      </article>`).join('')}
    </section>
    <section class="citation-score-panel">
      <div><span>Puntaje</span><strong id="citationScore">${saved.score||0}%</strong><p id="citationScoreMessage">${saved.completed?'Taller completado. Puedes revisar o actualizar tus respuestas.':'Revisa tus respuestas para recibir retroalimentación.'}</p></div>
      <div class="citation-actions"><button type="button" class="secondary-btn" id="checkCitations">Revisar citas</button><button type="button" class="primary-btn" id="finishCitations">${saved.completed?'Actualizar actividad':'Finalizar taller'}</button></div>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  if(saved.answers){
    cases.forEach(item=>{
      document.querySelector(`.citation-error[data-case="${item.id}"]`).value=saved.answers[item.id]?.error||'';
    });
  }
  function collect(){
    const answers={};
    cases.forEach(item=>{
      answers[item.id]={error:document.querySelector(`.citation-error[data-case="${item.id}"]`).value,fix:document.querySelector(`.citation-fix[data-case="${item.id}"]`).value.trim()};
    });
    appState.resources[key]={...(appState.resources[key]||{}),answers,completed:Boolean(appState.resources[key]?.completed),updated:new Date().toISOString(),activity:'citation-workshop-draft'};saveState();
    return answers;
  }
  function evaluate(show=true){
    const answers=collect();
    let points=0,total=cases.length*3;
    cases.forEach(item=>{
      const answer=answers[item.id],errorOk=answer.error===item.missing,fixOk=answer.fix.length>=45,hasTrace=['ley','sentencia','fuente','consulta','suin','corte','enlace','oficial','artículo','articulo'].some(word=>answer.fix.toLowerCase().includes(word));
      const local=(errorOk?1:0)+(fixOk?1:0)+(hasTrace?1:0);
      points+=local;
      const card=document.querySelector(`[data-citation="${item.id}"]`),feedback=document.getElementById(`citationFeedback-${item.id}`);
      card.classList.remove('correct','partial','incorrect');
      card.classList.add(local===3?'correct':local>0?'partial':'incorrect');
      if(show)feedback.textContent=`${local===3?'Correcto.':local>0?'Vas bien, pero falta precisión.':'Revisa esta cita.'} ${item.feedback} Modelo orientador: ${item.model}`;
    });
    const score=Math.round(points/total*100);
    document.getElementById('citationScore').textContent=`${score}%`;
    document.getElementById('citationScoreMessage').textContent=score>=85?'Excelente: reconoces errores y corriges con trazabilidad.':score>=70?'Cumple lo esencial; revisa las tarjetas parciales.':'Aún faltan datos de identificación, fuente o fecha.';
    return {answers,score};
  }
  document.querySelectorAll('.citation-error,.citation-fix').forEach(control=>control.addEventListener('input',()=>evaluate(false)));
  document.getElementById('checkCitations').addEventListener('click',()=>evaluate(true));
  document.getElementById('finishCitations').addEventListener('click',()=>{
    const result=evaluate(true),message=document.getElementById('citationScoreMessage');
    appState.resources[key]={answers:result.answers,response:`Taller de citas completado con puntaje ${result.score}%.`,score:result.score,completed:true,updated:new Date().toISOString(),activity:'citation-correction-workshop-v1'};saveState();
    message.className='feedback-success';message.textContent='Taller completado. La actividad quedó registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(4);},900);
  });
}

function openLegalDocumentStructureGuide(){
  const key=resourceKey(4,1),saved=appState.resources[key]||{};
  const docs={
    resumen:{label:'Resumen normativo',use:'Explicar una norma de forma breve, ordenada y verificable.',parts:['Identificación de la norma','Tema central','Finalidad','Artículos relevantes','Estado de vigencia','Fuente consultada','Fecha de consulta'],example:'Ley 1581 de 2012: régimen general de protección de datos personales. Artículo relevante: 15. Fuente: SUIN-Juriscol. Fecha de consulta: [fecha].'},
    informe:{label:'Informe de caso',use:'Analizar una situación jurídica concreta y proponer una conclusión.',parts:['Hechos relevantes','Problema jurídico','Norma aplicable','Jurisprudencia relacionada','Análisis','Conclusión'],example:'Caso: publicación de datos personales sin autorización. Problema: posible vulneración de habeas data. Fuentes: Ley 1581 de 2012 y jurisprudencia constitucional.'},
    memorando:{label:'Memorando jurídico',use:'Comunicar una respuesta ejecutiva a una pregunta jurídica.',parts:['Para / De / Asunto / Fecha','Pregunta jurídica','Respuesta breve','Antecedentes','Fundamento normativo','Fundamento jurisprudencial','Recomendación'],example:'Asunto: viabilidad de solicitud de rectificación de datos. Respuesta breve: procede si se demuestra tratamiento inexacto y se identifica responsable.'}
  };
  let active=saved.active||'resumen',challengeAnswer=saved.challengeAnswer||'';
  document.getElementById('activityDialog').classList.add('suin-dialog','doc-guide-dialog');
  function render(){
    const doc=docs[active];
    document.getElementById('activityDialogContent').innerHTML=`<div class="doc-guide">
      <header class="doc-guide-hero"><div><span class="module-label">Guía interactiva</span><h2 id="activityDialogTitle">Estructura de documentos jurídicos básicos</h2><p>Lexia compara tres formatos frecuentes para comunicar información jurídica con claridad, estructura y citación verificable.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de documentos jurídicos"></header>
      <nav class="doc-tabs" aria-label="Tipos de documento">${Object.entries(docs).map(([id,item])=>`<button type="button" class="${id===active?'active':''}" data-doc-tab="${id}">${item.label}</button>`).join('')}</nav>
      <section class="doc-structure-panel">
        <div class="doc-purpose"><span>Uso recomendado</span><h3>${doc.label}</h3><p>${doc.use}</p></div>
        <div class="doc-parts"><h3>Estructura mínima</h3><ol>${doc.parts.map(part=>`<li>${part}</li>`).join('')}</ol></div>
        <div class="doc-example"><h3>Ejemplo breve</h3><p>${doc.example}</p></div>
      </section>
      <section class="doc-format-challenge">
        <div class="doc-section-heading"><span>Mini reto</span><h3>¿Qué formato usarías?</h3><p>Debes responder a una entidad si una persona puede solicitar rectificación de datos publicados incorrectamente en una base privada. Se requiere una respuesta ejecutiva con recomendación.</p></div>
        <div class="doc-choice-grid">
          <button type="button" class="doc-choice" data-doc-choice="resumen">Resumen normativo</button>
          <button type="button" class="doc-choice" data-doc-choice="informe">Informe de caso</button>
          <button type="button" class="doc-choice" data-doc-choice="memorando">Memorando jurídico</button>
        </div>
        <p id="docChallengeFeedback" class="doc-feedback" role="status">${challengeAnswer?challengeMessage(challengeAnswer):'Selecciona el formato más adecuado.'}</p>
      </section>
      <section class="doc-checklist">
        <h3>Checklist de claridad</h3>
        <label><input type="checkbox" class="doc-check" ${saved.completed?'checked':''}> El documento tiene estructura identificable.</label>
        <label><input type="checkbox" class="doc-check" ${saved.completed?'checked':''}> Diferencia hechos, fuentes y análisis propio.</label>
        <label><input type="checkbox" class="doc-check" ${saved.completed?'checked':''}> Incluye fuente oficial y fecha de consulta.</label>
        <label><input type="checkbox" class="doc-check" ${saved.completed?'checked':''}> La conclusión responde al problema planteado.</label>
      </section>
      <section class="doc-close">
        <label for="docGuideReflection"><strong>Cierre de aprendizaje</strong><span>Explica cuándo usarías cada formato: resumen normativo, informe de caso y memorando jurídico.</span></label>
        <textarea id="docGuideReflection" maxlength="1200" placeholder="Ej.: Usaría el resumen para explicar una norma, el informe para analizar un caso y el memorando para responder una consulta con recomendación.">${esc(saved.response||'')}</textarea>
        <button type="button" class="primary-btn" id="finishDocGuide">${saved.completed?'Actualizar actividad':'Finalizar guía'}</button>
        <p id="docGuideFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso. Puedes actualizar tu reflexión.':''}</p>
      </section>
    </div>`;
    attach();
  }
  function challengeMessage(value){return value==='memorando'?'Correcto: el memorando jurídico comunica una respuesta ejecutiva con recomendación.':'Ese formato puede servir para otra finalidad, pero aquí se requiere una respuesta ejecutiva: memorando jurídico.';}
  function attach(){
    document.querySelectorAll('[data-doc-tab]').forEach(button=>button.addEventListener('click',()=>{active=button.dataset.docTab;appState.resources[key]={...(appState.resources[key]||{}),active,updated:new Date().toISOString(),activity:'document-structure-guide-draft'};saveState();render();}));
    document.querySelectorAll('.doc-choice').forEach(button=>{if(button.dataset.docChoice===challengeAnswer)button.classList.add(challengeAnswer==='memorando'?'correct':'incorrect');button.addEventListener('click',()=>{challengeAnswer=button.dataset.docChoice;document.querySelectorAll('.doc-choice').forEach(item=>item.classList.remove('correct','incorrect'));button.classList.add(challengeAnswer==='memorando'?'correct':'incorrect');document.getElementById('docChallengeFeedback').textContent=challengeMessage(challengeAnswer);});});
    document.getElementById('finishDocGuide').addEventListener('click',()=>{
      const checks=[...document.querySelectorAll('.doc-check')],reflection=document.getElementById('docGuideReflection').value.trim(),feedback=document.getElementById('docGuideFeedback');
      if(challengeAnswer!=='memorando'){feedback.className='feedback-error';feedback.textContent='Resuelve correctamente el mini reto antes de finalizar.';return;}
      if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Marca los cuatro criterios de claridad.';return;}
      if(reflection.length<90){feedback.className='feedback-error';feedback.textContent='Escribe una reflexión más completa sobre cuándo usar cada formato.';return;}
      appState.resources[key]={active,challengeAnswer,response:reflection,completed:true,updated:new Date().toISOString(),activity:'document-structure-guide-v1'};saveState();
      feedback.className='feedback-success';feedback.textContent='Guía completada. La actividad quedó registrada en tu progreso.';
      setTimeout(()=>{document.getElementById('activityDialog').close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(4);},900);
    });
  }
  document.getElementById('activityDialog').showModal();
  render();
}

function openCitationReferenceTable(){
  const key=resourceKey(4,2),saved=appState.resources[key]||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','citation-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="citation-workshop">
    <header class="citation-hero"><div><span class="module-label">Tabla comparativa</span><h2 id="activityDialogTitle">Citación y referenciación de fuentes jurídicas</h2><p>Lexia compara los datos mínimos que debes conservar para normas, sentencias y fuentes digitales. La tabla es orientativa y debe ajustarse al sistema de citación exigido por tu institución.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía de citación"></header>
    <section class="source-checklist">
      <h3>Tabla comparativa</h3>
      <div class="comparison-table-wrapper">
        <table class="comparison-table">
          <thead><tr><th>Fuente</th><th>Datos mínimos</th><th>Ejemplo orientativo</th><th>Error frecuente</th></tr></thead>
          <tbody>
            <tr><td>Norma</td><td>Tipo, número, año, artículo, autoridad, fuente oficial, enlace y fecha de consulta.</td><td>Ley 1581 de 2012, art. 15. Fuente oficial consultada: SUIN-Juriscol. Fecha: [día/mes/año].</td><td>Citar solo “Ley 1581” sin año, artículo ni fuente.</td></tr>
            <tr><td>Sentencia</td><td>Corporación, sala o sección cuando aplique, número o radicado, fecha, magistrado ponente si se conoce, enlace y fecha de consulta.</td><td>Corte Constitucional, Sentencia T-729 de 2002, enlace oficial de relatoría, fecha de consulta: [día/mes/año].</td><td>Escribir “sentencia de habeas data” sin identificación.</td></tr>
            <tr><td>Fuente digital institucional</td><td>Entidad, título del documento o página, fecha si aparece, enlace oficial y fecha de consulta.</td><td>Entidad pública, título del documento, enlace oficial, fecha de consulta: [día/mes/año].</td><td>Pegar solo el enlace sin explicar entidad ni documento.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="citation-guidance"><span>Advertencia de Lexia</span><p>Esta tabla no impone un estilo universal. Sirve para identificar datos esenciales; el formato final debe ajustarse a la norma de citación de la asignatura, institución o documento académico.</p></section>
    <section class="source-checklist">
      <h3>Confirmación de lectura</h3>
      <label><input type="checkbox" class="citation-table-check" ${saved.completed?'checked':''}> Reconocí los datos mínimos de una norma.</label>
      <label><input type="checkbox" class="citation-table-check" ${saved.completed?'checked':''}> Reconocí los datos mínimos de una sentencia.</label>
      <label><input type="checkbox" class="citation-table-check" ${saved.completed?'checked':''}> Reconocí que un enlace no reemplaza la referencia.</label>
      <label><input type="checkbox" class="citation-table-check" ${saved.completed?'checked':''}> Entendí que el formato final depende del sistema de citación exigido.</label>
      <button type="button" class="primary-btn compact" id="finishCitationTable">${saved.completed?'Actualizar actividad':'Finalizar tabla comparativa'}</button>
      <p id="citationTableFeedback" role="status">${saved.completed?'Tabla ya registrada. Puedes actualizarla.':''}</p>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  document.getElementById('finishCitationTable').addEventListener('click',()=>{
    const checks=[...document.querySelectorAll('.citation-table-check')],feedback=document.getElementById('citationTableFeedback');
    if(!checks.every(item=>item.checked)){feedback.className='feedback-error';feedback.textContent='Marca los cuatro puntos para registrar la tabla comparativa.';return;}
    appState.resources[key]={completed:true,response:'Tabla comparativa de citación y referenciación revisada.',updated:new Date().toISOString(),activity:'citation-reference-table-v1'};saveState();
    feedback.className='feedback-success';feedback.textContent='Tabla comparativa registrada en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(4);},800);
  });
}

function openNormativeSummaryTemplate(){
  const key=resourceKey(4,4),saved=appState.resources[key]||{},draft=saved.draft||{};
  document.getElementById('activityDialog').classList.add('suin-dialog','summary-template-dialog');
  document.getElementById('activityDialogContent').innerHTML=`<div class="summary-template">
    <header class="summary-hero"><div><span class="module-label">Situación jurídica digital 4</span><h2 id="activityDialogTitle">Producción de un resumen normativo con citación</h2><p>Completa los campos mínimos para producir un resumen normativo claro y verificable. La plantilla funciona como soporte para construir el producto final.</p></div><img src="assets/lexia-variantes/lexia-mini.png" alt="Lexia, guía del resumen normativo"></header>
    <section class="summary-preview">
      <div class="summary-section-heading"><span>Caso de producción</span><h3>Producto final solicitado</h3></div>
      <article class="summary-preview-card"><p>Debes elaborar un resumen normativo breve sobre una norma colombiana consultada en fuente oficial. El producto debe permitir que otra persona identifique la norma, comprenda su contenido esencial, conozca por qué es relevante y pueda recuperar la fuente mediante enlace y fecha de consulta.</p><p><strong>Rol del estudiante:</strong> comunicar información jurídica de manera clara, ética y verificable.</p></article>
    </section>
    <section class="summary-form">
      <div class="summary-fields">
        <label>Tipo de norma<input id="sumType" value="${esc(draft.type||'Ley')}" placeholder="Ley, Decreto, Resolución..."></label>
        <label>Número<input id="sumNumber" value="${esc(draft.number||'')}" placeholder="Ej.: 1581"></label>
        <label>Año<input id="sumYear" value="${esc(draft.year||'')}" placeholder="Ej.: 2012"></label>
        <label>Entidad emisora<input id="sumAuthority" value="${esc(draft.authority||'')}" placeholder="Ej.: Congreso de la República"></label>
        <label class="wide">Título o tema<input id="sumTopic" value="${esc(draft.topic||'')}" placeholder="Ej.: Protección de datos personales"></label>
        <label>Artículo relevante<input id="sumArticle" value="${esc(draft.article||'')}" placeholder="Ej.: artículo 15"></label>
        <label>Estado de vigencia<select id="sumStatus"><option value="">Selecciona...</option>${['Vigente','Modificada','Derogada','Pendiente de verificar'].map(item=>`<option ${draft.status===item?'selected':''}>${item}</option>`).join('')}</select></label>
        <label>Fuente oficial<input id="sumSource" value="${esc(draft.source||'')}" placeholder="Ej.: SUIN-Juriscol"></label>
        <label class="wide">Enlace<input id="sumUrl" value="${esc(draft.url||'')}" placeholder="https://..."></label>
        <label>Fecha de consulta<input id="sumDate" type="date" value="${esc(draft.date||'')}"></label>
        <label class="wide">Síntesis del contenido<textarea id="sumSynthesis" maxlength="1200" placeholder="Resume el contenido de la norma con tus palabras.">${esc(draft.synthesis||'')}</textarea></label>
        <label class="wide">Importancia jurídica<textarea id="sumImportance" maxlength="900" placeholder="Explica por qué esta norma es relevante para el tema o caso.">${esc(draft.importance||'')}</textarea></label>
      </div>
    </section>
    <section class="citation-generator">
      <div class="summary-section-heading"><span>Referencia orientativa</span><h3>Datos esenciales para referenciar la fuente</h3></div>
      <div class="generated-citation" id="generatedCitation">Completa los campos para generar la referencia orientativa.</div>
      <p class="suin-tip">La estructura presentada funciona como orientación para identificar los datos esenciales de la fuente. El formato final debe ajustarse al sistema de citación establecido por la institución, asignatura o documento académico.</p>
      <button type="button" class="secondary-btn compact" id="copyGeneratedCitation">Copiar referencia orientativa</button>
      <p id="copyCitationFeedback" role="status"></p>
    </section>
    <section class="summary-preview">
      <div class="summary-section-heading"><span>Vista previa</span><h3>Resumen normativo</h3></div>
      <article id="normativeSummaryPreview" class="summary-preview-card">Completa los campos para ver tu resumen.</article>
    </section>
    <section class="source-checklist">
      <h3>Criterios de revisión del producto</h3>
      <label><input type="checkbox" class="summary-review-check" ${saved.completed?'checked':''}> El resumen identifica tipo, número, año, autoridad y artículo relevante.</label>
      <label><input type="checkbox" class="summary-review-check" ${saved.completed?'checked':''}> La fuente oficial, el enlace y la fecha de consulta permiten recuperar la norma.</label>
      <label><input type="checkbox" class="summary-review-check" ${saved.completed?'checked':''}> La síntesis explica el contenido con palabras propias y sin copiar fragmentos extensos.</label>
      <label><input type="checkbox" class="summary-review-check" ${saved.completed?'checked':''}> La importancia jurídica conecta la norma con un tema, problema o caso.</label>
      <label><input type="checkbox" class="summary-review-check" ${saved.completed?'checked':''}> La referencia generada fue revisada como orientación, no como formato universal definitivo.</label>
    </section>
    <section class="summary-actions">
      <button type="button" class="secondary-btn" id="validateSummaryTemplate">Validar resumen</button>
      <button type="button" class="primary-btn" id="finishSummaryTemplate">${saved.completed?'Actualizar actividad':'Finalizar situación jurídica'}</button>
      <p id="summaryTemplateFeedback" role="status" aria-live="polite">${saved.completed?'Esta actividad ya está registrada en tu progreso. Puedes actualizar tu resumen.':''}</p>
    </section>
  </div>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  function collect(){
    const draft={type:document.getElementById('sumType').value.trim(),number:document.getElementById('sumNumber').value.trim(),year:document.getElementById('sumYear').value.trim(),authority:document.getElementById('sumAuthority').value.trim(),topic:document.getElementById('sumTopic').value.trim(),article:document.getElementById('sumArticle').value.trim(),status:document.getElementById('sumStatus').value,source:document.getElementById('sumSource').value.trim(),url:document.getElementById('sumUrl').value.trim(),date:document.getElementById('sumDate').value,synthesis:document.getElementById('sumSynthesis').value.trim(),importance:document.getElementById('sumImportance').value.trim()};
    appState.resources[key]={...(appState.resources[key]||{}),draft,completed:Boolean(appState.resources[key]?.completed),updated:new Date().toISOString(),activity:'normative-summary-template-draft'};saveState();
    return draft;
  }
  function citation(d){
    if(!d.type||!d.number||!d.year||!d.article||!d.source||!d.date)return 'Completa tipo, número, año, artículo, fuente y fecha para generar la referencia orientativa.';
    return `${d.type} ${d.number} de ${d.year}, ${d.article}. ${d.authority?`${d.authority}. `:''}${d.source}. ${d.url?`Disponible en: ${d.url}. `:''}Fecha de consulta: ${d.date}.`;
  }
  function update(){
    const d=collect(),cite=citation(d);
    document.getElementById('generatedCitation').textContent=cite;
    document.getElementById('normativeSummaryPreview').innerHTML=`<h3>${esc([d.type,d.number&&`No. ${d.number}`,d.year&&`de ${d.year}`].filter(Boolean).join(' ')||'Norma pendiente')}</h3><p><strong>Tema:</strong> ${esc(d.topic||'Pendiente')}</p><p><strong>Estado:</strong> ${esc(d.status||'Pendiente')}</p><p><strong>Síntesis:</strong> ${esc(d.synthesis||'Pendiente')}</p><p><strong>Importancia jurídica:</strong> ${esc(d.importance||'Pendiente')}</p><p><strong>Referencia orientativa:</strong> ${esc(cite)}</p>`;
  }
  function validate(show=true){
    const d=collect(),missing=[];
    const checkedReview=[...document.querySelectorAll('.summary-review-check:checked')].length;
    if(!d.type)missing.push('tipo de norma');
    if(!d.number)missing.push('número');
    if(!d.year)missing.push('año');
    if(!d.authority)missing.push('entidad emisora');
    if(!d.topic)missing.push('tema');
    if(!d.article)missing.push('artículo relevante');
    if(!d.status)missing.push('estado de vigencia');
    if(!d.source)missing.push('fuente oficial');
    if(!d.url.startsWith('http'))missing.push('enlace válido');
    if(!d.date)missing.push('fecha de consulta');
    if(d.synthesis.split(/\s+/).filter(Boolean).length<45)missing.push('síntesis de al menos 45 palabras');
    if(d.importance.split(/\s+/).filter(Boolean).length<35)missing.push('importancia jurídica de al menos 35 palabras');
    if(checkedReview<5)missing.push('cinco criterios de revisión marcados');
    if(show){
      const feedback=document.getElementById('summaryTemplateFeedback');
      feedback.className=missing.length?'feedback-error':'feedback-success';
      feedback.textContent=missing.length?`Falta completar: ${missing.join(', ')}.`:'Resumen validado correctamente. El producto cumple los criterios de identificación, trazabilidad, síntesis, relevancia y referencia orientativa.';
    }
    return {draft:d,missing,checkedReview};
  }
  document.querySelectorAll('.summary-fields input,.summary-fields select,.summary-fields textarea,.summary-review-check').forEach(control=>control.addEventListener('input',update));
  document.getElementById('validateSummaryTemplate').addEventListener('click',()=>validate(true));
  document.getElementById('copyGeneratedCitation').addEventListener('click',async()=>{
    const text=document.getElementById('generatedCitation').textContent;
    try{await navigator.clipboard.writeText(text);document.getElementById('copyCitationFeedback').textContent='Referencia orientativa copiada al portapapeles.';}catch{document.getElementById('copyCitationFeedback').textContent='Selecciona y copia manualmente la referencia orientativa.';}
  });
  document.getElementById('finishSummaryTemplate').addEventListener('click',()=>{
    const result=validate(true);
    if(result.missing.length)return;
    appState.resources[key]={draft:result.draft,citation:citation(result.draft),response:result.draft.synthesis,reviewCriteria:result.checkedReview,completed:true,updated:new Date().toISOString(),activity:'legal-situation-4-normative-summary-v1'};saveState();
    document.getElementById('summaryTemplateFeedback').className='feedback-success';
    document.getElementById('summaryTemplateFeedback').textContent='Situación jurídica 4 completada. El resumen normativo quedó registrado en tu progreso.';
    setTimeout(()=>{dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(4);},900);
  });
  update();
}
function openActivity(moduleNumber,index){
  if(moduleNumber===1&&index===0){openIntroVideo();return;}
  if(moduleNumber===1&&index===1){openSuinTutorial();return;}
  if(moduleNumber===1&&index===2){openJurisprudenceTutorial();return;}
  if(moduleNumber===1&&index===3){openLegalMission();return;}
  if(moduleNumber===2&&index===0){openNormativeVersionComparator();return;}
  if(moduleNumber===2&&index===1){openSourceTypologyInfographic();return;}
  if(moduleNumber===2&&index===2){openValidityVerificationTutorial();return;}
  if(moduleNumber===2&&index===3){openSourceClassificationExercise();return;}
  if(moduleNumber===2&&index===4){openValidityMission();return;}
  if(moduleNumber===3&&index===0){openOrganizationIntroVideo();return;}
  if(moduleNumber===3&&index===1){openLegalSourceMatrix();return;}
  if(moduleNumber===3&&index===2){openLegalTemplateGuide();return;}
  if(moduleNumber===3&&index===3){openDigitalFileSelfAssessment();return;}
  if(moduleNumber===4&&index===0){openLegalDocumentComparator();return;}
  if(moduleNumber===4&&index===1){openLegalDocumentStructureGuide();return;}
  if(moduleNumber===4&&index===2){openCitationReferenceTable();return;}
  if(moduleNumber===4&&index===3){openCitationCorrectionWorkshop();return;}
  if(moduleNumber===4&&index===4){openNormativeSummaryTemplate();return;}
  const module=courseModules.find(m=>m.number===moduleNumber),resource=module.resources[index],key=resourceKey(moduleNumber,index),saved=appState.resources[key]||{};
  document.getElementById('activityDialogContent').innerHTML=`<span class="module-label">Módulo ${moduleNumber} · ${esc(resource.type)}</span><h2 id="activityDialogTitle">${esc(resource.title)}</h2><p>${esc(resource.description)}</p><label for="activityResponse"><strong>${esc(activityPrompt(resource))}</strong></label><textarea id="activityResponse" maxlength="2000" placeholder="Escribe tu respuesta...">${esc(saved.response||'')}</textarea><label class="completion-check"><input type="checkbox" id="activityConfirm" ${saved.completed?'checked':''}> Confirmo que revisé el contenido y completé la actividad.</label><div class="dialog-actions"><button type="button" class="primary-btn" id="saveActivity">Guardar actividad</button></div><p id="activityFeedback" role="status" aria-live="polite"></p>`;
  const dialog=document.getElementById('activityDialog');dialog.showModal();
  document.getElementById('saveActivity').addEventListener('click',()=>{
    const response=document.getElementById('activityResponse').value.trim(),confirmed=document.getElementById('activityConfirm').checked;
    if(response.length<20||!confirmed){document.getElementById('activityFeedback').textContent='Escribe al menos 20 caracteres y confirma la realización de la práctica.';return;}
    appState.resources[key]={response,completed:true,updated:new Date().toISOString()};saveState();dialog.close();renderAllDynamic();showSection(appState.lastSection||'modulos',false);showModule(moduleNumber);
  });
}

function renderEvaluations(){
  const root=document.getElementById('evaluationList');
  root.innerHTML=courseModules.map(m=>{const questions=moduleQuestions.filter(q=>q.module===m.number),grade=moduleGrade(m.number),attempts=appState.attempts[m.number]||0;return `<article class="module-quiz-card saber-card saber-card-${m.number}" id="evaluation-module-${m.number}"><details class="module-quiz-details"><summary><div class="saber-summary-main"><span class="module-label">Autoevaluación formativa · Módulo ${m.number}</span><h3>${esc(m.title)}</h3><p>10 preguntas de selección múltiple con única respuesta, retroalimentación inmediata y mejor resultado guardado.</p></div><div class="saber-summary-score"><span>Mejor resultado</span><strong>${grade}%</strong><small>${attempts} intento(s)</small><div class="saber-score-bar"><span style="width:${grade}%"></span></div></div></summary><div class="module-quiz-body"><div class="saber-instructions"><div><span aria-hidden="true">🎯</span><strong>Instrucciones</strong><p>Lee cada situación, selecciona una respuesta y al final pulsa “Revisar respuestas”.</p></div><div><span aria-hidden="true">⏱️</span><strong>Tiempo sugerido</strong><p>15 a 20 minutos.</p></div><div><span aria-hidden="true">✅</span><strong>Propósito</strong><p>Obtener retroalimentación formativa.</p></div></div>${questions.map((q,i)=>`<fieldset class="saber-question"><legend><span>${String(i+1).padStart(2,'0')}</span>${esc(q.q)}</legend><div class="saber-options">${q.o.map((o,j)=>`<label><input type="radio" name="quiz-${m.number}-${i}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}</div><p class="answer-feedback" id="feedback-${m.number}-${i}" aria-live="polite"></p></fieldset>`).join('')}<div class="quiz-actions saber-actions"><button class="primary-btn submit-module-quiz" data-module="${m.number}">Revisar respuestas del módulo</button><p class="quiz-result saber-result" id="quiz-result-${m.number}" aria-live="polite"></p></div></div></details></article>`}).join('');
  document.querySelectorAll('.submit-module-quiz').forEach(b=>b.addEventListener('click',()=>submitModuleQuiz(Number(b.dataset.module))));
}
function submitModuleQuiz(moduleNumber){
  const questions=moduleQuestions.filter(q=>q.module===moduleNumber);
  const selected=questions.map((q,i)=>document.querySelector(`input[name="quiz-${moduleNumber}-${i}"]:checked`));
  if(selected.some(x=>!x)){const result=document.getElementById(`quiz-result-${moduleNumber}`);result.className='quiz-result saber-result warning';result.textContent=`Responde las ${questions.length} preguntas antes de revisar tus respuestas.`;return;}
  let correct=0;
  selected.forEach((input,i)=>{const q=questions[i],choice=Number(input.value),ok=choice===q.a;if(ok)correct++;const fb=document.getElementById(`feedback-${moduleNumber}-${i}`);fb.className=`answer-feedback ${ok?'correct':'incorrect'}`;fb.textContent=ok?q.ok:(Array.isArray(q.bad)?q.bad[choice]:q.bad)||'Revisa el criterio trabajado en el módulo.';});
  const grade=Math.round(correct/questions.length*100);
  appState.grades[moduleNumber]=Math.max(moduleGrade(moduleNumber),grade);
  appState.attempts[moduleNumber]=(appState.attempts[moduleNumber]||0)+1;saveState();
  const result=document.getElementById(`quiz-result-${moduleNumber}`);
  result.className='quiz-result saber-result review';
  result.textContent=`Resultado del intento: ${grade}%. Lexia registró tu mejor resultado y te deja retroalimentación para afianzar el aprendizaje.`;
  renderProgressWidgets();renderModules();
}

function renderForum(){
  document.getElementById('forumPosts').innerHTML=appState.forum.length?appState.forum.map((p,i)=>`<article class="post"><div class="post-heading"><strong>Mi reflexión</strong><button class="delete-post" data-post="${i}" aria-label="Eliminar reflexión">Eliminar</button></div><p>${esc(p.message)}</p><small>${new Date(p.date).toLocaleString('es-CO')}</small></article>`).join(''):'<p class="empty-state">Aún no has guardado reflexiones.</p>';
  document.querySelectorAll('.delete-post').forEach(b=>b.addEventListener('click',()=>{appState.forum.splice(Number(b.dataset.post),1);saveState();renderForum();}));
}
function publishForum(){
  const ta=document.getElementById('forumMessage'),message=ta.value.trim();
  if(message.length<10){document.getElementById('forumStatus').textContent='Escribe al menos 10 caracteres.';return;}
  appState.forum.unshift({message,date:new Date().toISOString()});saveState();ta.value='';document.getElementById('forumCounter').textContent='0/1200';document.getElementById('forumStatus').textContent='Reflexión guardada.';renderForum();
}

function renderProgressWidgets(){
  const progress=overallProgress(),doneResources=Object.values(appState.resources).filter(r=>r.completed).length,doneModules=completedModules(),avg=averageGrade();
  document.getElementById('generalProgress').textContent=`${progress}%`;
  document.getElementById('homeProgress').textContent=`${progress}%`;
  const circle=document.getElementById('circleProgress');circle.style.background=`conic-gradient(var(--teal) 0 ${progress}%,#e6edf4 ${progress}% 100%)`;circle.setAttribute('aria-valuenow',progress);
  document.getElementById('progressMessage').textContent=progress===100?'Ruta completada':progress?'Continúa tu ruta':'Comienza con la orientación';
  document.getElementById('moduleCountMini').textContent=`${doneModules}/4`;
  document.getElementById('resourceCountMini').textContent=`${doneResources}/${totalResources()}`;
  document.getElementById('gradeMini').textContent=`${avg}%`;
  document.getElementById('moduleHeaderProgress').textContent=`${doneModules} de 4 finalizados`;
  document.getElementById('evaluationAverage').textContent=`Promedio de autoevaluaciones: ${avg}%`;
  document.getElementById('routeRecommendation').textContent=recommendationText();
  document.getElementById('gradeSummary').innerHTML=`<article class="progress-kpi primary"><span class="kpi-icon">📈</span><div><strong>${progress}%</strong><span>Progreso general</span></div></article><article class="progress-kpi"><span class="kpi-icon">🧩</span><div><strong>${doneResources}/${totalResources()}</strong><span>Actividades completadas</span></div></article><article class="progress-kpi"><span class="kpi-icon">✅</span><div><strong>${avg}%</strong><span>Promedio de autoevaluaciones</span></div></article><article class="progress-kpi"><span class="kpi-icon">🎓</span><div><strong>${doneModules}/4</strong><span>Módulos finalizados</span></div></article>`;
  document.getElementById('progressDetail').innerHTML=courseModules.map(m=>{const res=completedResources(m.number),grade=moduleGrade(m.number),attempts=appState.attempts[m.number]||0,percent=Math.round(res/m.resources.length*100),complete=moduleComplete(m.number),activityPercent=percent,assessmentDone=moduleAssessmentDone(m.number);return `<article class="progress-module-card progress-module-${m.number}"><div class="progress-title"><div><span class="progress-module-label">Módulo ${m.number}</span><h3>${esc(m.title)}</h3></div><span class="completion-badge ${complete?'done':''}">${complete?'Finalizado':'En proceso'}</span></div><div class="progress-main-row"><div class="progress-big-number"><strong>${percent}%</strong><span>avance por actividades</span></div><div class="progress-bars"><label>Actividades <strong>${activityPercent}%</strong></label><div class="bar"><span style="width:${activityPercent}%"></span></div><label>Autoevaluación <strong>${assessmentDone?'realizada':'pendiente'}${assessmentDone?` · ${grade}%`:''}</strong></label><div class="bar evaluation-bar"><span style="width:${assessmentDone?100:0}%"></span></div></div></div><div class="progress-module-metrics"><span>${res}/${m.resources.length} actividades</span><span>${assessmentDone?`${grade}% mejor resultado`:'autoevaluación pendiente'}</span><span>${attempts} intento(s)</span></div></article>`}).join('');
  const actions=[];if(!appState.diagnostic)actions.push('Completar la orientación inicial.');courseModules.forEach(m=>{if(completedResources(m.number)<m.resources.length)actions.push(`Continuar actividades del módulo ${m.number}.`);else if(!moduleAssessmentDone(m.number))actions.push(`Realizar la autoevaluación del módulo ${m.number}.`);});document.getElementById('nextActions').innerHTML=(actions.length?actions.slice(0,4):['¡Ruta completa! Puedes repasar cualquier módulo.']).map(a=>`<li>${esc(a)}</li>`).join('');
}
function renderAllDynamic(){
  renderModules();renderResources(document.getElementById('resourceFilter')?.value||'all');renderEvaluations();renderForum();renderProgressWidgets();renderDiagnostic();
}

function attachGoModuleEvents(){
  document.querySelectorAll('[data-go-module]').forEach(b=>b.addEventListener('click',()=>{showSection('modulos');showModule(Number(b.dataset.goModule));}));
}
function showUtility(type){
  const content=document.getElementById('utilityDialogContent');
  if(type==='search')content.innerHTML=`<h2 id="utilityDialogTitle">Buscar en LEXIA</h2><label for="courseSearch">Tema o palabra clave</label><input id="courseSearch" class="dialog-input" placeholder="Ej.: vigencia, citación, jurisprudencia"><div id="searchResults" class="search-results" role="status"></div>`;
  if(type==='notifications')content.innerHTML='<h2 id="utilityDialogTitle">Recordatorios</h2><ul><li>Realiza la orientación inicial para personalizar tu ruta.</li><li>Completa todas las actividades de un módulo.</li><li>Revisa la retroalimentación de cada autoevaluación para reforzar tu aprendizaje.</li></ul>';
  if(type==='messages')content.innerHTML=`<h2 id="utilityDialogTitle">Mensaje de Lexia</h2><div class="lexia-message"><img src="assets/lexia-variantes/lexia-mini.png" alt=""><p>${esc(recommendationText())}</p></div><p>Puedes consultar tu avance y descargar un resumen del progreso desde la sección Progreso.</p>`;
  document.getElementById('utilityDialog').showModal();
  if(type==='search'){document.getElementById('courseSearch').addEventListener('input',runSearch);document.getElementById('courseSearch').focus();}
  if(type==='notifications'){appState.notificationsRead=true;saveState();document.getElementById('notificationCount').hidden=true;}
}
function runSearch(e){
  const term=e.target.value.trim().toLowerCase(),root=document.getElementById('searchResults');
  if(term.length<2){root.innerHTML='<p>Escribe al menos dos caracteres.</p>';return;}
  const results=[];
  courseModules.forEach(m=>{const moduleText=[m.title,m.themes,m.objective,...m.contents].join(' ').toLowerCase();if(moduleText.includes(term))results.push({label:`Módulo ${m.number}: ${m.title}`,module:m.number});m.resources.forEach((r,i)=>{if([r.title,r.description,r.type].join(' ').toLowerCase().includes(term))results.push({label:r.title,module:m.number,resource:i});});});
  root.innerHTML=results.length?results.slice(0,12).map(r=>`<button class="search-result" data-search-module="${r.module}" ${r.resource!==undefined?`data-search-resource="${r.resource}"`:''}>${esc(r.label)}</button>`).join(''):'<p>No se encontraron coincidencias.</p>';
  root.querySelectorAll('.search-result').forEach(b=>b.addEventListener('click',()=>{document.getElementById('utilityDialog').close();if(b.dataset.searchResource!==undefined){showSection('modulos');showModule(Number(b.dataset.searchModule));openActivity(Number(b.dataset.searchModule),Number(b.dataset.searchResource));}else{showSection('modulos');showModule(Number(b.dataset.searchModule));}}));
}
function continueRoute(){
  if(!appState.diagnostic){showSection('diagnostico');return;}
  const pending=courseModules.find(m=>!moduleComplete(m.number));
  if(pending){showSection('modulos');showModule(pending.number);}else showSection('progreso');
}
function exportProgress(){
  const data={exportedAt:new Date().toISOString(),mode:'local-anonymous',diagnostic:appState.diagnostic,progress:overallProgress(),averageGrade:averageGrade(),modules:courseModules.map(m=>({module:m.number,title:m.title,activities:`${completedResources(m.number)}/${m.resources.length}`,grade:moduleGrade(m.number),completed:moduleComplete(m.number)})),forumPosts:appState.forum.length};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='resumen-progreso-lexia.json';a.click();URL.revokeObjectURL(url);
}

document.querySelectorAll('.menu-item').forEach(i=>i.addEventListener('click',()=>showSection(i.dataset.section)));
document.querySelectorAll('[data-section-target]').forEach(b=>b.addEventListener('click',()=>showSection(b.dataset.sectionTarget)));
document.getElementById('toggleSidebar').addEventListener('click',toggleSidebar);
document.getElementById('closeSidebar').addEventListener('click',()=>{closeSidebar();document.getElementById('toggleSidebar').focus();});
document.getElementById('sidebarBackdrop').addEventListener('click',closeSidebar);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar();});
document.getElementById('activityDialog').addEventListener('close',()=>document.getElementById('activityDialog').classList.remove('suin-dialog','jur-dialog','mission-dialog','video-dialog','compare-dialog','source-dialog','validity-dialog','source-exercise-dialog','validity-mission-dialog','org-video-dialog','matrix-dialog','classification-info-dialog','file-assessment-dialog','comm-video-dialog','citation-dialog','doc-guide-dialog','summary-template-dialog'));
window.addEventListener('resize',()=>{if(!window.matchMedia('(max-width: 920px)').matches){document.getElementById('sidebar').setAttribute('aria-hidden','false');document.body.classList.remove('menu-open');document.getElementById('sidebarBackdrop').classList.remove('open');}else if(!document.getElementById('sidebar').classList.contains('open'))document.getElementById('sidebar').setAttribute('aria-hidden','true');});
document.getElementById('resourceFilter').addEventListener('change',e=>renderResources(e.target.value));
document.getElementById('publishForum').addEventListener('click',publishForum);
document.getElementById('forumMessage').addEventListener('input',e=>document.getElementById('forumCounter').textContent=`${e.target.value.length}/1200`);
document.getElementById('openSearch').addEventListener('click',()=>showUtility('search'));
document.getElementById('openNotifications').addEventListener('click',()=>showUtility('notifications'));
document.getElementById('openMessages').addEventListener('click',()=>showUtility('messages'));
document.getElementById('continueRoute').addEventListener('click',continueRoute);
document.getElementById('exportProgress').addEventListener('click',exportProgress);
document.getElementById('resetProgress').addEventListener('click',()=>{if(confirm('¿Deseas borrar todo tu progreso, respuestas y reflexiones? Esta acción no se puede deshacer.')){clearStoredState();appState=defaultState();renderAllDynamic();showSection('inicio');showStorageWarning();}});
if(appState.notificationsRead)document.getElementById('notificationCount').hidden=true;
renderAllDynamic();
showStorageWarning();
if(window.matchMedia('(max-width: 920px)').matches)document.getElementById('sidebar').setAttribute('aria-hidden','true');
showSection(['inicio','diagnostico','modulos','evaluacion','foro','progreso','fuentes','privacidad'].includes(appState.lastSection)?appState.lastSection:'inicio',false);
