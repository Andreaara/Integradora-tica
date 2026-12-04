export const UNITS_META = [
{
id: 1,
roman: 'I',
title: 'Fundamentos de la ética en las TIC',
shortTitle: 'Unidad I',
description: 'Moral, valores, dilemas éticos, desarrollo de software, privacidad y cumplimiento.'
},
{
id: 2,
roman: 'II',
title: 'Datos personales y derecho de la propiedad',
shortTitle: 'Unidad II',
description: 'Marco constitucional, derechos ARCO, derechos de autor, propiedad industrial y código.'
},
{
id: 3,
roman: 'III',
title: 'Delitos informáticos',
shortTitle: 'Unidad III',
description: 'Delitos informáticos, Código Penal, Convenio de Budapest, estafas, e-waste e IA.'
},
{
id: 4,
roman: 'IV',
title: 'Aplicaciones de la ética y la legislación en las TIC',
shortTitle: 'Unidad IV',
description: 'Investigación en línea, redes sociales, copyleft, comercio electrónico y sesgos en IA.'
}
];

export function shuffleArray(array) {
const copy = [...array];
for (let i = copy.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[copy[i], copy[j]] = [copy[j], copy[i]];
}
return copy;
}

export const QUESTION_BANK = [
// =========================================================================
// UNIDAD I: FUNDAMENTOS DE LA ÉTICA EN LAS TIC (10 Preguntas)
// =========================================================================
{
id: 'u1-q1',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Conceptos básicos de ética',
question:
'En el entorno corporativo de TI, ¿cuál es la diferencia fundamental entre la "moral" y la "ética"?',
options: [
'La moral es un conjunto de normas y costumbres adquiridas socialmente, mientras que la ética es la reflexión filosófica y racional sobre dichas normas y su aplicación.',
'La moral aplica exclusivamente a las leyes gubernamentales y la ética únicamente a los contratos de software.',
'La ética cambia según las creencias religiosas de cada programador, mientras que la moral es un estándar internacional ISO.',
'No existe diferencia conceptual; ambos términos son sinónimos exactos en la legislación informática.'
],
correctIndex: 0,
hint: 'Piensa en cuál concepto se refiere a las costumbres practicadas por un grupo y cuál a la reflexión crítica sobre el comportamiento humano.',
explanation:
'La moral comprende el conjunto de costumbres, normas y valores transmitidos por la sociedad, mientras que la ética constituye el análisis racional y crítico que fundamenta la toma de decisiones responsables.'
},
{
id: 'u1-q2',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Conceptos básicos de ética (Dilemas)',
question:
'Un ingeniero de datos descubre que el algoritmo de selección de personal descarta automáticamente currículums de ciertos códigos postales, pero su jefe le ordena mantenerlo en secreto. ¿A qué concepto se enfrenta el ingeniero?',
options: [
'A una auditoría de redundancia cíclica.',
'A un dilema ético, donde entran en conflicto su deber de lealtad laboral con los principios de justicia y no discriminación.',
'A un procedimiento estándar de cumplimiento normativo preventivo.',
'A una vulnerabilidad de denegación de servicio distribuido.'
],
correctIndex: 1,
hint: 'Ocurre cuando una persona debe elegir entre dos o más opciones que comprometen distintos valores o principios morales.',
explanation:
'Un dilema ético surge cuando un profesional enfrenta una situación en la que diferentes valores o deberes entran en conflicto y ninguna alternativa parece completamente libre de consecuencias negativas.'
},
{
id: 'u1-q3',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Ética en el desarrollo de software',
question:
'Durante el ciclo de vida del desarrollo de software, ¿qué práctica refleja directamente un compromiso ético del equipo de ingeniería?',
options: [
'Ocultar errores críticos conocidos en la versión de producción para cumplir con la fecha de entrega comercial.',
'Implementar "patrones oscuros" (dark patterns) para dificultar que el usuario cancele su suscripción.',
'Garantizar la calidad, seguridad, transparencia y ausencia de puertas traseras (backdoors) antes de liberar el sistema.',
'Recopilar la geolocalización y contactos del usuario sin informarle, incluso si la aplicación es una calculadora.'
],
correctIndex: 2,
hint: 'La ética en el desarrollo de software prioriza la seguridad, transparencia y respeto al usuario por encima del beneficio inmediato.',
explanation:
'La ética en el desarrollo de software exige entregar productos seguros, transparentes y confiables, evitando funcionalidades ocultas o engañosas que perjudiquen a los usuarios.'
},
{
id: 'u1-q4',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Ética para empleados y usuarios de TI',
question:
'¿Cuál de las siguientes conductas corresponde a un principio ético esencial para los empleados que administran infraestructura y bases de datos en una organización?',
options: [
'Consultar el historial médico o salarial de compañeros de trabajo por simple curiosidad aprovechando sus permisos de administrador.',
'Compartir sus credenciales de acceso privilegiado con becarios para agilizar tareas operativas.',
'Mantener la confidencialidad estricta de la información a la que tienen acceso y utilizar los recursos institucionales solo para fines autorizados.',
'Instalar software pirata en los servidores corporativos para ahorrar presupuesto al departamento.'
],
correctIndex: 2,
hint: 'Los privilegios administrativos conllevan el deber de resguardo y uso responsable de los activos de información.',
explanation:
'Los empleados y administradores de TI deben ejercer sus privilegios con integridad, respetando la confidencialidad de los datos y utilizando los sistemas exclusivamente para propósitos legítimos de la organización.'
},
{
id: 'u1-q5',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Elementos éticos fundamentales en las TIC',
question:
'Dentro de los elementos éticos fundamentales en las TIC, ¿a qué se refiere el principio de "Acceso equitativo"?',
options: [
'A que todos los empleados de una empresa tengan la contraseña de administrador del servidor principal.',
'A promover la inclusión digital y reducir la brecha tecnológica para que todas las personas puedan beneficiarse de las TIC sin discriminación.',
'A permitir que cualquier usuario modifique el código fuente de sistemas bancarios privados.',
'A cobrar exactamente la misma tarifa de internet a grandes corporaciones y a escuelas rurales.'
],
correctIndex: 1,
hint: 'Este principio busca combatir la brecha digital y fomentar la igualdad de oportunidades tecnológicas.',
explanation:
'El acceso equitativo como elemento ético fundamental busca garantizar que los beneficios de las TIC estén disponibles de manera justa e inclusiva, mitigando la brecha digital por motivos económicos, geográficos o de discapacidad.'
},
{
id: 'u1-q6',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Elementos éticos fundamentales: Responsabilidad',
question:
'Si un sistema automatizado falla debido a una negligencia en las pruebas de validación y provoca pérdidas a los clientes, ¿qué elemento ético fundamental obliga a la empresa y a los desarrolladores a asumir las consecuencias y reparar el daño?',
options: [
'La responsabilidad (accountability).',
'La obsolescencia programada.',
'La neutralidad de la red.',
'La portabilidad numérica.'
],
correctIndex: 0,
hint: 'Implica responder por las acciones, decisiones y omisiones en el diseño y operación tecnológica.',
explanation:
'La responsabilidad (accountability) en las TIC establece que los profesionales y organizaciones deben rendir cuentas por el impacto, fallos y consecuencias derivadas de los sistemas que crean o gestionan.'
},
{
id: 'u1-q7',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Dilemas éticos en el uso de las TIC',
question:
'Un estudiante de ingeniería toma bloques completos de código de un repositorio privado sin autorización ni atribución y los presenta como desarrollo propio en su proyecto final. ¿Qué dilema o falta ética está cometiendo?',
options: [
'Ciberacoso (Cyberbullying).',
'Desinformación algorítmica.',
'Plagio y violación a la propiedad intelectual.',
'Ingeniería social inversa.'
],
correctIndex: 2,
hint: 'Consiste en apropiarse de obras, ideas o código ajeno haciéndolos pasar como propios.',
explanation:
'El plagio en el ámbito tecnológico ocurre cuando se copia o utiliza código, documentación o ideas de terceros sin otorgar el crédito correspondiente ni respetar los términos de licencia.'
},
{
id: 'u1-q8',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Dilemas éticos: Desinformación y Ciberacoso',
question:
'¿Por qué la difusión masiva de noticias falsas (fake news) y campañas de hostigamiento digital representan desafíos éticos críticos en las plataformas TIC actuales?',
options: [
'Porque consumen demasiada memoria RAM en los servidores DNS globales.',
'Porque erosionan la confianza social, manipulan la opinión pública y atentan contra la dignidad e integridad psicológica de las personas.',
'Porque impiden que los navegadores web actualicen sus certificados SSL.',
'Porque reducen la velocidad de transferencia de los cables de fibra óptica submarinos.'
],
correctIndex: 1,
hint: 'Considera el impacto humano, social y democrático de la desinformación y el ciberacoso.',
explanation:
'La desinformación y el ciberacoso vulneran derechos fundamentales, dañan la reputación y salud emocional de los individuos y distorsionan los procesos democráticos y sociales.'
},
{
id: 'u1-q9',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Toma de decisiones éticas',
question:
'Al aplicar una metodología estructurada para la toma de decisiones éticas en TI, ¿cuál debe ser el primer paso antes de ejecutar una acción técnica?',
options: [
'Formatear los registros de auditoría para evitar responsabilidades futuras.',
'Identificar claramente los hechos, los actores involucrados (stakeholders) y los valores o derechos que podrían verse afectados.',
'Delegar toda la decisión exclusivamente al departamento de ventas.',
'Implementar la solución más económica sin evaluar el impacto en los usuarios.'
],
correctIndex: 1,
hint: 'Toda decisión ética requiere primero comprender el contexto y quiénes resultarán afectados.',
explanation:
'La toma de decisiones éticas inicia con el diagnóstico objetivo de los hechos, la identificación de las partes interesadas (stakeholders) y el análisis de los principios éticos en juego.'
},
{
id: 'u1-q10',
unit: 1,
unitTitle: 'Unidad I: Fundamentos de la ética en las TIC',
topic: 'Cumplimiento normativo (Políticas y procedimientos)',
question:
'¿Cuál es la función principal de las "políticas" y "procedimientos" dentro del cumplimiento normativo ético de una organización de TI?',
options: [
'Sustituir por completo las leyes federales del país donde opera la empresa.',
'Traducir los principios éticos y requisitos legales en reglas claras de conducta y pasos operativos verificables para todo el personal.',
'Aumentar la burocracia para impedir que los desarrolladores utilicen herramientas modernas.',
'Garantizar que la empresa nunca sea auditada por autoridades externas.'
],
correctIndex: 1,
hint: 'Las políticas definen "qué" se debe hacer y los procedimientos detallan "cómo" cumplirlo en la práctica.',
explanation:
'Las políticas establecen los lineamientos institucionales obligatorios y los procedimientos definen los pasos concretos para asegurar que las operaciones diarias cumplan con la ética y la ley.'
},

// =========================================================================
// UNIDAD II: DATOS PERSONALES Y DERECHO DE LA PROPIEDAD (10 Preguntas)
// =========================================================================
{
id: 'u2-q1',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Marco constitucional y Derecho a la información',
question:
'En el marco constitucional mexicano, ¿qué artículo garantiza el derecho de toda persona al libre acceso a información plural y oportuna, así como a buscar, recibir y difundir información e ideas de toda índole?',
options: [
'Artículo 6° Constitucional.',
'Artículo 27 Constitucional.',
'Artículo 123 Constitucional.',
'Artículo 3° Constitucional.'
],
correctIndex: 0,
hint: 'Este mismo artículo constitucional establece las bases del derecho de acceso a la información pública y las TIC.',
explanation:
'El Artículo 6° de la Constitución Política de los Estados Unidos Mexicanos consagra la libertad de expresión, el derecho a la información y el acceso a las tecnologías de la información y comunicación.'
},
{
id: 'u2-q2',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Protección de datos personales (Derechos ARCO)',
question:
'En el régimen jurídico mexicano de protección de datos personales (LFPDPPP), ¿qué significan las siglas de los derechos "ARCO" que posee todo titular sobre su información?',
options: [
'Auditoría, Respaldo, Cifrado y Operación.',
'Acceso, Rectificación, Cancelación y Oposición.',
'Autorización, Registro, Control y Omisión.',
'Almacenamiento, Recuperación, Conectividad y Optimización.'
],
correctIndex: 1,
hint: 'Son los cuatro derechos fundamentales que permiten al ciudadano controlar el uso de sus datos personales.',
explanation:
'Los derechos ARCO facultan al titular para Acceder a sus datos personales, Rectificarlos si son inexactos, Cancelarlos cuando considere que no se requieren y Oponerse a su tratamiento para fines específicos.'
},
{
id: 'u2-q3',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Privacidad de datos y Aviso de Privacidad',
question:
'Antes de recabar datos personales de usuarios mediante un formulario web o aplicación móvil en México, ¿qué obligación legal ineludible tiene el responsable del tratamiento?',
options: [
'Publicar el código fuente de su base de datos en un diario oficial.',
'Poner a disposición del titular el Aviso de Privacidad informando las finalidades del tratamiento y obtener su consentimiento.',
'Enviar una copia de la base de datos a todas las empresas de mercadotecnia afiliadas.',
'Solicitar autorización judicial previa por cada nuevo usuario registrado.'
],
correctIndex: 1,
hint: 'Es el documento físico, electrónico o en cualquier formato que informa al usuario para qué se usarán sus datos.',
explanation:
'El principio de información exige que el responsable ponga a disposición del titular el Aviso de Privacidad previo a la obtención de los datos, detallando identidad, finalidades y mecanismos para ejercer derechos ARCO.'
},
{
id: 'u2-q4',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Derecho de petición de datos y jurisprudencia',
question:
'¿Qué papel desempeña la jurisprudencia en la evolución del marco constitucional sobre privacidad y derecho de petición de datos en el entorno digital?',
options: [
'Anula la validez de los contratos electrónicos firmados con firma electrónica avanzada.',
'Interpreta y adapta las normas constitucionales y legales ante nuevos escenarios tecnológicos donde la ley escrita resulta insuficiente o ambigua.',
'Permite que las empresas privadas ignoren las solicitudes de eliminación de datos de los ciudadanos.',
'Establece las tarifas de impuestos por el uso de servidores en la nube.'
],
correctIndex: 1,
hint: 'La jurisprudencia surge de las resoluciones reiteradas de los tribunales al interpretar la ley en casos concretos.',
explanation:
'La jurisprudencia permite actualizar y precisar el alcance de derechos como la privacidad, la libertad de expresión y el acceso a datos frente al rápido avance tecnológico.'
},
{
id: 'u2-q5',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Ley Federal del Derecho de Autor (LFDA)',
question:
'De acuerdo con la Ley Federal del Derecho de Autor (LFDA) en México, ¿cómo se protegen legalmente los programas de computación (software)?',
options: [
'Como invenciones mecánicas sujetas únicamente a patente industrial por 5 años.',
'En los mismos términos que las obras literarias, protegiendo tanto el código fuente como el código objeto.',
'No reciben protección legal en México a menos que sean desarrollados por entidades gubernamentales.',
'Únicamente mediante registro de marca comercial ante la Secretaría de Economía.'
],
correctIndex: 1,
hint: 'El software se considera una creación intelectual expresada en un lenguaje de programación, equiparable a una obra escrita.',
explanation:
'La LFDA protege los programas de computación en los mismos términos que las obras literarias, amparando su expresión en código fuente y código objeto contra reproducción no autorizada.'
},
{
id: 'u2-q6',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Ley de Propiedad Industrial vs Derecho de Autor',
question:
'¿Cuál es la distinción clave entre la protección otorgada por la Ley Federal del Derecho de Autor y la Ley Federal de Protección a la Propiedad Industrial en el ámbito tecnológico?',
options: [
'El Derecho de Autor protege la expresión original de obras (como software y bases de datos), mientras que la Propiedad Industrial protege invenciones técnicas (patentes), modelos de utilidad, diseños industriales y signos distintivos (marcas).',
'El Derecho de Autor solo protege hardware y la Propiedad Industrial solo protege canciones digitales.',
'La Propiedad Industrial es gratuita y automática sin registro, mientras que el Derecho de Autor requiere examen de novedad mundial.',
'Ambas leyes regulan exclusivamente los nombres de dominio .com.mx.'
],
correctIndex: 0,
hint: 'Una rama protege la creación artística/literaria/software y la otra protege invenciones técnicas y marcas comerciales.',
explanation:
'La propiedad intelectual se divide en Derechos de Autor (obras literarias, artísticas, software) y Propiedad Industrial (patentes de invención, marcas, secretos industriales).'
},
{
id: 'u2-q7',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Licenciamiento y derechos de autor digitales',
question:
'Dentro de los derechos de autor en el ámbito digital, ¿qué diferencia existe entre los "derechos morales" y los "derechos patrimoniales" del creador de un software?',
options: [
'Los derechos morales pueden venderse al mejor postor; los patrimoniales nunca pueden transferirse.',
'Los derechos morales son inalienables e irrenunciables (reconocimiento de autoría), mientras que los patrimoniales permiten explotar económicamente la obra y otorgar licencias de uso.',
'Los derechos morales duran 1 año y los patrimoniales duran 24 horas.',
'Solo las empresas tienen derechos morales y solo el gobierno tiene derechos patrimoniales.'
],
correctIndex: 1,
hint: 'Uno vincula perpetuamente al autor con su creación y el otro regula los beneficios económicos y licencias.',
explanation:
'El derecho moral reconoce la paternidad del autor sobre su obra de forma perpetua e inalienable; el derecho patrimonial faculta para autorizar o prohibir su reproducción, distribución y comercialización.'
},
{
id: 'u2-q8',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Revisión y auditoría de código',
question:
'Desde una perspectiva legal y normativa, ¿qué condición es indispensable antes de realizar una revisión, ingeniería inversa o auditoría de seguridad sobre el código de un programa de computación?',
options: [
'Publicar las vulnerabilidades encontradas en redes sociales antes de avisar al propietario.',
'Contar con la autorización expresa del titular de los derechos o actuar dentro de los supuestos legales permitidos (como interoperabilidad o auditoría contratada bajo acuerdo de confidencialidad).',
'Modificar el código fuente original para insertar publicidad propia.',
'Eliminar los avisos de copyright del encabezado de los archivos fuente.'
],
correctIndex: 1,
hint: 'Auditar o descompilar software sin permiso puede constituir una infracción de propiedad intelectual o acceso ilícito.',
explanation:
'La revisión y auditoría de código debe regirse por contratos formales, acuerdos de confidencialidad (NDA) y respeto estricto a los límites establecidos por las leyes de derechos de autor y seguridad informática.'
},
{
id: 'u2-q9',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Triada CIA (Confidencialidad, Integridad, Disponibilidad)',
question:
'Al proteger datos personales y activos digitales, ¿qué garantiza el principio de "Integridad" dentro de la triada de seguridad de la información?',
options: [
'Que la información esté accesible las 24 horas del día desde cualquier teléfono móvil.',
'Que la información se mantenga exacta, completa y sin alteraciones no autorizadas durante su almacenamiento o transmisión.',
'Que el código fuente sea publicado bajo licencia de dominio público.',
'Que los servidores estén ubicados físicamente fuera del territorio nacional.'
],
correctIndex: 1,
hint: 'Se refiere a la exactitud y completitud de los datos, evitando manipulaciones indebidas.',
explanation:
'La integridad asegura que los datos no sean modificados, corrompidos o destruidos de manera no autorizada, manteniendo su exactitud y confiabilidad.'
},
{
id: 'u2-q10',
unit: 2,
unitTitle: 'Unidad II: Datos personales y derecho de la propiedad',
topic: 'Libertad de expresión en el entorno digital',
question:
'¿Cuál es un límite jurídico reconocido internacionalmente al ejercicio de la libertad de expresión en medios digitales y plataformas de internet?',
options: [
'La crítica constructiva hacia el diseño de una interfaz de usuario.',
'La incitación directa a la violencia, el discurso de odio, la difusión de pornografía infantil y la violación grave a la privacidad o reputación de terceros.',
'La publicación de tutoriales de programación en lenguaje Python.',
'El debate académico sobre políticas públicas de telecomunicaciones.'
],
correctIndex: 1,
hint: 'Ningún derecho fundamental es absoluto cuando vulnera gravemente derechos humanos de otras personas.',
explanation:
'Aunque la libertad de expresión digital está ampliamente protegida, encuentra límites legítimos en la protección de derechos de terceros, la dignidad humana, la seguridad nacional y la prevención de delitos.'
},

// =========================================================================
// UNIDAD III: DELITOS INFORMÁTICOS (10 Preguntas)
// =========================================================================
{
id: 'u3-q1',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Definición y naturaleza de los delitos informáticos',
question:
'En la doctrina jurídico-informática, ¿cómo se distinguen los delitos informáticos "propios" (como fin) de los "impropios" (como medio)?',
options: [
'Los propios atentan directamente contra los sistemas, redes y datos en sí mismos (ej. sabotaje informático), mientras que los impropios usan las TIC como instrumento para cometer delitos tradicionales (ej. fraude bancario).',
'Los propios los cometen empresas y los impropios los cometen menores de edad.',
'Los propios no tienen sanción penal y los impropios solo se castigan con trabajo comunitario.',
'Los propios ocurren únicamente sin conexión a internet y los impropios solo en redes Wi-Fi públicas.'
],
correctIndex: 0,
hint: 'Analiza si el sistema informático es el objetivo del ataque o la herramienta para cometer otro ilícito.',
explanation:
'Los delitos informáticos pueden atacar directamente la confidencialidad, integridad y disponibilidad de los sistemas (como fin), o utilizar la tecnología para ejecutar conductas ilícitas clásicas como estafas o extorsiones (como medio).'
},
{
id: 'u3-q2',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Normatividad Nacional (Código Penal Federal)',
question:
'En México, ¿cómo tipifica el Código Penal Federal el acceso ilícito a sistemas y equipos de informática protegidos por algún mecanismo de seguridad?',
options: [
'Lo considera una falta administrativa menor sin consecuencias penales.',
'Lo sanciona con penas de prisión y multa a quien sin autorización modifique, destruya o provoque pérdida de información, o simplemente conozca o copie información contenida en sistemas protegidos.',
'Lo permite libremente siempre que el atacante no obtenga ganancias económicas.',
'Lo regula exclusivamente mediante la Ley Federal del Trabajo.'
],
correctIndex: 1,
hint: 'El Título Noveno del Código Penal Federal aborda la revelación de secretos y acceso ilícito a sistemas y equipos de informática.',
explanation:
'El Código Penal Federal (arts. 211 bis 1 al 211 bis 7) sanciona el acceso no autorizado, la intercepción, modificación, destrucción o copia de información en sistemas informáticos protegidos, agravando las penas si son sistemas del Estado o financieros.'
},
{
id: 'u3-q3',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Normatividad Internacional (Convenio de Budapest)',
question:
'¿Cuál es el instrumento internacional más relevante en materia de cooperación penal, armonización legislativa y obtención de evidencia electrónica contra la ciberdelincuencia?',
options: [
'El Protocolo de Kioto sobre emisiones industriales.',
'El Convenio sobre la Ciberdelincuencia del Consejo de Europa (Convenio de Budapest).',
'El Tratado de Libre Comercio de América del Norte de 1994.',
'La Declaración de Ginebra sobre navegación marítima.'
],
correctIndex: 1,
hint: 'Lleva el nombre de la capital de Hungría y establece estándares globales contra los delitos cibernéticos.',
explanation:
'El Convenio de Budapest es el primer tratado internacional que busca hacer frente a los delitos informáticos y en internet mediante la armonización de leyes nacionales, mejora de técnicas de investigación y cooperación internacional.'
},
{
id: 'u3-q4',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Delitos contra el patrimonio (Phishing y Estafas)',
question:
'Un ciberdelincuente envía correos electrónicos suplantando la identidad de una institución bancaria para engañar a los usuarios y robar sus credenciales de acceso, vaciando posteriormente sus cuentas. ¿Qué conducta delictiva se configura?',
options: [
'Un delito contra el patrimonio (fraude/estafa informática mediante phishing y suplantación de identidad).',
'Una auditoría de penetración autorizada por el Banco de México.',
'Un ejercicio legítimo de mercadotecnia directa.',
'Una infracción de tránsito digital.'
],
correctIndex: 0,
hint: 'Combina ingeniería social (phishing) con el apoderamiento ilícito de recursos financieros.',
explanation:
'El phishing utilizado para obtener credenciales y transferir fondos constituye un delito patrimonial (fraude/estafa informática) que vulnera tanto la seguridad de los sistemas como el patrimonio de las víctimas.'
},
{
id: 'u3-q5',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Delitos contra el patrimonio (Ransomware y Daños)',
question:
'Cuando un atacante infecta la red de un hospital con malware tipo "Ransomware", cifrando sus bases de datos críticas y exigiendo un rescate económico para liberarlas, ¿qué bienes jurídicos principales están siendo vulnerados?',
options: [
'Únicamente el derecho de marca registrada del proveedor de antivirus.',
'La integridad y disponibilidad de los sistemas, el patrimonio de la institución (extorsión/daño informático) y potencialmente la salud o vida de los pacientes.',
'Exclusivamente la velocidad de ancho de banda de la red local.',
'Ninguno, si el pago del rescate se solicita en criptomonedas.'
],
correctIndex: 1,
hint: 'El ransomware bloquea el acceso a los datos mediante cifrado malicioso y exige un pago bajo amenaza.',
explanation:
'El ransomware constituye una grave conducta delictiva que combina sabotaje/daño informático, acceso ilícito y extorsión contra el patrimonio, con impactos críticos en servicios esenciales.'
},
{
id: 'u3-q6',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Delitos contra la Propiedad Intelectual',
question:
'¿Qué conducta constituye un delito en materia de derechos de autor y propiedad intelectual en el entorno digital según la legislación penal?',
options: [
'Crear una copia de seguridad personal de un programa adquirido legalmente.',
'Producir, reproducir, distribuir o comercializar a escala comercial copias no autorizadas de software o eludir medidas tecnológicas de protección (DRM) con fines de lucro.',
'Desarrollar un programa propio desde cero que resuelve el mismo problema que otro software comercial.',
'Utilizar software de código abierto bajo licencia MIT en un proyecto universitario.'
],
correctIndex: 1,
hint: 'La piratería comercial y la elusión de candados digitales con fines de lucro están penadas por la ley.',
explanation:
'El Código Penal Federal sanciona la reproducción, distribución y comercialización dolosa y con fin de especulación comercial de obras protegidas sin autorización, así como la elusión de medidas tecnológicas de protección.'
},
{
id: 'u3-q7',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Responsabilidad social y ambiental en las TIC',
question:
'En relación con la responsabilidad social y ambiental en el área de las TIC, ¿qué problemática ética y legal surge del manejo inadecuado de los desechos electrónicos (e-waste)?',
options: [
'La saturación de direcciones IPv4 en los routers domésticos.',
'La contaminación grave de suelos y mantos freáticos por metales pesados (plomo, mercurio, cadmio) y el incumplimiento de normativas ambientales sobre disposición de residuos tecnológicos.',
'La pérdida automática de las patentes de hardware reciclado.',
'El incremento en el costo de las licencias de sistemas operativos.'
],
correctIndex: 1,
hint: 'Los componentes electrónicos contienen sustancias tóxicas que requieren gestión ambiental especializada.',
explanation:
'La responsabilidad socioambiental en TI exige gestionar el ciclo de vida del hardware, promover el reciclaje certificado y cumplir las leyes ambientales para evitar la contaminación por basura electrónica.'
},
{
id: 'u3-q8',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Normas y leyes en Inteligencia Artificial',
question:
'¿Qué enfoque adoptan las normativas internacionales pioneras en Inteligencia Artificial, como el Reglamento de IA de la Unión Europea (EU AI Act)?',
options: [
'Prohibir completamente el uso de cualquier algoritmo de aprendizaje automático en todo el mundo.',
'Un enfoque basado en niveles de riesgo (inaceptable, alto, limitado y mínimo), prohibiendo prácticas como la puntuación social y exigiendo transparencia y supervisión humana en sistemas de alto riesgo.',
'Eximir de toda responsabilidad legal a los fabricantes de IA cuando sus modelos causen daños.',
'Obligar a que todas las redes neuronales sean programadas únicamente en lenguaje ensamblador.'
],
correctIndex: 1,
hint: 'Clasifica los sistemas de IA según el nivel de peligro que representan para los derechos fundamentales y la seguridad.',
explanation:
'Las regulaciones modernas de IA establecen marcos basados en riesgos, prohibiendo usos que vulneran derechos fundamentales (manipulación subliminal, vigilancia biométrica masiva indiscriminada) y regulando estrictamente sistemas críticos.'
},
{
id: 'u3-q9',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Prevención de delitos informáticos',
question:
'¿Cuál de las siguientes medidas constituye una estrategia integral de prevención técnica y organizacional contra delitos informáticos en una empresa?',
options: [
'Utilizar la misma contraseña maestra en todos los servidores para recordarla fácilmente.',
'Implementar autenticación multifactor (MFA), cifrado de datos, gestión de parches, segmentación de red y capacitación continua contra ingeniería social.',
'Desactivar los registros de eventos (logs) para mejorar el rendimiento del disco duro.',
'Conectar las bases de datos de producción directamente a internet sin firewall.'
],
correctIndex: 1,
hint: 'La prevención efectiva combina controles técnicos de defensa en profundidad con concienciación del factor humano.',
explanation:
'La prevención de ciberdelitos requiere defensa en profundidad: controles técnicos (MFA, cifrado, parches, firewalls) sumados a políticas de seguridad y formación del personal.'
},
{
id: 'u3-q10',
unit: 3,
unitTitle: 'Unidad III: Delitos informáticos',
topic: 'Estrategias de cumplimiento normativo empresarial',
question:
'Cuando ocurre un incidente de ciberseguridad con posible relevancia penal en una organización, ¿qué acción es crucial dentro de la estrategia de cumplimiento normativo y respuesta a incidentes?',
options: [
'Apagar inmediatamente todos los servidores desconectándolos de la corriente y borrar los archivos temporales.',
'Preservar la cadena de custodia de la evidencia digital, contener el incidente, documentar los hallazgos y notificar a las autoridades y titulares afectados conforme a la ley.',
'Contratar a un hacker anónimo para contraatacar los servidores del presunto atacante.',
'Ocultar el incidente indefinidamente aunque se hayan filtrado datos financieros de clientes.'
],
correctIndex: 1,
hint: 'Sin preservación adecuada de pruebas digitales, un delito informático difícilmente puede perseguirse en tribunales.',
explanation:
'Una respuesta conforme a derecho exige contener la brecha sin alterar las pruebas, mantener la cadena de custodia forense y cumplir con las notificaciones legales obligatorias.'
},

// =========================================================================
// UNIDAD IV: APLICACIONES DE LA ÉTICA Y LA LEGISLACIÓN EN LAS TIC (10 Preguntas)
// =========================================================================
{
id: 'u4-q1',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Ética y responsabilidad en la investigación en línea',
question:
'Al realizar investigaciones en línea mediante técnicas de extracción automatizada de datos (web scraping) o encuestas digitales, ¿qué principio ético y legal debe respetarse?',
options: [
'Eludir controles de autenticación y saturar los servidores objetivo si los datos son útiles para la tesis.',
'Respetar los términos de servicio de las plataformas, las leyes de protección de datos personales, el consentimiento informado y citar adecuadamente las fuentes.',
'Publicar los nombres reales y direcciones de los participantes de una encuesta sin su permiso.',
'Modificar los datos recolectados para que coincidan con la hipótesis inicial del investigador.'
],
correctIndex: 1,
hint: 'La investigación en línea exige integridad científica, respeto a la privacidad de los sujetos y cumplimiento de términos de uso.',
explanation:
'La ética en la investigación digital demanda obtener consentimiento informado cuando se tratan datos de personas, anonimizar la información sensible, respetar los límites técnicos y legales de las plataformas y garantizar la veracidad.'
},
{
id: 'u4-q2',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Ética en el uso de las redes sociales en la empresa',
question:
'¿Qué aspecto clave debe contemplar una política corporativa ética sobre el uso de redes sociales por parte de los colaboradores?',
options: [
'Exigir a todos los empleados que entreguen las contraseñas de sus redes sociales personales al departamento de Recursos Humanos.',
'Establecer lineamientos claros sobre la confidencialidad de información interna, el respeto a terceros, la distinción entre opiniones personales y postura oficial de la empresa, y la prevención del ciberacoso.',
'Prohibir que los empleados utilicen internet fuera de su horario laboral.',
'Obligar a los trabajadores a publicar comentarios negativos sobre las empresas competidoras.'
],
correctIndex: 1,
hint: 'Busca equilibrar la libertad de expresión del empleado con la protección de secretos empresariales y el respeto laboral.',
explanation:
'Las políticas de redes sociales en las empresas protegen tanto la reputación y confidencialidad corporativa como la privacidad de los empleados, fomentando una comunicación digital respetuosa y responsable.'
},
{
id: 'u4-q3',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Licenciamiento: Copyright vs Copyleft',
question:
'En el ámbito del licenciamiento de software, ¿cuál es la característica distintiva de una licencia "Copyleft" (como GNU GPL) frente al "Copyright" tradicional propietario?',
options: [
'El Copyleft prohíbe que el software sea ejecutado en computadoras comerciales.',
'El Copyleft garantiza la libertad de usar, estudiar, modificar y distribuir el software, exigiendo que cualquier obra derivada mantenga las mismas libertades y se distribuya bajo la misma licencia.',
'El Copyleft elimina el reconocimiento de autoría del programador original.',
'El Copyright tradicional obliga a publicar siempre el código fuente en internet.'
],
correctIndex: 1,
hint: 'El Copyleft utiliza la legislación de derechos de autor para asegurar que el código y sus mejoras permanezcan libres.',
explanation:
'El Copyleft permite la libre modificación y redistribución del software, pero impone la cláusula recíproca de que las versiones derivadas conserven exactamente las mismas libertades para futuros usuarios.'
},
{
id: 'u4-q4',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Propiedad industrial: Marcas y Patentes en TIC',
question:
'Si una startup tecnológica crea un logotipo distintivo y un nombre comercial para su nueva plataforma SaaS, ¿qué figura de propiedad industrial debe tramitar para proteger su identidad comercial frente a competidores?',
options: [
'El registro de marca.',
'Una licencia Creative Commons Zero.',
'Un certificado de defunción digital.',
'Un contrato de comodato inmobiliario.'
],
correctIndex: 0,
hint: 'Protege signos perceptibles por los sentidos que distinguen productos o servicios en el mercado.',
explanation:
'El registro de marca (en México ante el IMPI) otorga el derecho exclusivo de uso sobre nombres, logotipos y signos distintivos en el mercado, evitando confusión con competidores.'
},
{
id: 'u4-q5',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Comercio electrónico y protección al consumidor',
question:
'En el marco del comercio electrónico y la protección al consumidor en México (LFPC y NMX-COE-001-SCFI), ¿qué obligación tiene una tienda en línea antes de que el cliente finalice su compra?',
options: [
'Ocultar los gastos de envío e impuestos hasta después de realizar el cargo a la tarjeta.',
'Informar de manera clara, veraz y visible el precio total, características del bien o servicio, términos y condiciones, políticas de devolución, garantías y datos de contacto del proveedor.',
'Impedir que el consumidor conserve un comprobante de la transacción.',
'Activar cargos recurrentes automáticos mediante casillas premarcadas.'
],
correctIndex: 1,
hint: 'La transparencia en precios, identidad del vendedor y condiciones de compra es pilar de la protección al consumidor digital.',
explanation:
'Las normas de comercio electrónico obligan a brindar información completa y transparente sobre precios totales, identidad física del proveedor, seguridad en los pagos, garantías y mecanismos de devolución o reclamación.'
},
{
id: 'u4-q6',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Inteligencia Artificial: Sesgos algorítmicos',
question:
'¿Qué es un "sesgo algorítmico" en un sistema de Inteligencia Artificial y cuál es su principal causa técnica y ética?',
options: [
'Es un error de sintaxis que impide compilar el modelo de red neuronal.',
'Es la tendencia de un sistema de IA a producir resultados sistemáticamente injustos o discriminatorios, generalmente originada por datos de entrenamiento históricos no representativos o prejuicios humanos implícitos.',
'Es una técnica de compresión de imágenes sin pérdida de calidad.',
'Es el tiempo de latencia entre el servidor de inferencia y el cliente móvil.'
],
correctIndex: 1,
hint: 'Si los datos históricos con los que aprende la IA contienen desigualdades sociales, el modelo reproducirá esas injusticias.',
explanation:
'El sesgo algorítmico ocurre cuando los modelos de IA amplifican prejuicios presentes en los datos de entrenamiento o en el diseño de las variables, generando decisiones discriminatorias en crédito, empleo o justicia.'
},
{
id: 'u4-q7',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'IA: Privacidad y Explicabilidad',
question:
'Cuando una institución financiera utiliza un modelo de IA para rechazar una solicitud de crédito, ¿qué principio ético de la IA exige que el solicitante pueda comprender los motivos principales de dicha decisión automatizada?',
options: [
'La ofuscación binaria.',
'La transparencia y explicabilidad algorítmica (Explainable AI - XAI).',
'La fragmentación de paquetes IP.',
'La redundancia geográfica.'
],
correctIndex: 1,
hint: 'Se opone al concepto de "caja negra" impenetrable cuando las decisiones afectan derechos o oportunidades de las personas.',
explanation:
'La explicabilidad y transparencia exigen que las decisiones asistidas por IA que impactan significativamente a las personas sean comprensibles, auditables y susceptibles de revisión humana.'
},
{
id: 'u4-q8',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Manual de principios éticos empresariales (Estructura)',
question:
'Al elaborar un Manual de Principios Éticos y Código de Conducta para una empresa de tecnología, ¿por qué es indispensable incluir un apartado de "Procedimientos de denuncia" (canales éticos)?',
options: [
'Para identificar y despedir inmediatamente a cualquier empleado que reporte una falla de seguridad.',
'Para ofrecer un mecanismo seguro, confidencial y libre de represalias donde colaboradores y terceros puedan reportar infracciones éticas o legales.',
'Para reemplazar el sistema de soporte técnico de impresoras.',
'Para publicar en internet las quejas internas de los empleados.'
],
correctIndex: 1,
hint: 'Un código ético sin canales seguros para reportar incumplimientos carece de eficacia práctica.',
explanation:
'Los procedimientos de denuncia garantizan canales confidenciales y protección contra represalias (whistleblower protection), permitiendo detectar y corregir conductas indebidas oportunamente.'
},
{
id: 'u4-q9',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Manual ético: Medidas disciplinarias y actualización',
question:
'Además de los principios éticos, código de conducta y canales de denuncia, ¿qué elementos garantizan que un Manual de Ética en TI se mantenga vigente y aplicable en el tiempo?',
options: [
'Guardarlo bajo llave sin mostrarlo a los empleados de nuevo ingreso.',
'La definición de medidas disciplinarias proporcionales, programas continuos de comunicación y capacitación, y procesos periódicos de revisión y actualización.',
'Redactarlo en un idioma extranjero que el personal no comprenda.',
'Eliminar cualquier referencia a las leyes nacionales vigentes.'
],
correctIndex: 1,
hint: 'La cultura ética requiere formación constante, consecuencias claras ante faltas y adaptación a nuevas tecnologías.',
explanation:
'Según la estructura normativa del temario, un manual ético efectivo requiere capacitación continua, medidas disciplinarias justas y revisión periódica frente a nuevos desafíos tecnológicos.'
},
{
id: 'u4-q10',
unit: 4,
unitTitle: 'Unidad IV: Aplicaciones de la ética y la legislación en las TIC',
topic: 'Adopción responsable de tecnologías disruptivas',
question:
'¿Cuál es el propósito central de integrar la ética y la legislación desde la fase de diseño ("Ethics & Privacy by Design") al adoptar tecnologías disruptivas como IoT, Big Data e IA?',
options: [
'Ralentizar la innovación tecnológica para que los competidores tomen ventaja.',
'Prevenir riesgos legales, proteger los derechos fundamentales de los usuarios y fortalecer la confianza y sostenibilidad corporativa desde el origen del proyecto.',
'Evitar contratar especialistas en ciberseguridad y derecho informático.',
'Garantizar que los sistemas funcionen únicamente sin conexión a la nube.'
],
correctIndex: 1,
hint: 'Es mucho más efectivo y ético incorporar salvaguardas desde el diseño que intentar corregir daños después.',
explanation:
'Incorporar la ética y el cumplimiento legal desde el diseño asegura una adopción tecnológica responsable, alineada con la responsabilidad social corporativa y el respeto a los derechos humanos.'
}
];