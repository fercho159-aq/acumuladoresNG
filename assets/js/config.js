/* =========================================================================
   CONFIGURACIÓN DEL NEGOCIO — Acumuladores Nueva Generación (ANG)
   Todo lo que el cliente quiera cambiar vive aquí. No hace falta tocar main.js.
   Lo marcado con  ⚠ CONFIRMAR  es contenido de ejemplo: validarlo con el cliente
   antes de publicar.
   ========================================================================= */
window.ANG = {
  nombre: 'Acumuladores Nueva Generación',
  telefono: '55 7480 6811',
  whatsapp: '525574806811',            // formato internacional, sin + ni espacios
  instagram: 'https://www.instagram.com/acumuladores.nuevageneracion',
  facebook: 'https://www.facebook.com/profile.php?id=61554424127008',
  tiktok: 'https://www.tiktok.com/@acumuladoresang',
  direccion: 'Km 33.5 Carretera Federal México–Pachuca, San Pedro Atzompa, Ojo de Agua, 55770 Tecámac, Méx.',
  mapsQuery: 'Acumuladores Nueva Generación, Km 33.5 Carr. Federal México-Pachuca, Ojo de Agua, Estado de México',

  // ⚠ CONFIRMAR horario real. 0 = domingo … 6 = sábado. [abre, cierra] en horas (24h). null = cerrado.
  horario: {
    0: [9, 14],
    1: [9, 19],
    2: [9, 19],
    3: [9, 19],
    4: [9, 19],
    5: [9, 19],
    6: [9, 19],
  },

  mensajeBase: 'Hola, vengo de su página web. ',

  // ⚠ CONFIRMAR cifras con el cliente (no publicar números inventados)
  stats: [
    { valor: 4, sufijo: '', label: 'marcas de confianza: LTH, Gonher, Full Power y Xtreme' },
    { valor: 1000, prefijo: '+', sufijo: '', label: 'baterías instaladas' },   // ⚠ CONFIRMAR cifra real
    { valor: 3, sufijo: '', label: 'revisiones: batería, alternador y sistema de carga' },
    { valor: 60, sufijo: ' s', label: 'para cotizar por WhatsApp' },
  ],

  // Mientras sea true, se muestra un aviso discreto en la sección de cifras/reseñas/historias.
  // Cámbialo a false SOLO cuando las reseñas sean reales (Google / Facebook).
  resenasDeEjemplo: true,

  // ⚠ EJEMPLO — reemplazar con reseñas reales de clientes (con su permiso).
  resenas: [
    { nombre: 'Ricardo M.', lugar: 'Ojo de Agua', vehiculo: 'Nissan Versa', texto: 'Llegué sin cita porque el carro ya no prendía. Me revisaron batería y alternador, me explicaron todo y en un rato ya iba manejando.' },
    { nombre: 'Lupita H.', lugar: 'Tecámac', vehiculo: 'Italika FT150', texto: 'Mi moto batallaba para arrancar todas las mañanas. Le pusieron una LTH y quedó como nueva. Muy buena atención.' },
    { nombre: 'Jorge A.', lugar: 'Ecatepec', vehiculo: 'Chevrolet Aveo', texto: 'Pensé que era el marcha y me iban a cobrar caro. Era la batería. Honestos y rápidos.' },
    { nombre: 'Fernanda R.', lugar: 'San Pedro Atzompa', vehiculo: 'VW Jetta', texto: 'Les escribí por WhatsApp, me cotizaron en minutos y ya tenían mi batería lista cuando llegué.' },
    { nombre: 'Don Ramiro', lugar: 'Ojo de Agua', vehiculo: 'Taxi Tsuru', texto: 'Para mí un día sin trabajar es dinero perdido. Aquí me resolvieron rapidísimo con una Gonher.' },
    { nombre: 'Iván P.', lugar: 'Tecámac', vehiculo: 'Ford Lobo', texto: 'Antes de salir a carretera les pedí un chequeo. Me detectaron la batería baja a tiempo. Cero sustos.' },
    { nombre: 'Karla S.', lugar: 'Ecatepec', vehiculo: 'Honda CR-V', texto: 'Me recomendaron una AGM por el start-stop de mi camioneta. Se nota que saben.' },
    { nombre: 'Alan G.', lugar: 'Coacalco', vehiculo: 'Yamaha R15', texto: 'Batería de moto al momento y a buen precio. Ya les mandé a dos compas.' },
  ],

  // ⚠ EJEMPLO — historias de clientes (idealmente con foto/video real del cliente).
  historias: [
    {
      titulo: 'El taxi que no podía parar',
      cliente: 'Don Ramiro · Taxi',
      antes: 'Su taxi amanecía sin batería dos veces por semana. Perdía viajes y pagaba "pasacorriente".',
      hicimos: 'Diagnóstico de batería y revisión del alternador. El alternador estaba bien: la batería ya no retenía carga.',
      despues: 'Batería Gonher nueva instalada al momento. Volvió a trabajar ese mismo día.',
    },
    {
      titulo: 'Moto lista para la chamba',
      cliente: 'Lupita · Repartidora',
      antes: 'Su moto batallaba para encender y las luces se veían débiles en la noche.',
      hicimos: 'Revisión del sistema de carga y prueba de batería en sitio.',
      despues: 'Batería LTH de moto. Arranque al primer intento y luces al 100%.',
    },
    {
      titulo: 'Carretera sin sustos',
      cliente: 'Familia Pérez · Viaje',
      antes: 'Iban a salir de viaje y la camioneta "a veces" tardaba en arrancar.',
      hicimos: 'Chequeo preventivo de batería y sistema eléctrico antes de salir.',
      despues: 'Batería AGM nueva. Viajaron tranquilos, sin quedarse tirados a medio camino.',
    },
  ],
};
