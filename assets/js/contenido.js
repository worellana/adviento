/* ============================================================
   CONTENIDO DEL CALENDARIO
   ------------------------------------------------------------
   Edita este archivo y nada más. Todo lo de aquí se pinta en la
   página: el nombre, los textos y las 24 puertas.

   Cada día acepta:
     titulo : el título de la carta (obligatorio)
     texto  : el mensaje (obligatorio). Puedes usar \n si quieres
              separar párrafos.
     vale   : un "vale por..." (opcional). Sale como cupón.
     foto   : ruta a una imagen dentro de assets/img/ (opcional),
              por ejemplo "assets/img/dia-03.jpg".
     regalo : true para que la puerta parezca un regalo envuelto
              y se desenvuelva al abrirla (opcional). El 24 siempre
              va envuelto; el resto los eliges tú.
   ============================================================ */

window.ADVIENTO = {
  // Cómo la llamas. Aparece en el título y en la firma.
  nombre: "Mi Eliza",

  // Quién firma. Déjalo vacío ("") y no se muestra.
  remitente: "Tu Williams",

  // Año del calendario. 0 = el año en el que se abra la página
  // (así no hay que tocarlo nunca).
  anio: 0,

  // Textos de la portada.
  entradilla:
    "24 días, 24 razones y un par de vales que te vas a tener que cobrar.",
  pie: "Hecho a mano, una puerta a la vez.",

  // Música de fondo opcional. Pon la ruta a un mp3 y aparecerá
  // un botón para encenderla (siempre empieza apagada).
  musica: "",
  // musica: "assets/audio/cancion.mp3",

  // ------------------------------------------------------------
  // LAS 24 PUERTAS. Cámbialas por las tuyas: recuerdos reales,
  // apodos, planes, cosas que solo entienden ustedes dos.
  // ------------------------------------------------------------
  dias: [
    {
      titulo: "Ya es diciembre",
      texto:
        "Lo primero que hice al despertar fue pensar en ti.\n\nSi estás leyendo esto, ya empezó diciembre, y quiero pasarme los días que vienen contigo.",
    },
    {
      titulo: "Tu risa",
      texto:
        "Me aparece a mitad del día, sin avisar, y me deja con cara de tonto un rato.\n\nEs mi sonido favorito. Y no lo digo por quedar bien.",
    },
    {
      titulo: "Modo lento",
      texto:
        "Pienso en el café largo, en el pijama y en no hacer nada contigo.\n\nCuento las horas para que llegue.",
      vale: "Vale por un desayuno en la cama. Tú eliges el día, yo me encargo del resto.",
    },
    {
      titulo: "La primera vez que te vi",
      texto:
        "No sabía que estaba mirando a la persona con la que iba a querer quedarme.\n\nAhora lo sé. Y no lo cambiaría por nada.",
    },
    {
      titulo: "Noche de cine",
      texto: "Sin móviles, sin mirar la hora, sin elegir a medias.",
      vale: "Vale por una noche de película. Tú eliges el título, yo pongo las palomitas.",
    },
    {
      titulo: "Un día especial",
      regalo: true,
      texto: "Aquí comienza algo que será maravilloso.",
      vale: "Vale por una vida juntos. Tú y yo amándonos por siempre.",
    },
    {
      titulo: "Café sin prisa",
      texto:
        "Ese rato en casa, sin preocuparnos por nada, solo nosotros.\n\nEs mi parte favorita de la semana.",
    },
    {
      titulo: "Tu paciencia",
      texto:
        "Conmigo, con el mundo y con los días que no salen como esperábamos.\n\nTe admiro más de lo que te digo en voz alta.",
    },
    {
      titulo: "Hoy te toca a ti",
      texto: "Cierra los ojos y elige el momento. Yo pongo el resto.",
      vale: "Vale por 20 minutos de masaje. Sin quejarme, sin mirar la hora.",
    },
    {
      titulo: "El futuro",
      texto:
        "No sé cómo va a ser todo. Sé que quiero verlo desde tu lado, y con eso me basta.",
    },
    {
      titulo: "Cuando te duermes primero",
      texto:
        "Siempre me quedo mirándote un segundo de más.\n\nY luego me acerco, por si acaso.",
    },
    {
      titulo: "Sorpresa",
      texto:
        "Hoy lo vas a entender. Solo te digo que te pongas linda y que no preguntes.",
      vale: "Vale por una tarde de café y postre en un lugar nuevo para los dos.",
    },
    {
      titulo: "Cumpleaños de Rafita",
      regalo: true,
      texto:
        "Hoy celebramos que hace 7 años llegó nuestro Rafita.\n\nGracias por dejarme ser parte de la vida de nuestro niño precioso.",
    },
    {
      titulo: "Tus manos",
      texto:
        "Las reconocería con los ojos cerrados.\n\nY mis manos siempre acaban en las tuyas, sin buscar.",
    },
    {
      titulo: "Algo dulce",
      texto:
        "Me he propuesto que me salga bien. Acepto críticas con la boca llena.",
      vale: "Vale por tu postre favorito, hecho por mí. Aunque quede torcido.",
    },
    {
      titulo: "Los días difíciles",
      texto:
        "No me quedo solo para los días buenos. Ahí también estoy, y lo sabes.\n\nY si se me olvida decirlo, aquí queda escrito.",
    },
    {
      titulo: "Tu ambición",
      texto:
        "Me encanta verte querer más y construir tu vida, y que me dejes estar dentro de ella.",
    },
    {
      titulo: "Un abrazo",
      texto:
        "De los que no se sueltan primero, de los que duran hasta que se nos pasa el día.",
      vale: "Vale por un abrazo de 30 segundos. Cronometrado, en serio.",
    },
    {
      titulo: "Los planes pequeños",
      texto:
        "Un súper, un paseo, un «¿ya llegaste?».\n\nAhí también vive el amor: en las cosas que no salen en las fotos.",
    },
    {
      titulo: "Picnic",
      regalo: true,
      texto:
        "Una cobija en el suelo, comida hecha en casa y un rato sin reloj.",
      vale: "Vale por un día de picnic: yo preparo la comida, tú eliges el parque o el mirador.",
    },
    {
      titulo: "Tus chistes malos",
      texto:
        "Te ríes de los míos y yo de los tuyos. Vamos empatados, y me parece perfecto.",
      vale: "Vale por una noche de juegos, con trampas permitidas solo para ti.",
    },
    {
      titulo: "Lo que viene",
      texto:
        "Vienen días, y después más días. Qué suerte la mía de pasarlos contigo.",
    },
    {
      titulo: "Una carta",
      texto:
        "En papel, con tinta, sin borrar ni corregir. Ya casi está: te la doy cuando la termine.",
      vale: "Vale por una carta escrita a mano.",
    },
    {
      titulo: "Feliz Nochebuena",
      regalo: true,
      texto:
        "Última puerta.\n\nEl mejor regalo de este año fuiste tú: por elegirme, por quedarte y por hacer que diciembre se sienta como en casa.\n\nTe amo. Feliz Navidad.",
      vale: "Vale por todo lo que viene. Sin fecha de caducidad.",
    },
  ],
};
