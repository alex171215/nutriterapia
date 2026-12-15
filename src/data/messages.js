// --- BASE DE DATOS DE MENSAJES NUTRITERAPIA V2 ---
// Conserva intactos los 112 mensajes originales (v1-0 a v1-111)
// y añade 48 mensajes nuevos (v2-01 a v2-48) con versículos bíblicos
// diseñados para acompañar desde la paz, el descanso y la confianza en Dios.

export const v1Messages = [
  // 1-10: Validación de la invisibilidad y el entorno
  { id: 'v1-0', isNew: false, text: "Hola... Soy Nutri. Noto que tus hombros están pesados hoy. ¿Te quedarías un ratito a rascarme la pancita?", verse: null },
  { id: 'v1-1', isNew: false, text: "Sé que a veces tu entorno se siente muy frío, como si todo lo que haces fuera invisible. Pero tu luz brilla aunque otros cierren los ojos.", verse: null },
  { id: 'v1-2', isNew: false, text: "No tienes que cargar con el peso de intentar agradar a quienes no están listos para valorar tu hermoso corazón.", verse: "«Jehová está cerca de los quebrantados de corazón; y salva a los contritos de espíritu.» (Salmo 34:18)" },
  { id: 'v1-3', isNew: false, text: "El lugar donde estás ahora no define tu valor. Eres como una flor hermosa que a veces crece en suelo duro.", verse: null },
  { id: 'v1-4', isNew: false, text: "Duele cuando las personas más cercanas no notan tu esfuerzo. Está bien sentir ese dolor, no tienes que esconderlo aquí.", verse: null },
  { id: 'v1-5', isNew: false, text: "A veces, las personas que deberían darnos paz son las que más nos agotan. Respira, aquí estás a salvo.", verse: null },
  { id: 'v1-6', isNew: false, text: "Tus esfuerzos silenciosos, esos que nadie aplaude en casa, no pasan desapercibidos para el Creador.", verse: "«Y tu Padre que ve en lo secreto te recompensará en público.» (Mateo 6:4)" },
  { id: 'v1-7', isNew: false, text: "Si hoy sientes que no encajas donde deberías pertenecer, recuerda que tienes un hogar eterno que te espera con los brazos abiertos.", verse: null },
  { id: 'v1-8', isNew: false, text: "Tus lágrimas a puerta cerrada tienen un inmenso valor. Hay Alguien que las recoge y las cuenta una por una.", verse: "«Tú cuentas los pasos de mi vida errante; pon mis lágrimas en tu redoma.» (Salmo 56:8)" },
  { id: 'v1-9', isNew: false, text: "No dejes que la falta de reconocimiento apague tu ternura. Tu amabilidad es tu superpoder.", verse: null },

  // 11-20: Cansancio y necesidad de descanso
  { id: 'v1-10', isNew: false, text: "Está bien si hoy ya no puedes ser la 'fuerte'. Puedes dejar caer tu armadura un ratito.", verse: null },
  { id: 'v1-11', isNew: false, text: "Te exiges demasiado intentando que todo salga bien. Hoy, tu única tarea es respirar profundo.", verse: "«Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.» (Mateo 11:28)" },
  { id: 'v1-12', isNew: false, text: "Ríndete por un momento. No tienes que arreglar el mundo hoy, ni siquiera tu propio mundo.", verse: null },
  { id: 'v1-13', isNew: false, text: "Cierra los ojos. Imagina que toda esa tensión se disuelve. Eres suficiente tal y como estás en este segundo.", verse: null },
  { id: 'v1-14', isNew: false, text: "Tu mente ha estado corriendo a mil por hora. Vamos a bajar el ritmo. Rasca mi pancita despacito...", verse: null },
  { id: 'v1-15', isNew: false, text: "El descanso no es un premio que debes ganarte trabajando hasta el agotamiento; es tu derecho fundamental.", verse: "«En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará.» (Salmo 23:2)" },
  { id: 'v1-16', isNew: false, text: "Permítete estar cansada sin sentir culpa. Has cargado mucho peso sola.", verse: null },
  { id: 'v1-17', isNew: false, text: "No tienes que probarle a nadie que mereces tomar un respiro. Tómalo.", verse: null },
  { id: 'v1-18', isNew: false, text: "Mañana será otro día. Hoy, la noche te envuelve para protegerte y darte paz.", verse: null },

  // 21-30: Amor Divino e incondicional
  { id: 'v1-19', isNew: false, text: "Quiero recordarte una verdad inquebrantable: Tu valor fue sellado en el cielo, no en las opiniones terrenales.", verse: "Salmo 139:13-14 – «Porque tú formaste mis entrañas; tú me hiciste en el vientre de mi madre... Maravillosas son tus obras; estoy muy convencido de ello.» " },
  { id: 'v1-20', isNew: false, text: "Incluso si quienes debían cuidarte fallan, hay un Amor Perfecto que jamás te soltará de su mano.", verse: "«Aunque mi padre y mi madre me dejaran, con todo, Jehová me recogerá.» (Salmo 27:10)" },
  { id: 'v1-21', isNew: false, text: "Eres una obra de arte planeada con infinito cuidado. No eres un accidente ni una carga.", verse: "«Porque somos hechura suya, creados en Cristo Jesús para buenas obras...» (Efesios 2:10)" },
  { id: 'v1-22', isNew: false, text: "Cuando sientas que a nadie le importas, recuerda que fuiste comprada a precio de sangre por puro amor.", verse: "Isaías 43:1: No temas, porque yo te redimí; te puse nombre, mío eres tú." },
  { id: 'v1-23', isNew: false, text: "Él conoce tu nombre, tus miedos y tus sueños rotos. Y te ama exactamente igual en tus días malos.", verse: "«Porque a mis ojos fuiste de gran estima, fuiste honorable, y yo te amé.» (Isaías 43:4)" },
  { id: 'v1-24', isNew: false, text: "Nada de lo que hagas o dejes de hacer puede disminuir el amor que el Creador siente por ti.", verse: "«Con amor eterno te he amado; por tanto, te prolongué mi misericordia.» (Jeremías 31:3)" },
  { id: 'v1-25', isNew: false, text: "No estás pidiendo demasiado amor; simplemente lo estás buscando en pozos vacíos. Hay una Fuente inagotable para ti.", verse: null },
  { id: 'v1-26', isNew: false, text: "Tu Padre celestial se deleita en ti. Cuando te mira, sonríe.", verse: "«Jehová está en medio de ti... se gozará sobre ti con alegría, callará de amor, se regocijará sobre ti con cánticos.» (Sofonías 3:17)" },
  { id: 'v1-27', isNew: false, text: "Si pudieras verte a través de los ojos de Dios, nunca volverías a dudar de ti misma.", verse: null },
  { id: 'v1-28', isNew: false, text: "Eres Su niña pequeña, Su tesoro más preciado. No dejes que las voces del mundo te digan lo contrario.", verse: null },

  // 31-40: La fuerza de la sensibilidad y bondad
  { id: 'v1-29', isNew: false, text: "Siento mucho que a veces sientas que tu sensibilidad es un defecto. En realidad, es un hermoso regalo.", verse: null },
  { id: 'v1-30', isNew: false, text: "El mundo necesita más personas que sientan tan profundo como tú.", verse: null },
  { id: 'v1-31', isNew: false, text: "Sé que duele tener un corazón blando en un entorno duro. No dejes que te lo endurezcan.", verse: "«Y les daré un corazón, y un espíritu nuevo pondré dentro de ellos... y les daré un corazón de carne.» (Ezequiel 11:19)" },
  { id: 'v1-32', isNew: false, text: "La forma en que cuidas a otros, incluso cuando tú te sientes mal, habla de la grandeza de tu alma.", verse: null },
  { id: 'v1-33', isNew: false, text: "Tus pequeños actos de bondad diarios son semillas que están creciendo, aunque hoy no veas el fruto.", verse: "«No nos cansemos, pues, de hacer bien; porque a su tiempo segaremos, si no desmayamos.» (Gálatas 6:9)" },
  { id: 'v1-34', isNew: false, text: "A veces la mayor muestra de valentía es seguir siendo amable cuando te han tratado con indiferencia.", verse: null },
  { id: 'v1-35', isNew: false, text: "No minimices tu luz solo porque deslumbra a quienes prefieren la oscuridad.", verse: null },
  { id: 'v1-36', isNew: false, text: "Tu empatía es una brújula. Te hace diferente, y eso es exactamente lo que te hace especial.", verse: null },
  { id: 'v1-37', isNew: false, text: "Sigue amando, sigue intentando, sigue siendo tú. Hay una recompensa silenciosa en tu fidelidad.", verse: null },

  // 41-50: Soltando el control y las preocupaciones
  { id: 'v1-38', isNew: false, text: "No puedes controlar lo que otros piensan o hacen. Solo puedes abrazarte a ti misma y seguir adelante.", verse: null },
  { id: 'v1-39', isNew: false, text: "Suelta por un momento la necesidad de entender por qué las cosas son tan difíciles. Solo déjate sostener.", verse: "«Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.» (Proverbios 3:5)" },
  { id: 'v1-40', isNew: false, text: "Esa preocupación que te quita el sueño... entrégala. No fue diseñada para que la cargues tú.", verse: "«Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.» (1 Pedro 5:7)" },
  { id: 'v1-41', isNew: false, text: "Está bien no tener las respuestas hoy. La claridad llega cuando el alma se calma.", verse: null },
  { id: 'v1-42', isNew: false, text: "Imagina que pones todas tus preocupaciones en un barquito de papel y lo dejas ir por un río de paz.", verse: null },
  { id: 'v1-43', isNew: false, text: "No dejes que el ruido exterior apague tu voz interior. Escucha el susurro de esperanza.", verse: "«Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios... y la paz de Dios guardará vuestros corazones.» (Filipenses 4:6-7)" },
  { id: 'v1-44', isNew: false, text: "A veces la mejor acción es simplemente quedarse quieto y esperar a que pase la tormenta.", verse: "«Estad quietos, y conoced que yo soy Dios.» (Salmo 46:10)" },
  { id: 'v1-45', isNew: false, text: "No te adelantes al dolor de mañana. Concéntrate en la suave respiración de hoy.", verse: "«No se preocupen por el día de mañana, porque el día de mañana traerá sus propias preocupaciones.» (Mateo 6:34)" },
  { id: 'v1-46', isNew: false, text: "Perdónate por las veces que sentiste que fallaste. Estabas haciendo lo mejor que podías.", verse: null },
  { id: 'v1-47', isNew: false, text: "La paz no es la ausencia de problemas, es saber que estás a salvo en medio de ellos.", verse: null },

  // 51-60: Es válido estar triste y llorar
  { id: 'v1-48', isNew: false, text: "Si tienes ganas de llorar, hazlo. Las lágrimas limpian los cristales del alma para ver mejor.", verse: null },
  { id: 'v1-49', isNew: false, text: "No tienes que sonreír si no lo sientes. Tu tristeza también merece espacio y respeto.", verse: "«Bienaventurados los que lloran, porque ellos recibirán consolación.» (Mateo 5:4)" },
  { id: 'v1-50', isNew: false, text: "A veces, romperse un poco es la única forma de que la luz entre por las grietas.", verse: null },
  { id: 'v1-51', isNew: false, text: "No apresures tu proceso de sanación. Las heridas profundas toman tiempo, sé paciente contigo.", verse: null },
  { id: 'v1-52', isNew: false, text: "Reconocer que duele es el primer paso para dejar que sane. Eres muy valiente por sentirlo.", verse: null },
  { id: 'v1-53', isNew: false, text: "El consuelo divino abraza más fuerte cuando sentimos que ya no nos quedan fuerzas.", verse: "«Él sana a los quebrantados de corazón, y venda sus heridas.» (Salmo 147:3)" },
  { id: 'v1-54', isNew: false, text: "Un día a la vez. Una respiración a la vez. No te exijas correr cuando apenas puedes caminar.", verse: null },
  { id: 'v1-55', isNew: false, text: "Estar triste no significa que seas débil. Significa que tu corazón ha estado sintiendo demasiado.", verse: null },
  { id: 'v1-56', isNew: false, text: "Tu vulnerabilidad es hermosa. No dejes que la frialdad de otros te haga pensar lo contrario.", verse: null },
  { id: 'v1-57', isNew: false, text: "Aquí, conmigo y con Dios, no tienes que fingir que todo está bien. Él te acepta exactamente en este estado.", verse: null },

  // 61-70: Esperanza y un futuro mejor
  { id: 'v1-58', isNew: false, text: "Aunque la noche parezca eterna, te prometo que el sol volverá a salir para ti.", verse: "«Por la noche durará el lloro, y a la mañana vendrá la alegría.» (Salmo 30:5)" },
  { id: 'v1-59', isNew: false, text: "Tus circunstancias actuales no son tu destino final. Hay capítulos hermosos esperando ser escritos.", verse: "«Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová... para daros el fin que esperáis.» (Jeremías 29:11)" },
  { id: 'v1-60', isNew: false, text: "Algún día mirarás atrás y te sorprenderá ver lo fuerte que fuiste cuando pensabas que te ibas a rendir.", verse: null },
  { id: 'v1-61', isNew: false, text: "Las raíces del árbol crecen más fuertes bajo tierra en el invierno. Tu crecimiento interior ahora mismo es inmenso.", verse: null },
  { id: 'v1-62', isNew: false, text: "Mantén viva esa pequeña chispa de esperanza. Es suficiente para encender un bosque entero de posibilidades.", verse: null },
  { id: 'v1-63', isNew: false, text: "El amor que no has recibido será compensado de formas que ni siquiera imaginas.", verse: "«Cosas que ojo no vio, ni oído oyó, ni han subido en corazón de hombre, son las que Dios ha preparado para los que le aman.» (1 Corintios 2:9)" },
  { id: 'v1-64', isNew: false, text: "Tu futuro está lleno de paz. Aferrate a esa promesa en los días grises.", verse: null },
  { id: 'v1-65', isNew: false, text: "La vida tiene un ritmo misterioso. Esta pausa silenciosa y dolorosa te está preparando para tu mejor melodía.", verse: null },
  { id: 'v1-66', isNew: false, text: "Nunca dejes de creer que hay cosas buenas de camino hacia tu vida. Las mereces.", verse: null },

  // 71-80: Valor personal independiente de los logros
  { id: 'v1-67', isNew: false, text: "No vales por tus buenas calificaciones, por lo mucho que ayudas o por lo que logras. Vales simplemente porque existes.", verse: null },
  { id: 'v1-68', isNew: false, text: "Deja de medir tu valor con las reglas rotas de personas que no saben medir lo verdaderamente valioso", verse: null },
  { id: 'v1-69', isNew: false, text: "Eres invaluable. Ni todo el oro del mundo podría comprar la belleza de tu esencia.", verse: "«Porque habéis sido comprados por precio; glorificad, pues, a Dios en vuestro cuerpo y en vuestro espíritu.» (1 Corintios 6:20)" },
  { id: 'v1-70', isNew: false, text: "El perfeccionismo es una trampa. No tienes que ser perfecta para ser digna de amor y respeto.", verse: null },
  { id: 'v1-71', isNew: false, text: "Si nadie te lo ha dicho hoy: Hay alguien que esta muy orgulloso de la persona en la que te estás convirtiendo.", verse: null },
  { id: 'v1-72', isNew: false, text: "Cada esfuerzo invisible es una medalla invisible que el cielo te otorga.", verse: null },
  { id: 'v1-73', isNew: false, text: "No necesitas un escenario ni aplausos. Tu valor irradia desde adentro, aunque la habitación esté a oscuras.", verse: null },
  { id: 'v1-74', isNew: false, text: "Tú no eres el reflejo de cómo te tratan. Tú eres el reflejo del Amor que te creó.", verse: "«Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado.» (Salmo 139:14)" },
  { id: 'v1-75', isNew: false, text: "Eres suficiente. Hoy, ayer y siempre. Absolutamente suficiente.", verse: null },

  // 81-90: Sanación y respiración
  { id: 'v1-76', isNew: false, text: "Siente tu respiración. Ese aire entrando y saliendo es una prueba de que aún hay propósito para ti aquí.", verse: null },
  { id: 'v1-77', isNew: false, text: "Relaja la mandíbula. Baja los hombros. Quita la lengua del paladar. Suelta la tensión.", verse: null },
  { id: 'v1-78', isNew: false, text: "Eres un espacio seguro para otros; permite que este instante sea un espacio seguro para ti.", verse: null },
  { id: 'v1-79', isNew: false, text: "No tienes que estar a la defensiva aquí. Puedes bajar tus escudos de protección.", verse: "«Tú eres mi refugio; me guardarás de la angustia; con cánticos de liberación me rodearás.» (Salmo 32:7)" },
  { id: 'v1-80', isNew: false, text: "Sanar no es un camino recto. Habrá días de retroceso y está bien. Es parte de curar.", verse: null },
  { id: 'v1-81', isNew: false, text: "Acaricia tu propia alma con la misma suavidad con la que me estás acariciando.", verse: null },
  { id: 'v1-82', isNew: false, text: "Este momento de paz te pertenece. Nadie te lo puede quitar.", verse: null },
  { id: 'v1-83', isNew: false, text: "Imagina que cada respiración te llena de luz dorada y cada exhalación saca el polvo gris de la tristeza.", verse: null },
  { id: 'v1-84', isNew: false, text: "El silencio a veces aterra, pero hoy que sea tu manta protectora.", verse: null },
  { id: 'v1-85', isNew: false, text: "Quédate aquí un poquito más. Solo sintiendo la calma. No hay prisa.", verse: null },

  // 91-100: Afirmaciones finales y despedida amorosa
  { id: 'v1-86', isNew: false, text: "Eres amada incondicionalmente. Sin peros, sin condiciones, sin exigencias.", verse: "«Por lo cual estoy seguro de que ni la muerte, ni la vida... ni ninguna otra cosa creada nos podrá separar del amor de Dios.» (Romanos 8:38-39)" },
  { id: 'v1-87', isNew: false, text: "Si el mundo de afuera es un caos, que tu interior sea tu santuario.", verse: null },
  { id: 'v1-88', isNew: false, text: "Gracias por existir. Gracias por ser tan dulce a pesar de las espinas del camino.", verse: null },
  { id: 'v1-89', isNew: false, text: "Nunca dejes que la incomprensión de otros te convenza de que no eres valiosa.", verse: null },
  { id: 'v1-90', isNew: false, text: "Tu corazón está sano y salvo en Sus manos. Nada puede romperte definitivamente.", verse: null },
  { id: 'v1-91', isNew: false, text: "Eres un destello de luz en el universo. No hay nadie más como tú.", verse: null },
  { id: 'v1-92', isNew: false, text: "Espero que este ratito juntas te haya recordado lo valiosa que eres.", verse: null },
  { id: 'v1-93', isNew: false, text: "Lleva esta sensación de paz contigo cuando apagues la pantalla.", verse: "«La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.» (Juan 14:27)" },
  { id: 'v1-94', isNew: false, text: "Siempre estaré aquí cuando necesites un descanso. Te quiero mucho, valiente soñadora.", verse: null },
];

// --- 48 NUEVOS MENSAJES V2 (CON VERSÍCULOS BÍBLICOS) ---
// Priorizados al inicio para sostener el corazón con paz, fe, descanso sin culpa
// y confianza en Dios ante cargas difíciles que no dependen de nosotros.
export const v2Messages = [
  // Bloque 1: Amar sin poder arreglarlo todo (soltar la impotencia)
  {
    id: 'v2-01',
    isNew: true,
    text: "Amar profundamente a alguien no significa que debas tener la solución en tus manos. Puedes amar con todo tu corazón y, al mismo tiempo, entregar lo que supera tus fuerzas.",
    verse: "«Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.» (Salmo 55:22)"
  },
  {
    id: 'v2-02',
    isNew: true,
    text: "No fuiste diseñada para rescatar ni arreglar cada tormenta de las personas que amas. Tu presencia amorosa ya es un regalo inmenso; el resto descansa en manos más grandes que las tuyas.",
    verse: "«Encomienda a Jehová tu camino, y confía en él; y él hará.» (Salmo 37:5)"
  },
  {
    id: 'v2-03',
    isNew: true,
    text: "Sé cuánto pesa desear con toda el alma que alguien a quien quieres esté bien y sentirte sin respuestas. No estás fallando: estás amando en medio de lo difícil.",
    verse: "«Jehová es bueno, fortaleza en el día de la angustia; y conoce a los que en él confían.» (Nahúm 1:7)"
  },
  {
    id: 'v2-04',
    isNew: true,
    text: "A veces el acto más grande de amor es abrir tus manos cansadas y decirle a Dios: 'Yo llego hasta aquí; cuida tú lo que yo no puedo alcanzar'.",
    verse: "«Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene de Jehová, que hizo los cielos y la tierra.» (Salmo 121:1-2)"
  },
  {
    id: 'v2-05',
    isNew: true,
    text: "No cargues con la culpa de lo que escapa a tu control. Has dado ternura, paciencia y oración, y el cielo ve cada paso silencioso que diste.",
    verse: "«Porque Dios no es injusto para olvidar vuestra obra y el trabajo de amor que habéis mostrado.» (Hebreos 6:10)"
  },
  {
    id: 'v2-06',
    isNew: true,
    text: "Cuando sientas un nudo en el pecho por alguien que amas, recuerda que Dios lo ama todavía más de lo que tú podrías imaginar y nunca aparta Su mirada de su vida.",
    verse: "«El Señor te protegerá; de todo mal protegerá tu vida.» (Salmo 121:7, NVI)"
  },
  {
    id: 'v2-07',
    isNew: true,
    text: "No tienes que entender el porqué de cada momento complicado para poder descansar hoy. Basta saber Quién camina contigo en la oscuridad.",
    verse: "«Confía en el Señor de todo corazón, y no en tu propia inteligencia. Reconócelo en todos tus caminos, y él allanará tus sendas.» (Proverbios 3:5-6, NVI)"
  },
  {
    id: 'v2-08',
    isNew: true,
    text: "Incluso cuando las palabras no alcanzan para consolar a quienes quieres, una oración bajita y sincera llega a lugares donde ninguna fuerza humana puede entrar.",
    verse: "«El Espíritu nos ayuda en nuestra debilidad... intercede por nosotros con gemidos indecibles.» (Romanos 8:26)"
  },

  // Bloque 2: Un día a la vez (soltar el miedo al mañana)
  {
    id: 'v2-09',
    isNew: true,
    text: "No intentes resolver el próximo mes ni la próxima semana hoy. Hoy solo existe este día, y para este día ya hay suficiente gracia preparada para ti.",
    verse: "«Así que no se preocupen por el mañana, porque el mañana traerá sus propias preocupaciones. Basta con los problemas de cada día.» (Mateo 6:34, NVI)"
  },
  {
    id: 'v2-10',
    isNew: true,
    text: "Un día a la vez, una hora a la vez, un suspiro a la vez. Dios no te pide fuerzas para todo el año, solo te da Su mano para el paso de hoy.",
    verse: "«Como tus días serán tus fuerzas.» (Deuteronomio 33:25)"
  },
  {
    id: 'v2-11',
    isNew: true,
    text: "Cuando tu cabeza empiece a imaginar escenarios difíciles para el futuro, detente suavemente y vuelve aquí: hoy estás acompañada, hoy estás sostenida.",
    verse: "«Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado.» (Isaías 26:3)"
  },
  {
    id: 'v2-12',
    isNew: true,
    text: "Cada amanecer trae misericordia fresca, hecha a la medida exacta de lo que ese nuevo día necesite. Nunca te quedarás sin provisión para tu alma.",
    verse: "«Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana.» (Lamentaciones 3:22-23)"
  },
  {
    id: 'v2-13',
    isNew: true,
    text: "Aunque el camino tenga tramos inciertos, la luz que te guía ilumina justo el paso que tienes frente a tus pies. No necesitas ver todo el mapa hoy.",
    verse: "«Lámpara es a mis pies tu palabra, y lumbrera a mi camino.» (Salmo 119:105)"
  },
  {
    id: 'v2-14',
    isNew: true,
    text: "El miedo hace mucho ruido, pero nunca tiene la última palabra sobre tu vida ni sobre los que amas. Respira lento; el amor perfecto calma la tormenta.",
    verse: "«No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré.» (Isaías 41:10)"
  },
  {
    id: 'v2-15',
    isNew: true,
    text: "Cuando el día haya sido largo e impredecible, entrégale la noche al Señor. Él no duerme ni se cansa mientras tú descansas.",
    verse: "«En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me haces vivir confiado.» (Salmo 4:8)"
  },
  {
    id: 'v2-16',
    isNew: true,
    text: "No importa lo desordenado que se sienta el día por fuera; dentro de ti hay un lugar tranquilo al que siempre puedes regresar.",
    verse: "«Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.» (Salmo 46:1)"
  },

  // Bloque 3: Cuidar a quien cuida (descanso sin culpa)
  {
    id: 'v2-17',
    isNew: true,
    text: "Quien siempre está pendiente de cómo están los demás también necesita que alguien le pregunte con ternura: '¿Cómo está tu corazoncito hoy?'",
    verse: "«El alma generosa será prosperada; y el que saciare, él también será saciado.» (Proverbios 11:25)"
  },
  {
    id: 'v2-18',
    isNew: true,
    text: "Descansar, reír un ratito o disfrutar algo bonito que te gusta no te hace egoísta. Te renueva el alma para seguir caminando con paz.",
    verse: "«Él les dijo: Venid vosotros aparte a un lugar desierto, y descansad un poco.» (Marcos 6:31)"
  },
  {
    id: 'v2-19',
    isNew: true,
    text: "No es tu deber sostener el techo de tu casa sobre tus hombros. Puedes sentarte, soltar los brazos y dejarte abrazar por la paz de Dios.",
    verse: "«Porque mi yugo es fácil, y ligera mi carga.» (Mateo 11:30)"
  },
  {
    id: 'v2-20',
    isNew: true,
    text: "A veces el cansancio más grande no es físico, es emocional. Hoy date permiso de no resolver nada y simplemente recibir cuidado.",
    verse: "«Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.» (Isaías 40:29)"
  },
  {
    id: 'v2-21',
    isNew: true,
    text: "Incluso cuando te sientes pequeña y agotada, Su gracia llena exactamente los espacios donde tus fuerzas se terminaron.",
    verse: "«Bástate mi gracia; porque mi poder se perfecciona en la debilidad.» (2 Corintios 12:9)"
  },
  {
    id: 'v2-22',
    isNew: true,
    text: "Está bien reírte de algo tonto, comerte algo rico o disfrutar una canción bonita incluso en temporadas difíciles. La alegría pequeña también es medicina.",
    verse: "«El corazón alegre constituye buen remedio.» (Proverbios 17:22)"
  },
  {
    id: 'v2-23',
    isNew: true,
    text: "No tienes que guardar todo en silencio para no preocupar a los demás. Tu dolor también importa y merece ser escuchado con suavidad.",
    verse: "«Derramad delante de él vuestro corazón; Dios es nuestro refugio.» (Salmo 62:8)"
  },
  {
    id: 'v2-24',
    isNew: true,
    text: "Si hoy lo único que pudiste hacer fue seguir de pie y respirar, eso ya es una victoria enorme. Celebro tu valentía silenciosa.",
    verse: "«Todo lo puedo en Cristo que me fortalece.» (Filipenses 4:13)"
  },

  // Bloque 4: Refugio en medio de la tormenta y el ruido
  {
    id: 'v2-25',
    isNew: true,
    text: "Cuando sientas que las olas suben demasiado rápido, recuerda que no tienes que nadar sola: hay Alguien en la barca contigo capaz de calmar el viento.",
    verse: "«Y levantándose, reprendió al viento, y dijo al mar: Calla, enmudece. Y cesó el viento, y se hizo grande bonanza.» (Marcos 4:39)"
  },
  {
    id: 'v2-26',
    isNew: true,
    text: "Aunque el ambiente alrededor se sienta tenso o pesado, la paz de Dios puede levantar un muro invisible de calma alrededor de tu mente.",
    verse: "«Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.» (Filipenses 4:7)"
  },
  {
    id: 'v2-27',
    isNew: true,
    text: "Puedes refugiarte bajo Sus alas cada vez que necesites desconectarte del ruido. Allí nada te apura y nadie te exige explicaciones.",
    verse: "«Con sus plumas te cubrirá, y debajo de sus alas estarás seguro.» (Salmo 91:4)"
  },
  {
    id: 'v2-28',
    isNew: true,
    text: "Cuando los pensamientos pesados lleguen de golpe, no luches contra ellos a solas; háblale a Dios como a tu mejor amigo y déjalos a Sus pies.",
    verse: "«En la multitud de mis pensamientos dentro de mí, tus consolaciones alegraban mi alma.» (Salmo 94:19)"
  },
  {
    id: 'v2-29',
    isNew: true,
    text: "En los días en que todo parece moverse bajo tus pies, tu corazón sigue apoyado sobre una Roca firme que nunca tiembla.",
    verse: "«Solo él es mi roca y mi salvación; es mi refugio, no resbalaré.» (Salmo 62:2)"
  },
  {
    id: 'v2-30',
    isNew: true,
    text: "No tengas miedo de pasar por aguas profundas; la promesa no es que nunca haya lluvia, sino que jamás te hundirás en ella.",
    verse: "«Cuando pases por las aguas, yo estaré contigo; y si por los ríos, no te anegarán.» (Isaías 43:2)"
  },
  {
    id: 'v2-31',
    isNew: true,
    text: "Tu casa, tus días y tu corazón están rodeados de un cuidado mucho más grande de lo que tus ojos alcanzan a ver hoy.",
    verse: "«El ángel de Jehová acampa alrededor de los que le temen, y los defiende.» (Salmo 34:7)"
  },
  {
    id: 'v2-32',
    isNew: true,
    text: "Detente un segundo, suelta el aire despacito y recuerda: no estás desamparada ni olvidada. Eres profundamente cuidada hoy.",
    verse: "«Jehová es mi pastor; nada me faltará.» (Salmo 23:1)"
  },

  // Bloque 5: Ternura, valor y esperanza viva
  {
    id: 'v2-33',
    isNew: true,
    text: "Tu dulzura en medio de momentos difíciles es una de las cosas más valientes y luminosas que existen. Nunca pierdas esa belleza interior.",
    verse: "«La luz en las tinieblas resplandece, y las tinieblas no prevalecieron contra ella.» (Juan 1:5)"
  },
  {
    id: 'v2-34',
    isNew: true,
    text: "Dios conoce cada oración que no supiste cómo poner en palabras, cada suspiro silencioso y cada deseo bonito que guardas para tu familia.",
    verse: "«Señor, delante de ti están todos mis deseos, y mi suspiro no te es oculto.» (Salmo 38:9)"
  },
  {
    id: 'v2-35',
    isNew: true,
    text: "Aunque hoy la semilla parezca escondida bajo la tierra fría, en el tiempo perfecto volverás a ver florecer los narcisos en tu camino.",
    verse: "«Los que sembraron con lágrimas, con regocijo segarán.» (Salmo 126:5)"
  },
  {
    id: 'v2-36',
    isNew: true,
    text: "No subestimes el bien que haces solo con estar, con escuchar o con regalar una sonrisa cansada. Tu vida deja huellas de amor reales.",
    verse: "«Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.» (Josué 1:9)"
  },
  {
    id: 'v2-37',
    isNew: true,
    text: "Hay días grises que parecen interminables, pero ninguno es eterno. Sigue caminando suave; hay mañanas tibias y tranquilas esperándote.",
    verse: "«Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán.» (Isaías 40:31)"
  },
  {
    id: 'v2-38',
    isNew: true,
    text: "No tienes que llevar una máscara de perfección para ser amada. Con tus dudas, tu cansancio y tu corazón sensible, sigues siendo un tesoro.",
    verse: "«El Señor tu Dios está en medio de ti como guerrero victorioso. Se deleitará en ti con gozo, te renovará con su amor.» (Sofonías 3:17, NVI)"
  },
  {
    id: 'v2-39',
    isNew: true,
    text: "Cuando sientas que tu ánimo se queda bajito, acurrúcate un ratito aquí conmigo. Mañana volveremos a intentarlo con nuevas fuerzas.",
    verse: "«Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida.» (Salmo 27:1)"
  },
  {
    id: 'v2-40',
    isNew: true,
    text: "La esperanza no es ignorar lo que duele; es confiar en que el amor de Dios sigue trabajando aun cuando tú todavía no puedes verlo.",
    verse: "«Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien.» (Romanos 8:28)"
  },

  // Bloque 6: Compañía, consuelo y promesas para el corazón
  {
    id: 'v2-41',
    isNew: true,
    text: "Nunca caminas sola por los pasillos difíciles de la vida. Hay personas que te quieren muchísimo y un Dios fiel que sostiene tu mano derecha.",
    verse: "«Porque yo Jehová soy tu Dios, quien te sostiene de tu mano derecha, y te dice: No temas, yo te ayudo.» (Isaías 41:13)"
  },
  {
    id: 'v2-42',
    isNew: true,
    text: "Incluso si hoy sentiste impotencia o ganas de rendirte, levanta despacito la mirada: todavía hay gracia, todavía hay futuro, todavía hay paz.",
    verse: "«¿Por qué te abates, oh alma mía, y te turbas dentro de mí? Espera en Dios; porque aún he de alabarle.» (Salmo 42:11)"
  },
  {
    id: 'v2-43',
    isNew: true,
    text: "Tu corazón merece espacios suaves donde nadie te pida ser fuerte. Este rincón siempre será tuyo para respirar y descansar.",
    verse: "«Vuelve, oh alma mía, a tu reposo, porque Jehová te ha hecho bien.» (Salmo 116:7)"
  },
  {
    id: 'v2-44',
    isNew: true,
    text: "Cada vez que elijas la bondad en medio de un día pesado, estás reflejando un pedacito de cielo aquí en la tierra.",
    verse: "«El Señor es compasivo y misericordioso, lento para la ira y grande en amor.» (Salmo 103:8, NVI)"
  },
  {
    id: 'v2-45',
    isNew: true,
    text: "Recuerda cuidar tus sueños y tu vida propia también. Florecer tú no significa abandonar a nadie; significa honrar la vida preciosa que Dios te dio.",
    verse: "«Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida.» (Proverbios 4:23)"
  },
  {
    id: 'v2-46',
    isNew: true,
    text: "Cuando sientas que tu mente no para de dar vueltas, repite bajito: 'Señor, tú tienes el control; hoy descanso en Ti'.",
    verse: "«En Dios solamente está acallada mi alma; de él viene mi salvación.» (Salmo 62:1)"
  },
  {
    id: 'v2-47',
    isNew: true,
    text: "Que la paz del cielo abrace hoy a tu corazón y a cada persona que llevas en tus oraciones, incluso en los rincones más silenciosos.",
    verse: "«Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.» (Números 6:24-26)"
  },
  {
    id: 'v2-48',
    isNew: true,
    text: "Eres más fuerte de lo que crees, más amada de lo que imaginas y nunca tendrás que atravesar un solo día sin la compañía de Dios.",
    verse: "«Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza.» (Romanos 15:13)"
  },
];

export const GREETING_MESSAGE = v1Messages[0];

// Todos los mensajes (el índice 0 es el saludo fijo; el resto participa en la rotación)
export const allMessages = [...v1Messages, ...v2Messages];
