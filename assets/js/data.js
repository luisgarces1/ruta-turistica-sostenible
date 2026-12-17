const categories = [
  {
    "id": "todas",
    "label": "Ver todos",
    "icon": "📍",
    "color": "bg-slate-800"
  },
  {
    "id": "playas",
    "label": "Playas y deportes náuticos",
    "icon": "🏖️",
    "color": "bg-cyan-500"
  },
  {
    "id": "naturaleza",
    "label": "Turismo de naturaleza",
    "icon": "🌿",
    "color": "bg-emerald-600",
    "subcategories": [
      {
        "id": "ecoturismo",
        "label": "Parques y reservas",
        "icon": "🏞️",
        "color": "bg-green-600"
      },
      {
        "id": "aves",
        "label": "Avistamiento de aves",
        "icon": "🦜",
        "color": "bg-teal-600"
      }
    ]
  },
  {
    "id": "cultura",
    "label": "Cultura, artes y patrimonio",
    "icon": "🏛️",
    "color": "bg-purple-500"
  },
  {
    "id": "gastronomía",
    "label": "Placeres gastronómicos",
    "icon": "🥘",
    "color": "bg-orange-500"
  },
  {
    "id": "eventos",
    "label": "Festividades y eventos",
    "icon": "🎉",
    "color": "bg-fuchsia-500"
  },
  {
    "id": "comunitario",
    "label": "Turismo comunitario",
    "icon": "🤝",
    "color": "bg-amber-600"
  },
  {
    "id": "paradores",
    "label": "Paradores turísticos",
    "icon": "🏪",
    "color": "bg-rose-500"
  },
  {
    "id": "otros",
    "label": "Aeropuertos y terminales",
    "icon": "✈️",
    "color": "bg-indigo-400"
  },
  {
    "id": "infraestructura",
    "label": "Infraestructura del corredor vial",
    "icon": "🛣️",
    "color": "bg-blue-600"
  }
];

const mockData = [
  {
    "id": 1,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Volcán del Totumo",
    "description": "Un cono volcánico de 15 metros que emerge entre la ciénaga y el mar. Su lodo medicinal nace de procesos geológicos únicos en el Caribe: gases que burbujean desde las profundidades y minerales que relajan el cuerpo mientras flotas en su densa superficie tibia. Un fenómeno natural vivo.",
    "lat": 10.744444,
    "lng": -75.241389,
    "image": "assets/images/puntos/fotografia-para-la-pagina-vt.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "6:00 a.m. - 6:00 p.m.",
    "price": "Adultos: $20.000 COP.",
    "tags": [
      "Relax en la playa",
      "Experiencias sensoriales",
      "Comida autóctona"
    ],
    "contact": {
      "phone": "+57 302 438 1226\n+57 301 629 5205",
      "web": "cartagenadeindias.travel/naturaleza-y-comunitario/volcan-del-totumo"
    }
  },
  {
    "id": 2,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playas de Loma Arena",
    "description": "Arena dorada que avanza sin interrupciones hasta donde el ojo alcanza. En Loma Arena el Caribe llega tranquilo y el paisaje permanece sin intervención: sin estructuras, sin bullicio. Solo el oleaje, el cielo abierto y la línea de palmeras que marca el límite entre la tierra y el mar. Bandera de seguridad según Santa Catalina y capitanía de Puerto de Cartagena.",
    "lat": 10.731697,
    "lng": -75.272444,
    "image": "assets/images/puntos/foto-principal-l.a.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "Abierto todo el tiempo.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Deportes náuticos",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 3,
    "category": "playas",
    "categories": [
      "playas",
      "aves"
    ],
    "title": "Playas de Punta Astilleros",
    "description": "Donde la costa del Atlántico se conserva en su estado más puro. Playas vírgenes rodeadas de vegetación nativa, con brisa constante y acceso a senderos ecológicos que siguen la orilla. Un entorno costero que no ha cedido a la infraestructura y por eso sigue siendo refugio de aves y paisaje auténtico. Bandera de seguridad diaria por salvavidas municipales (Piojó).",
    "lat": 10.7954,
    "lng": -75.2248,
    "image": "assets/images/puntos/foto-principal-pa.webp",
    "location": "Piojó, Atlántico.",
    "hours": "9:00 a.m. - Final del día.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Vistas panorámicas",
      "Artesanías",
      "Avistamiento de aves"
    ]
  },
  {
    "id": 4,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Cerro la Vieja",
    "description": "La cima del Atlántico guarda bosque seco tropical, fauna sorprendente y una panorámica que abarca la línea costera y el relieve ondulado del departamento. Cada paso hacia la cumbre atraviesa microhábitats distintos. Subir es una inmersión en la biodiversidad del Caribe, no solo un esfuerzo físico.",
    "lat": 10.733333,
    "lng": -75.104722,
    "image": "assets/images/puntos/foto-principal-l.v.webp",
    "location": "Piojó, Atlántico.",
    "hours": "7:00 a.m. - 6:00 p.m.",
    "price": "Adultos: $8.000 COP.",
    "tags": [
      "Avistamiento de aves",
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 301 586 5489\n+57 310 490 6218",
      "email": "cerrolavieja.piojo@gmail.com",
      "web": "Instagram: @cerro.lavieja\nFacebook: facebook.com/profile.php?id=100090355510550"
    }
  },
  {
    "id": 5,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Caribe Aventura",
    "description": "Un parque que usa la naturaleza del Caribe como escenario principal. Toboganes, piscinas y atracciones acuáticas están integrados en un entorno donde el agua, la vegetación y el paisaje regional son los protagonistas. Una experiencia que conecta la diversión familiar con la identidad natural del territorio.",
    "lat": 10.765278,
    "lng": -75.200278,
    "image": "assets/images/puntos/foto-principal-c.a.webp",
    "location": "Piojó, Atlántico.",
    "hours": "9:00 a.m. - 4:30 p.m.",
    "price": "Variable.",
    "tags": [
      "Experiencias sensoriales",
      "Deportes náuticos"
    ],
    "contact": {
      "phone": "+57 305 431 9920\n+57 300 440 0617",
      "email": "servicioalcliente@caribeaventura.com",
      "web": "caribeaventura.com\nInstagram: @caribeaventuraoficial\nFacebook: facebook.com/caribeaventuraoficial"
    }
  },
  {
    "id": 6,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Muelle de Puerto Colombia",
    "description": "El muelle más largo de Colombia en su época hoy camina sobre el mar como testigo de una era que transformó al país. Sus pilotes de concreto sostienen una historia de vapores, mercancías y viajeros que llegaron al Caribe. Caminar sobre él es recorrer la memoria del comercio y la apertura de una nación.",
    "lat": 10.988333,
    "lng": -74.9602,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-m.p.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Abierto todo el tiempo.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Artesanías",
      "Comida autóctona"
    ]
  },
  {
    "id": 7,
    "category": "gastronomía",
    "categories": [
      "gastronomía"
    ],
    "title": "Centro gastronómico Muelle 1888",
    "description": "Una arquitectura que rinde tributo a las olas inmigrantes que llegaron por este puerto. Los sabores locales e internacionales conviven aquí con la historia del lugar, invitando a comer despacio, a mirar el mar y a entender cómo la mesa caribeña es también un archivo de memorias y encuentros.",
    "lat": 10.989444,
    "lng": -74.958611,
    "image": "assets/images/puntos/foto-principal-m.1888.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Variable.",
    "price": "Gratuito.",
    "tags": [
      "Comida autóctona",
      "Relax en la playa",
      "Vistas panorámicas"
    ],
    "contact": {
      "web": "Instagram: @muelle1888"
    }
  },
  {
    "id": 8,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Ventana de Sueños",
    "description": "Estructura de cristal que al caer la noche transforma la costa de Puerto Colombia en un faro de colores. Es un monumento a los inmigrantes que llegaron sin certezas y construyeron identidad. Su reflejo sobre el mar convierte cada visita en un encuentro entre la historia humana y el presente festivo del Atlántico.",
    "lat": 11.0019,
    "lng": -74.9525,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-v.s.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ],
    "contact": {
      "web": "Instagram: @laventanadesuenos"
    }
  },
  {
    "id": 9,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Antigua estación del Ferrocarril",
    "description": "Inaugurada en 1871, sus muros de ladrillo guardan el eco de los trenes que conectaron el interior del país con el mar. Hoy convertida en centro cultural, la estación invita a recorrer la era ferroviaria que cambió la economía colombiana y dejó en Puerto Colombia una huella arquitectónica todavía vigente.",
    "lat": 10.98885,
    "lng": -74.959444,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-ef.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Artesanías",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 301 347 1778",
      "email": "fundacionpuertocolombia@gmail.com"
    }
  },
  {
    "id": 10,
    "category": "playas",
    "categories": [
      "playas",
      "gastronomía"
    ],
    "title": "Playas de Puerto Colombia",
    "description": "El mar llega aquí con fuerza moderada y temperatura cálida todo el año. La proximidad del muelle histórico crea un paisaje donde el agua y la arquitectura se entrelazan sin competir. Playas abiertas, brisa del Caribe y una costa que combina el descanso natural con la escala humana del balneario clásico. Bandera de seguridad diaria por salvavidas municipales (Puerto Colombia).",
    "lat": 10.987799,
    "lng": -74.961316,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-p.p.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "7:00 a.m. - 4:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Vistas panorámicas",
      "Placeres gastronómicos"
    ]
  },
  {
    "id": 11,
    "category": "playas",
    "categories": [
      "playas",
      "gastronomía"
    ],
    "title": "Playa de Santa Verónica",
    "description": "El viento constante de Juan de Acosta convierte a Santa Verónica en un punto privilegiado del litoral atlántico. Sus corrientes suaves y el agua clara la hacen ideal para iniciarse en deportes de viento. Frente al océano, los restaurantes de pescado frito completan un entorno donde el mar dicta el ritmo. Bandera de seguridad diaria por salvavidas municipales (Juan de Acosta).",
    "lat": 10.88038,
    "lng": -75.08297,
    "image": "assets/images/puntos/fotografia-para-la-pagina-p.s.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "7:00 a.m. - 9:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Comida autóctona",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 12,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Salinas del Rey",
    "description": "Las condiciones de viento y oleaje de Juan de Acosta generan aquí uno de los escenarios de kitesurf más exigentes del mundo. Pero antes de la adrenalina está el paisaje: agua que cambia de tono según la hora y la sal que brilla bajo el sol caribeño. Un accidente geográfico convertido en destino de alto rendimiento. Bandera de seguridad diaria por autoridades municipales (Juan de Acosta).",
    "lat": 10.871944,
    "lng": -75.095556,
    "image": "assets/images/puntos/fotografia-para-la-pagina-d.n.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "9:00 a.m. - 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Deportes náuticos",
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 304 212 2713 (instructor)",
      "web": "Instagram: @nauticasalinasdelrey"
    }
  },
  {
    "id": 13,
    "eventMonth": 0,
    "startDay": 30,
    "endDay": 31,
    "category": "eventos",
    "categories": [
      "eventos",
      "gastronomía"
    ],
    "title": "Festival del Millo",
    "description": "La flauta de millo sale a las calles de Juan de Acosta cada año para recordar el origen agrícola de este municipio. El baile, la música y los platos derivados del grano tejen una celebración donde la herencia campesina del Caribe no es pasado sino identidad activa que se renueva con cada edición.",
    "lat": 10.829092,
    "lng": -75.035858,
    "image": "assets/images/puntos/fotografia-para-la-pagina-f.m.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "Anual (30–31 de enero).",
    "price": "Gratuito.",
    "tags": [
      "Comida autóctona",
      "Artesanías",
      "Experiencias sensoriales"
    ]
  },
  {
    "id": 14,
    "category": "gastronomía",
    "categories": [
      "gastronomía",
      "paradores"
    ],
    "title": "Parador El Sombrero Vueltiao",
    "description": "Una parada en la vía que es mucho más que descanso. El sombrero vueltiao gigante marca un punto donde artesanos y productores locales exhiben y venden su trabajo. Aquí la carretera se convierte en mercado vivo: comida típica, artesanías auténticas y el orgullo de quienes hacen de su oficio una identidad.",
    "lat": 10.8805,
    "lng": -75.0711,
    "image": "assets/images/puntos/foto-principal-s.v.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "Variable.",
    "price": "Gratuito.",
    "tags": [
      "Artesanías",
      "Comida autóctona",
      "Vistas panorámicas"
    ],
    "contact": {
      "phone": "+57 315 705 2155",
      "email": "sombrerovueltiaobq@gmail.com",
      "web": "Instagram: @ptsombrerovueltiao\nFacebook: facebook.com/p/parador-turístico-sombrero-vueltiao-100063467681843"
    }
  },
  {
    "id": 15,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Puerto Velero",
    "description": "La ensenada natural de Puerto Velero protege sus aguas del oleaje abierto, creando una calma que pocas playas del Caribe colombiano ofrecen. El entorno de manglares y la profundidad gradual la hacen refugio ideal para la vela y los deportes náuticos suaves en un ecosistema costero todavía bien conservado. Cuenta con un complejo náutico (https://www.marinapuertovelero.co/). Bandera de seguridad diaria por salvavidas municipales (Tubará).",
    "lat": 10.947222,
    "lng": -75.036944,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-p.v.webp",
    "location": "Tubará, Atlántico.",
    "hours": "8:00 a.m. - 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Deportes náuticos",
      "Comida autóctona"
    ],
    "contact": {
      "phone": "+57 324 657 4633\n+57 304 633 8759",
      "web": "marinapuertovelero.co (marina)"
    }
  },
  {
    "id": 16,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo Arqueológico de Galapa",
    "description": "Las cerámicas y piezas que custodian estas salas no son solo objetos: son los vestigios de los Mokaná y las culturas que habitaron este territorio antes de la conquista. Recorrer el museo es reconocer en cada pieza la continuidad de un pueblo cuya historia no empezó en 1492 sino siglos antes.",
    "lat": 10.899722,
    "lng": -74.886111,
    "image": "assets/images/puntos/foto-principal-m.g.webp",
    "location": "Galapa, Atlántico.",
    "hours": "Variable.",
    "price": "Gratuito.",
    "tags": [
      "Artesanías",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 316 027 2493\n+57 316 232 0277",
      "email": "museo@galapa-atlantico.gov.co",
      "web": "Instagram: @museomuga\nFacebook: facebook.com/museoarqueologico.galapa"
    }
  },
  {
    "id": 17,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Mariposario Butterfly Caribe",
    "description": "Cientos de especies de mariposas viven y se reproducen en este jardín controlado en Galapa. Más que un atractivo visual, el mariposario educa sobre el papel crítico de los polinizadores en los ecosistemas tropicales. Una experiencia que pone al visitante en contacto directo con la fragilidad y la belleza de la vida natural.",
    "lat": 10.875833,
    "lng": -74.930833,
    "image": "assets/images/puntos/foto-principal-m.a.webp",
    "location": "Galapa, Atlántico.",
    "hours": "9:30 a.m. - 2:30 p.m.",
    "price": "Adultos: $25.000.",
    "tags": [
      "Avistamiento de aves",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 300 232 8120\n+57 300 800 4342",
      "email": "realkidsfoundationco@gmail.com",
      "web": "Instagram: @mariposariodelatlantico\nFacebook: facebook.com/butterflycaribe"
    }
  },
  {
    "id": 18,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Parque Biotemático Megua",
    "description": "32 hectáreas de senderos, granjas interactivas y zonas de conservación en las afueras de Galapa. Megua es un aula viva donde se aprende sobre suelos, plantas nativas y ciclos naturales mientras se camina entre animales de la región. El contacto directo con los procesos del campo es el centro de la experiencia.",
    "lat": 10.848611,
    "lng": -74.896667,
    "image": "assets/images/puntos/foto-principal-b.m.webp",
    "location": "Galapa, Atlántico.",
    "hours": "9:00 a.m. - 5:00 p.m.",
    "price": "Adultos: $22.000.",
    "tags": [
      "Avistamiento de aves",
      "Experiencias sensoriales",
      "Vistas panorámicas"
    ],
    "contact": {
      "phone": "+57 312 654 0325\n+57 318 518 7430",
      "email": "parquemegua@gmail.com",
      "web": "Instagram: @parquebiotematicomegua\nFacebook: facebook.com/parquebiotematicomeguaa"
    }
  },
  {
    "id": 19,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo Carlos Arturo Valdez",
    "description": "Una colección privada donada a la comunidad de Malambo que preserva objetos de la vida cotidiana de la etnia Mokaná y vestigios del desarrollo histórico de este municipio a orillas del río. Cada pieza habla de una época y de una gente que construyó identidad en el cruce entre el agua y la tierra.",
    "lat": 10.861667,
    "lng": -74.773611,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-m.a.webp",
    "location": "Malambo, Atlántico.",
    "hours": "8:00 a.m. - 12:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Artesanías",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 304 482 7026 (solo WhatsApp)",
      "email": "joseferserrano4@gmail.com",
      "web": "Instagram: @museodemalambo\nFacebook: facebook.com/museodemalambomuma"
    }
  },
  {
    "id": 20,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Ventana al Mundo",
    "description": "Placas de vidrio multicolor que se elevan en Barranquilla como símbolo de una ciudad que mira hacia afuera sin perder su raíz caribeña. El monumento más fotografiado del Atlántico es también una declaración de identidad: una ciudad que celebra su apertura al mundo desde la orilla del río que la define.",
    "lat": 11.0325,
    "lng": -74.831389,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-v.m.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ],
    "contact": {
      "web": "Instagram: @_ventanaalmundo"
    }
  },
  {
    "id": 21,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Ventana de Campeones",
    "description": "La Aleta de Tiburón no es solo homenaje al Junior de Barranquilla: es la materialización del vínculo entre una ciudad y su equipo. Cristal y acero que brillan con los colores de una pasión colectiva que trasciende el estadio y se instala en la rotonda de la Vía 40 como monumento a la identidad festiva barranquillera.",
    "lat": 10.998319,
    "lng": -74.772767,
    "image": "assets/images/puntos/aleta-de-tiburon.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ]
  },
  {
    "id": 22,
    "category": "cultura",
    "categories": [
      "cultura",
      "gastronomía"
    ],
    "title": "Gran Malecón del Río",
    "description": "Barranquilla le devolvió kilómetros de orilla al Magdalena y creó el espacio público más visitado del país. El Malecón no es solo un paseo: es la prueba de que una ciudad puede reconectarse con el río que la fundó. Cada sendero recuperado, cada zona verde, es territorio que dejó de darle la espalda al agua.",
    "lat": 11.020017,
    "lng": -74.793225,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-g.m.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "5:00 a.m. - 11:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Comida autóctona",
      "Relax en la playa"
    ],
    "contact": {
      "web": "granmalecon.com\nInstagram: @granmaleconbaq\nFacebook: facebook.com/granmaleconbaq"
    }
  },
  {
    "id": 23,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Ecoparque Ciénaga de Mallorquín",
    "description": "Pasarelas de madera sobre el agua que llevan al corazón del manglar sin dejar huella. La Ciénaga de Mallorquín es el pulmón verde de Barranquilla: un humedal costero en proceso de recuperación ecológica donde el avistamiento de aves y el silencio del ecosistema son la experiencia en sí misma.",
    "lat": 11.028,
    "lng": -74.778,
    "image": "assets/images/puntos/ecoparque-mallorquin.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "6:00 a.m. - 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Avistamiento de aves",
      "Experiencias sensoriales",
      "Vistas panorámicas"
    ],
    "contact": {
      "phone": "+57 304 249 9937",
      "web": "ecoturismocienagademallorquin.com\nInstagram: @cienagademallorquin"
    }
  },
  {
    "id": 24,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Salinas de Galerazamba",
    "description": "El color rosa del agua en Galerazamba no es un filtro: es el resultado de una micro alga que prospera en la alta concentración de sal. Un fenómeno geológico y biológico que convierte este paisaje en algo casi irreal. Las salinas son también historia minera viva y sustento económico de la comunidad de Santa Catalina.",
    "lat": 10.7948,
    "lng": -75.2538,
    "image": "assets/images/puntos/foto-principal-s.g.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "Variable.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 313 650 9753\n+57 311 432 4646",
      "web": "cartagenadeindias.travel/naturaleza-y-comunitario/galerazamba"
    }
  },
  {
    "id": 25,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playas del Country",
    "description": "Oleaje moderado, servicios de calidad y una ubicación cercana a las zonas residenciales de Puerto Colombia. Las playas del Country ofrecen condiciones naturales propicias para los deportes náuticos suaves en un litoral bien conservado donde el mar caribeño llega con temperatura cálida y color intenso. Bandera de seguridad diaria por salvavidas municipales (Puerto Colombia).",
    "lat": 11.037398,
    "lng": -74.92391,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-p.s.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "7:00 a.m. - 4:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 26,
    "category": "playas",
    "categories": [
      "playas",
      "gastronomía"
    ],
    "title": "Playa de Caño Dulce",
    "description": "Poca profundidad, olas suaves y un entorno costero que conserva su naturalidad. Caño Dulce, en Tubará, es la playa que el Caribe ofrece a las familias que buscan baño tranquilo, comida de mar fresca y un litoral sin aglomeración. El entorno natural conservado es su mayor atractivo y su rasgo más frágil. Bandera de seguridad diaria por salvavidas municipales (Tubará).",
    "lat": 10.939722,
    "lng": -75.027778,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-c.d.webp",
    "location": "Tubará, Atlántico.",
    "hours": "8:00 a.m. - 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Comida autóctona"
    ]
  },
  {
    "id": 27,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Parque Mirador Tubará",
    "description": "Desde lo más alto de Tubará, una vista de 360 grados revela la geografía completa del Atlántico: el Mar Caribe, las montañas del departamento y el relieve ondulado del territorio Mokaná. El viento que siempre sopla aquí es el mismo que ha moldeado este paisaje durante siglos. Un mirador que muestra el territorio tal como es.",
    "lat": 10.8716,
    "lng": -74.9748,
    "image": "assets/images/puntos/foto-principal-para-la-pagina-m.t.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Abierto todo el tiempo.",
    "price": "Gratuito.",
    "tags": [
      "Vistas panorámicas",
      "Experiencias sensoriales",
      "Avistamiento de aves"
    ]
  },
  {
    "id": 28,
    "category": "otros",
    "categories": [
      "otros"
    ],
    "title": "Aeropuerto Ernesto Cortissoz",
    "description": "El principal enlace aéreo del Atlántico que conecta a Barranquilla y su área metropolitana con el mundo. Con instalaciones modernizadas, ofrece una experiencia de llegada ágil y cómoda al corazón de la región. Su nombre honra a un pionero de la aviación comercial en América, reflejando el espíritu emprendedor y la conectividad que siempre han definido a esta zona del país.",
    "lat": 10.886536,
    "lng": -74.776478,
    "image": "assets/images/puntos/aeropuerto-barranquilla.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24h.",
    "price": "N/A.",
    "tags": [
      "Servicios (aeropuertos)"
    ],
    "contact": {
      "phone": "+57 (605) 316 0900",
      "web": "@aeropuertobaq"
    }
  },
  {
    "id": 29,
    "eventMonth": 10,
    "startDay": 9,
    "endDay": 16,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Fiestas novembrinas de Cartagena",
    "description": "Una semana en noviembre en que Cartagena conmemora su independencia con desfiles, comparsas y música folclórica que llena cada plaza y callejón. Las Fiestas novembrinas son la celebración de la identidad africana y caribeña de la ciudad amurallada, un patrimonio vivo que la historia no ha podido contener.",
    "lat": 10.421903,
    "lng": -75.550075,
    "image": "assets/images/puntos/fiestas-novembrinas-de-cartagena.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Noviembre (9–16 de noviembre).",
    "price": "Gratuito.",
    "tags": [
      "Experiencias sensoriales",
      "Artesanías",
      "Comida autóctona"
    ]
  },
  {
    "id": 30,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo del Carnaval",
    "description": "El Carnaval de Barranquilla vive aquí los 365 días del año. Vestidos reales de reinas, secretos de las danzas tradicionales y la historia de un patrimonio oral e inmaterial de la humanidad. Recorrer el museo es entender por qué el Carnaval no es solo cuatro días de fiesta sino el ADN festivo de toda una ciudad.",
    "lat": 10.992789,
    "lng": -74.787797,
    "image": "assets/images/puntos/museo-del-carnaval-de-barranquilla.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Variable.",
    "price": "Gratuito.",
    "tags": [
      "Artesanías",
      "Experiencias sensoriales"
    ],
    "contact": {
      "phone": "+57 605 385 3524 (Carnaval de Barranquilla S.A.S.)",
      "web": "museodelcarnavaldebarranquilla.org"
    }
  },
  {
    "id": 31,
    "category": "otros",
    "categories": [
      "otros"
    ],
    "title": "Aeropuerto Internacional Rafael Núñez",
    "description": "Ubicado en el corazón de Cartagena, el Aeropuerto Internacional Rafael Núñez es mucho más que una terminal aérea; es el punto donde comienza la magia para millones de viajeros cada año. Se destaca por su ubicación privilegiada, a solo minutos del Centro Histórico y la zona turística, facilitando una transición inmediata hacia la historia y el mar. Su diseño eficiente y su conectividad internacional lo consolidan como un motor fundamental del turismo sostenible en la región.",
    "lat": 10.446314,
    "lng": -75.516453,
    "image": "assets/images/puntos/aeropuerto-internacional-rafael-nunez.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Abierto todo el tiempo.",
    "price": "N/A.",
    "tags": [
      "Servicios (aeropuertos)"
    ],
    "contact": {
      "phone": "+57 605 693 1351 ext. 2747 (call center)",
      "web": "aeropuertocartagena.com.co\nInstagram: @aeropuertocartagena"
    }
  },
  {
    "id": 32,
    "category": "paradores",
    "categories": [
      "gastronomía",
      "paradores"
    ],
    "title": "La Casa Voltiá",
    "description": "Una construcción que desafía la lógica en Juan de Acosta: todo está de cabeza, la gravedad parece invertida y la fotografía creativa se convierte en juego colectivo. La Casa Voltiá es una iniciativa local que hace de la curiosidad un motor económico para la comunidad y convierte la carretera en destino.",
    "lat": 10.834994,
    "lng": -75.141247,
    "image": "assets/images/puntos/la-casa-voltia.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "9:00 a.m. - 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Experiencias sensoriales",
      "Gastronomía",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 33,
    "category": "playas",
    "categories": [
      "playas",
      "gastronomía",
      "aves"
    ],
    "title": "Manzanillo del Mar",
    "description": "Una comunidad de pescadores que conserva el ritmo de la vida costera sin ceder al turismo masivo. En Manzanillo del Mar, el visitante llega a un entorno donde la gente vive del mar y lo conoce profundo. La comida fresca, las caminatas por la costa y la escala íntima del lugar son consecuencia de esa vida, no un decorado. Sitio del Global Big Day en Bolívar. Bandera de seguridad diaria por salvavidas municipales (Distrito de Cartagena).",
    "lat": 10.515992,
    "lng": -75.499278,
    "image": "assets/images/puntos/manzanillo-del-mar.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Variable.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Deportes náuticos",
      "Vistas panorámicas",
      "Avistamiento de aves",
      "Comida autóctona"
    ]
  },
  {
    "id": 34,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Viaducto de La Virgen",
    "description": "Boquilla - Ciénaga de La Virgen. El Viaducto El Gran Manglar es una de las obras más emblemáticas de la concesión Ruta Costera 4G, diseñado como una estructura elevada que atraviesa zonas de manglar cercanas a la Ciénaga de la Virgen. Su construcción permite garantizar la conectividad del corredor vial sin afectar de manera directa este ecosistema sensible, al evitar rellenos y minimizar la intervención sobre el terreno natural. Esta infraestructura se destaca por su enfoque en la sostenibilidad ambiental, ya que protege la dinámica hídrica y la biodiversidad del manglar, permitiendo la circulación de agua y el paso de especies. Además, mejora la movilidad al ofrecer un tránsito continuo, seguro y eficiente, reduciendo tiempos de viaje y riesgos para los usuarios. En este sentido, el viaducto no solo cumple una función vial estratégica, sino que también representa una solución de ingeniería que equilibra el desarrollo de infraestructura con la conservación ambiental.",
    "lat": 10.460734,
    "lng": -75.504856,
    "image": "assets/images/puntos/viaducto de la virgen.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "UF2",
      "Ruta 90A01",
      "PR 1+905"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 35,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Ciénaga de la Virgen",
    "description": "Humedal estratégico al norte de Cartagena, hogar de manglares, aves migratorias y peces que alimentan a las comunidades de sus orillas. Los recorridos en barca guiados por pescadores locales permiten entrar al ecosistema con respeto, aprendiendo de quienes conocen cada canal y cada especie por nombre.",
    "lat": 10.460533,
    "lng": -75.494847,
    "image": "assets/images/puntos/cienaga-de-la-virgen.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Avistamiento de aves",
      "Experiencias sensoriales"
    ]
  },
  {
    "id": 36,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de la Boquilla",
    "description": "El manglar y el mar se abrazan en La Boquilla mientras los tambores marcan el compás de una comunidad afrodescendiente que vive de los dos. Los recorridos en canoa por los túneles de manglar son guiados por locales que conocen este ecosistema desde niños. Naturaleza y cultura que no se pueden entender por separado. Playa bandera Azul.",
    "lat": 10.4621,
    "lng": -75.504458,
    "image": "assets/images/puntos/playa-de-la-boquilla.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Relax en la playa",
      "Comida autóctona",
      "Deportes náuticos"
    ]
  },
  {
    "id": 37,
    "eventMonth": 5,
    "startDay": 1,
    "endDay": 3,
    "category": "eventos",
    "categories": [
      "eventos",
      "gastronomía"
    ],
    "title": "Festival Enyúcate",
    "description": "La yuca toma el centro de Malambo para celebrar la seguridad alimentaria y la cultura campesina del Atlántico. Cocineros tradicionales, productores locales y música de gaita comparten espacio en una feria donde probar un enyucado es conectarse con la tierra y con el conocimiento agrícola que sostiene a la región.",
    "lat": 10.85985,
    "lng": -74.83733,
    "image": "assets/images/puntos/enyucate.webp",
    "location": "Malambo, Atlántico.",
    "hours": "Variable (1–3 de junio).",
    "price": "Gratuito.",
    "tags": [
      "Comida autóctona",
      "Artesanías"
    ],
    "contact": {
      "phone": "+57 313 235 4770\n+57 314 528 8931\n+57 305 338 5644",
      "email": "fundacioncesarmirandaperez@gmail.com",
      "web": "Instagram: @enyu.cate"
    }
  },
  {
    "id": 38,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Ciénaga del Totumo",
    "description": "Humedal de agua dulce que coexiste con el Volcán del Totumo en Santa Catalina. Sus aguas tranquilas reflejan manglares y cielo abierto, y sus orillas son hábitat de aves y peces que los pescadores artesanales conocen bien. Los paseos en lancha muestran la escala real de un ecosistema hídrico todavía en equilibrio.",
    "lat": 10.738397,
    "lng": -75.260689,
    "image": "assets/images/puntos/cienaga-totumo.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "Abierto.",
    "price": "Gratuito.",
    "tags": [
      "Avistamiento de aves",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 39,
    "eventMonth": 1,
    "startDay": 16,
    "endDay": 16,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival de la Palma Amarga",
    "description": "En Piojó, la fibra de la palma amarga se convierte en artesanía, en techo y en identidad. El festival celebra el conocimiento ancestral de tejedores y artesanos que transforman este recurso natural en objetos que cuentan la historia del territorio. Música de viento y muestras artesanales que vinculan cultura y tierra.",
    "lat": 10.75,
    "lng": -75.108,
    "image": "assets/images/puntos/Festival de la Palma Amarga.webp",
    "location": "Piojó, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (16 de febrero).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Turismo cultural",
      "Desfiles y comparsas",
      "Música y danza",
      "Concursos tradicionales",
      "Gastronomía",
      "Comercio local"
    ]
  },
  {
    "id": 40,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Calvaduria Ecoturismo y Camping - Asociación agroecológica Nueva Generación de Piojó",
    "description": "Pozos naturales, senderos entre montañas suaves y una asociación agroecológica que gestiona el territorio con criterio. En Calvaduria el camping, el agroturismo y la naturaleza no son productos empaquetados: son la vida cotidiana de una comunidad de Piojó que aprendió a cuidar el entorno como condición de su propio futuro.",
    "lat": 10.751,
    "lng": -75.109,
    "image": "assets/images/puntos/Calvaduria Ecoturismo y Camping.webp",
    "location": "Piojó, Atlántico.",
    "hours": "Abierto todo el tiempo.",
    "price": "Pasa día: adultos: $15.000 COP. Niños: $7.000 COP.",
    "tags": [
      "Agroturismo",
      "Camping",
      "Pozos naturales",
      "Senderismo",
      "Rutas ecológicas",
      "Hospedaje"
    ],
    "contact": {
      "phone": "+57 314 754 0211\n+57 324 461 8733",
      "email": "angerapio2024@gmail.com",
      "web": "Instagram: @calvaduria_ecoturismo\nFacebook: facebook.com/profile.php?id=61579076711618"
    }
  },
  {
    "id": 41,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Santuario Mariano Nuestra Señora del Carmen",
    "description": "El único santuario mariano del Atlántico abre sus puertas los 365 días del año en Puerto Colombia. Su arquitectura tradicional conserva el estilo de una devoción que ha acompañado a la comunidad porteña por generaciones. Un espacio de fe que es también patrimonio cultural y punto de encuentro entre historia y espiritualidad caribeña.",
    "lat": 10.98795,
    "lng": -74.95885,
    "image": "assets/images/puntos/Santuario Mariano Nuestra Señora del Carmen.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Abierto todo el tiempo.",
    "price": "Gratuito.",
    "tags": [
      "Religiosos",
      "Comunitarios y culturales"
    ],
    "contact": {
      "web": "Instagram: @santuariomarianoptocolombia"
    }
  },
  {
    "id": 42,
    "eventMonth": 0,
    "startDay": 29,
    "endDay": 31,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Sirenato de la cumbia",
    "description": "Desde 1996, Puerto Colombia se convierte cada año en el escenario donde la cumbia se celebra a sí misma. Tambores, flautas y pasos ancestrales renuevan el pacto de cada generación con el ritmo que define al Caribe colombiano. No es un festival de entretenimiento: es la ceremonia viva de una memoria musical.",
    "lat": 10.989,
    "lng": -74.955,
    "image": "assets/images/puntos/Sirenato de la cumbia.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (29–31 de enero).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Concurso de reinas",
      "Música y danza de cumbia",
      "Desfiles culturales",
      "Comparsas"
    ]
  },
  {
    "id": 43,
    "eventMonth": 5,
    "startDay": 1,
    "endDay": 3,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival del Mar y del Turismo",
    "description": "Desde 2018, Puerto Colombia reúne a los municipios del Atlántico para celebrar la vocación costera del departamento. Desfiles, muestras culturales y la elección de la capitanía de los mares construyen cada año un himno colectivo al mar, al liderazgo y al orgullo de una región que vive de cara al Caribe.",
    "lat": 10.987,
    "lng": -74.958,
    "image": "assets/images/puntos/Festival del Mar y del Turismo.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (1–3 de junio).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Desfiles",
      "Presentaciones culturales",
      "Feria gastronómica",
      "Actividades recreativas"
    ],
    "contact": {
      "web": "Instagram: @festivaldelmaryelturismo\nFacebook: facebook.com/profile.php?id=100064929523815"
    }
  },
  {
    "id": 44,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Parroquia San José de Tubará",
    "description": "Construida en 1833 sobre un antiguo asentamiento Mokaná, esta parroquia fue declarada patrimonio arquitectónico del Atlántico en 1996. Sus muros coloniales guardan la memoria de una comunidad indígena que no desapareció sino que adaptó su fe y su identidad a la historia que llegó desde afuera.",
    "lat": 10.8708,
    "lng": -74.9738,
    "image": "assets/images/puntos/Parroquia San José de Tubará.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Horario de eucaristías: fines de semana y festivos en la mañana y en la tarde.",
    "price": "Gratuito.",
    "tags": [
      "Celebraciones religiosas",
      "Atención espiritual",
      "Actividades comunitarias y pastorales"
    ],
    "contact": {
      "web": "Facebook: facebook.com/parroquiasanjosetubara"
    }
  },
  {
    "id": 45,
    "eventMonth": 1,
    "startDay": 14,
    "endDay": 15,
    "category": "eventos",
    "categories": [
      "eventos",
      "gastronomía"
    ],
    "title": "Festival de la Yuca y el Totumo",
    "description": "Más de 20 años de existencia y un origen Mokaná en el mirador de Tubará. Este festival celebra cada domingo de carnaval los cultivos y las artesanías que los pueblos originarios del Atlántico han producido por siglos. La yuca y el totumo no son solo productos: son el vínculo vivo entre la tierra y la identidad del territorio.",
    "lat": 10.872,
    "lng": -74.973,
    "image": "assets/images/puntos/Festival de la Yuca y el Totumo.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Todo el día y parte de la noche (14–15 de febrero).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Placeres gastronómicos",
      "Tradición Mokaná"
    ]
  },
  {
    "id": 46,
    "eventMonth": 10,
    "startDay": 21,
    "endDay": 23,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival de la Máscara y el Bejuco",
    "description": "La plaza de Galapa se convierte en escenario de creadores que trabajan el bejuco, la madera y el papel maché con técnicas de generación en generación. El festival no es solo exhibición: es el espacio donde los oficios artesanales de Galapa se afirman como patrimonio vivo frente a la homogeneización cultural.",
    "lat": 10.899,
    "lng": -74.886,
    "image": "assets/images/puntos/Festival de la Máscara y el Bejuco.webp",
    "location": "Galapa, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (21–23 de noviembre).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Exhibición artesanal",
      "Venta de artesanías",
      "Talleres demostrativos",
      "Presentaciones culturales"
    ]
  },
  {
    "id": 47,
    "eventMonth": 1,
    "startDay": 14,
    "endDay": 22,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Carnaval de Galapa",
    "description": "Ocho a diez días en que Galapa celebra su identidad con tambores, comparsas y danzas que llevan décadas narrando la historia del municipio. Cada disfraz es una memoria, cada desfile una afirmación de raíces. El Carnaval de Galapa resiste en el tiempo porque la comunidad lo construye desde adentro, no para afuera.",
    "lat": 10.898,
    "lng": -74.885,
    "image": "assets/images/puntos/Carnaval de Galapa.webp",
    "location": "Galapa, Atlántico.",
    "hours": "El evento dura entre 8 y 10 días (14–22 de febrero).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Desfiles de comparsas",
      "Danzas tradicionales",
      "Artesanías",
      "Gastronomía típica"
    ]
  },
  {
    "id": 48,
    "eventMonth": 6,
    "startDay": 17,
    "endDay": 19,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival de Decimeros y Bailadores de Cumbia de la Región Caribe",
    "description": "Un espacio de transmisión oral donde decimeros y bailadores de Magdalena, Córdoba, Sucre y el Atlántico se encuentran en Malambo para preservar la poesía y el movimiento del Caribe. Más que competencia, el festival es un acto de salvaguardia patrimonial que pone en diálogo tradiciones que el tiempo podría silenciar.",
    "lat": 10.862,
    "lng": -74.774,
    "image": "assets/images/puntos/Festival de Decimeros y Bailadores de Cumbia.webp",
    "location": "Malambo, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (17–19 de julio).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Décima y cumbia",
      "Patrimonio oral"
    ]
  },
  {
    "id": 49,
    "eventMonth": 6,
    "startDay": 17,
    "endDay": 19,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival regional de Bandas Tradicionales",
    "description": "Porros, cumbias y fandangos interpretados por agrupaciones de viento y percusión que se reúnen en Malambo para demostrar que la música tradicional del Caribe no es pasado. El festival es encuentro y fortalecimiento: el talento local se mide y se celebra en un espacio que le da valor al patrimonio musical de la región.",
    "lat": 10.861,
    "lng": -74.773,
    "image": "assets/images/puntos/Festival regional de Bandas Tradicionales.webp",
    "location": "Malambo, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (17–19 de julio).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Bandas tradicionales",
      "Porros y cumbias"
    ]
  },
  {
    "id": 50,
    "eventMonth": 6,
    "startDay": 19,
    "endDay": 22,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Fiestas de Santa María Magdalena",
    "description": "Cuatro días de procesiones, muestras folclóricas y celebraciones deportivas que reúnen a Malambo en torno a su patrona. Las fiestas de Santa María Magdalena no son solo devoción: son el momento del año en que la comunidad se reconoce a sí misma, celebra su herencia y renueva los lazos que la definen como pueblo.",
    "lat": 10.86,
    "lng": -74.772,
    "image": "assets/images/puntos/Fiestas de Santa María Magdalena.webp",
    "location": "Malambo, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (19–22 de julio).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Actividades culturales",
      "Eventos religiosos",
      "Ferias gastronómicas",
      "Recreación familiar"
    ]
  },
  {
    "id": 51,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Parque de La Cultura - Asociación Cultural y Artesanal Raíces de Malambo",
    "description": "Un parque que rinde homenaje a la tradición alfarera que durante siglos ha sido el sustento y la identidad de Malambo. La Asociación Raíces gestiona este espacio como punto de encuentro entre el pasado indígena y el presente comunitario, donde el barro y las manos de los artesanos cuentan la historia que los libros no alcanzaron. Artesanías y recorridos hacen parte de la experiencia.",
    "lat": 10.863,
    "lng": -74.775,
    "image": "assets/images/puntos/Parque de La Cultura.webp",
    "location": "Malambo, Atlántico.",
    "hours": "Abierto todo el tiempo.",
    "price": "Gratuito.",
    "tags": [
      "Zonas verdes",
      "Áreas de esparcimiento",
      "Juegos para niños",
      "Artesanías"
    ],
    "contact": {
      "phone": "+57 605 330 3700",
      "email": "asocultuarteraicesdemalambo@gmail.com"
    }
  },
  {
    "id": 52,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Parque Lineal de Crespo",
    "description": "Diseñado para frenar la erosión costera que el Caribe avanzaba sin pausa, el Parque Lineal de Crespo es hoy un corredor verde que reconcilia a Cartagena con su mar. Cada árbol plantado, cada sendero recuperado, es una respuesta activa al cambio climático desde la escala urbana. El futuro sostenible construido metro a metro.",
    "lat": 10.439,
    "lng": -75.522,
    "image": "assets/images/puntos/Parque Lineal de Crespo.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Permanente.",
    "price": "Gratuito.",
    "tags": [
      "Ecoturismo y naturaleza"
    ]
  },
  {
    "id": 53,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa Marbella",
    "description": "Espolones que desafían las corrientes del Caribe protegen esta franja de arena en el borde urbano de Cartagena. Marbella es la playa de la ciudad que no cede a las corrientes erosivas y ofrece aguas accesibles lejos del bullicio de los balnearios tradicionales. Un litoral urbano que conserva su carácter natural. Bandera de seguridad diaria por salvavidas municipales (Distrito de Cartagena).",
    "lat": 10.434,
    "lng": -75.529,
    "image": "assets/images/puntos/Playa Marbella.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Horarios establecidos por autoridades municipales.",
    "price": "Gratuito.",
    "tags": [
      "Playas y balnearios"
    ]
  },
  {
    "id": 54,
    "eventMonth": 10,
    "startDay": 20,
    "endDay": 25,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Fiestas patronales Santa Catalina de Alejandría",
    "description": "Fe y folclor que se fusionan durante varios días en el municipio que lleva el nombre de la patrona. Procesiones, corridas de toros y la elección de la diosa llenan las calles de una celebración donde la identidad africana y caribeña de la Costa Caribe se expresa sin filtros, con devoción y alegría a la vez.",
    "lat": 10.605,
    "lng": -75.253,
    "image": "assets/images/puntos/Fiestas patronales Santa Catalina de Alejandría.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "El evento dura entre 4 y 7 días (20–25 de noviembre).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Turismo cultural",
      "Gastronomía",
      "Música y danzas tradicionales",
      "Eventos religiosos",
      "Comercio local"
    ]
  },
  {
    "id": 55,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo Etnoindustrial",
    "description": "En Galerazamba, la sal no es solo un mineral: es la historia económica y social de generaciones. El museo preserva herramientas, fotografías y testimonios que explican cómo la producción salinera marcó la vida entera de esta comunidad. Un recorrido que convierte el trabajo humano sobre el territorio en patrimonio cultural.",
    "lat": 10.7936,
    "lng": -75.2526,
    "image": "assets/images/puntos/Museo Etnoindustrial.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "10:00 a.m. - 4:00 p.m.",
    "price": "Adultos: $7.000 COP. Niños (desde 5 años): $5.000 COP.",
    "tags": [
      "Servicios culturales",
      "Recorridos guiados",
      "Exhibiciones permanentes",
      "Actividades pedagógicas",
      "Turismo histórico-patrimonial"
    ],
    "contact": {
      "phone": "+57 312 693 5522\n+57 310 732 1920"
    }
  },
  {
    "id": 56,
    "eventMonth": 5,
    "startDay": 10,
    "endDay": 16,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Fiestas patronales de San Antonio de Padua",
    "description": "Piojó se convierte en epicentro del folclor caribeño cuando las bandas papayeras, las corralejas y la vara de premio toman sus calles. Las fiestas de San Antonio no son espectáculo para visitantes: son una celebración comunitaria que honra la tradición y reafirma la identidad de un pueblo que vive su patrimonio con intensidad.",
    "lat": 10.749,
    "lng": -75.107,
    "image": "assets/images/puntos/Fiestas patronales de San Antonio de Padua.webp",
    "location": "Piojó, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (10–16 de junio).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Turismo cultural",
      "Eventos religiosos",
      "Deportes",
      "Música y danzas tradicionales",
      "Gastronomía",
      "Comercio local"
    ]
  },
  {
    "id": 57,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Tambo Marina Ecohostal",
    "description": "Frente al mar en Punta Astillero, este ecohostal propone quedarse quieto. El sonido de las olas, el acceso directo a la playa virgen y las actividades de senderismo y pesca son la agenda. Un modelo de alojamiento que cuida el entorno costero como condición de la experiencia misma: sin naturaleza sana, no hay Tambo Marina. Bandera de seguridad diaria por salvavidas municipales (Piojó).",
    "lat": 10.7945,
    "lng": -75.2236,
    "image": "assets/images/puntos/Tambo Marina Ecohostal.webp",
    "location": "Piojó, Atlántico.",
    "hours": "8:00 a.m. - 9:00 p.m.",
    "price": "Tarifas varían según la temporada, el número de huéspedes y el tipo de habitación.",
    "tags": [
      "Hospedaje ecológico",
      "Restaurante",
      "Acceso directo a la playa",
      "Senderismo",
      "Entretenimiento nocturno",
      "Turismo sostenible"
    ],
    "contact": {
      "phone": "+57 302 286 2669\n+57 312 663 8754",
      "web": "Instagram: @tambomarinaecohostal"
    }
  },
  {
    "id": 58,
    "eventMonth": 9,
    "startDay": 15,
    "endDay": 17,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival Internacional de las Tunas Corazonistas",
    "description": "Guitarras, capas y serenatas bohemias transforman Puerto Colombia en escenario internacional. Las Tunas Corazonistas hacen de la música estudiantil un puente entre culturas: cada agrupación llega con su región grabada en el repertorio y se va llevando el Caribe colombiano en la memoria. Un festival que construye identidad con cada acorde.",
    "lat": 10.986,
    "lng": -74.957,
    "image": "assets/images/puntos/Festival Internacional de las Tunas Corazonistas.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "El evento dura entre 1 y 3 días (15–17 de octubre).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Presentaciones musicales en vivo",
      "Actividades culturales",
      "Intercambio artístico internacional"
    ]
  },
  {
    "id": 59,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Piedra Pintada. Colectivo Caminantes por El Morro",
    "description": "En los petroglifos de Tubará hablan los ancestros Mokaná que habitaron estas montañas siglos antes de la conquista. El Colectivo Caminantes guía los senderos que llevan a la piedra con el conocimiento de quienes viven el territorio. Visitar Piedra Pintada es entrar a la memoria viva de un pueblo que grabó su historia en la roca.",
    "lat": 10.87,
    "lng": -74.97,
    "image": "assets/images/puntos/Piedra Pintada.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Abierto todo el tiempo.",
    "price": "Gratuito.",
    "tags": [
      "Caminatas ecológicas",
      "Observación de petroglifos",
      "Actividades culturales y espirituales",
      "Zonas naturales para descanso"
    ]
  },
  {
    "id": 60,
    "eventMonth": 1,
    "startDay": 14,
    "endDay": 22,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Carnaval de Tubará",
    "description": "Cada año las calles de Tubará se convierten en río de colores, danzas y cumbia que fluyen desde las raíces más profundas del Caribe colombiano. El Carnaval de Tubará es la celebración que renueva el vínculo entre la comunidad Mokaná y la música que la define, pasando la tradición de generación en generación con orgullo.",
    "lat": 10.873,
    "lng": -74.975,
    "image": "assets/images/puntos/Carnaval de Tubará.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Todo el día y parte de la noche (14–22 de febrero).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades"
    ]
  },
  {
    "id": 61,
    "eventMonth": 1,
    "startDay": 14,
    "endDay": 22,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Festival intermunicipal del folclore",
    "description": "Un encuentro que reúne expresiones folclóricas de varios municipios del Atlántico para celebrar la riqueza y diversidad cultural de la región. Danzas, músicas y manifestaciones tradicionales comparten escenario en un festival que entiende el folclore no como reliquia sino como práctica viva que necesita espacio para existir, del 14 al 22 de febrero.",
    "lat": 10.897,
    "lng": -74.884,
    "image": "assets/images/puntos/Festival intermunicipal del folclore.webp",
    "location": "Galapa, Atlántico.",
    "hours": "Según el evento (14–22 de febrero).",
    "price": "Gratuito.",
    "tags": [
      "Eventos y festividades",
      "Desfile de comparsas y danzas folclóricas",
      "Presentaciones musicales en vivo",
      "Cumbia y mapalé",
      "Gastronomía y artesanías"
    ]
  },
  {
    "id": 62,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Túnel de Crespo",
    "description": "Barrio Crespo - inicio del proyecto vial El Túnel de Crespo, es una moderna infraestructura vial de 1 kilómetro de longitud (con una longitud sumergida/túnel de unos 600 metros) que forma parte del Anillo Vial de Cartagena de Indias. Este túnel de cuatro carriles (dos por sentido) conecta la zona hotelera del norte con el centro histórico.",
    "lat": 10.445444,
    "lng": -75.52369,
    "image": "assets/images/puntos/Parque lineal  de Crespo.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 0+000"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 63,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Paso de fauna Tierra Baja",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 10.499121,
    "lng": -75.477055,
    "image": "assets/images/puntos/pasos de fauna CANGEJO AZUL EN SU MADRIGUERA.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 7+020"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 64,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Peaje Marahuaco",
    "description": "Las estaciones de peaje son infraestructuras destinadas al recaudo de tarifas por el uso de la vía, las cuales garantizan la sostenibilidad financiera del proyecto bajo el modelo de concesión 4G. Estas instalaciones están ubicadas en puntos estratégicos del corredor y cuentan con carriles operativos, cabinas de cobro y sistemas tecnológicos de control. Su principal beneficio radica en que aseguran los recursos necesarios para la construcción, operación y mantenimiento de la infraestructura, contribuyen a mantener altos niveles de servicio, facilitan la atención de emergencias y promueven una movilidad más eficiente y segura para los usuarios.",
    "lat": 10.574485,
    "lng": -75.450524,
    "image": "assets/images/puntos/Peaje Marahuaco.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "UF3",
      "Ruta 90A01",
      "PR 15+1100"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 65,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pesaje Marahuaco",
    "description": "Las estaciones de pesaje son infraestructuras técnicas diseñadas para controlar y verificar el peso de los vehículos de carga mediante básculas y zonas de inspección especializadas, asegurando el cumplimiento de la normatividad vigente. Estas estaciones generan beneficios clave como la protección de la vía al prevenir el deterioro prematuro por sobrecarga, la reducción de costos de mantenimiento a largo plazo, el fortalecimiento de la seguridad vial al disminuir riesgos asociados a cargas excesivas y la promoción de prácticas responsables en el transporte de mercancías.",
    "lat": 10.5752,
    "lng": -75.4501,
    "image": "assets/images/puntos/pesaje marahuaco.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 15+1100"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 66,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Peaje Puerto Colombia",
    "description": "Las estaciones de peaje son infraestructuras destinadas al recaudo de tarifas por el uso de la vía, las cuales garantizan la sostenibilidad financiera del proyecto bajo el modelo de concesión 4G. Estas instalaciones están ubicadas en puntos estratégicos del corredor y cuentan con carriles operativos, cabinas de cobro y sistemas tecnológicos de control. Su principal beneficio radica en que aseguran los recursos necesarios para la construcción, operación y mantenimiento de la infraestructura, contribuyen a mantener altos niveles de servicio, facilitan la atención de emergencias y promueven una movilidad más eficiente y segura para los usuarios.",
    "lat": 10.967489,
    "lng": -74.956649,
    "image": "assets/images/puntos/Peaje Puerto Colombia.webp",
    "location": "Tubará, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 93+600"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 67,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Blas el Teso",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 10.458019,
    "lng": -75.507907,
    "image": "assets/images/puntos/blas el teso.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 1+360"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 68,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Peaje Papiros",
    "description": "Las estaciones de peaje son infraestructuras destinadas al recaudo de tarifas por el uso de la vía, las cuales garantizan la sostenibilidad financiera del proyecto bajo el modelo de concesión 4G. Estas instalaciones están ubicadas en puntos estratégicos del corredor y cuentan con carriles operativos, cabinas de cobro y sistemas tecnológicos de control. Su principal beneficio radica en que aseguran los recursos necesarios para la construcción, operación y mantenimiento de la infraestructura, contribuyen a mantener altos niveles de servicio, facilitan la atención de emergencias y promueven una movilidad más eficiente y segura para los usuarios.",
    "lat": 11.0126704,
    "lng": -74.8895484,
    "image": "assets/images/puntos/Peaje Papiros.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "UF4",
      "Ruta 90A01",
      "PR 103+600"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 69,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Universidad Autónoma",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 11.004156,
    "lng": -74.921221,
    "image": "assets/images/puntos/Pte U Autónoma.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 100+070"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 70,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Alkarawi",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 11.011726,
    "lng": -74.896992,
    "image": "assets/images/puntos/Pte Alkarawi.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 102+900"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 71,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Universidad del Atlántico",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 11.014807,
    "lng": -74.871958,
    "image": "assets/images/puntos/Pte U Atlantico.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 105+760"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 72,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Colegio Alemán",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 11.01618,
    "lng": -74.861149,
    "image": "assets/images/puntos/Pte Colegio Alemán.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 106+900"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 73,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Universidad del Norte",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 11.016924,
    "lng": -74.851545,
    "image": "assets/images/puntos/Pte U del Norte.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 108+050"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 74,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pesaje Papiros",
    "description": "Las estaciones de pesaje son infraestructuras técnicas diseñadas para controlar y verificar el peso de los vehículos de carga mediante básculas y zonas de inspección especializadas, asegurando el cumplimiento de la normatividad vigente. Estas estaciones generan beneficios clave como la protección de la vía al prevenir el deterioro prematuro por sobrecarga, la reducción de costos de mantenimiento a largo plazo, el fortalecimiento de la seguridad vial al disminuir riesgos asociados a cargas excesivas y la promoción de prácticas responsables en el transporte de mercancías.",
    "lat": 11.0131,
    "lng": -74.8888,
    "image": "assets/images/puntos/Pesaje Papiros.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 103+600"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 75,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Iluminación con paneles solares",
    "description": "Sistema de iluminación solar en la Vía al Mar entre Puerto Colombia y Barranquilla a lo largo de 9 kilómetros, compuesto por 127 paneles solares y 254 luminarias LED alimentadas con energía fotovoltaica. Este sistema, que cuenta con certificación Retilap y un diseño innovador único en el país, garantiza niveles adecuados de iluminación para una vía tipo M2, mejorando significativamente la visibilidad y seguridad de los usuarios. Además, la iluminación se consolida como una acción de valor sostenible, ya que reduce la emisión de gases de efecto invernadero al utilizar energía limpia, contribuyendo a la transición energética y descarbonización, al tiempo que asegura una iluminación uniforme y eficiente en el corredor vial.",
    "lat": 10.991387,
    "lng": -74.944406,
    "image": "assets/images/puntos/Iluminación con paneles solares.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 90A01",
      "PR 97+000 - PR 106+000"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 76,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Peaje Galapa",
    "description": "Las estaciones de peaje son infraestructuras destinadas al recaudo de tarifas por el uso de la vía, las cuales garantizan la sostenibilidad financiera del proyecto bajo el modelo de concesión 4G. Estas instalaciones están ubicadas en puntos estratégicos del corredor y cuentan con carriles operativos, cabinas de cobro y sistemas tecnológicos de control. Su principal beneficio radica en que aseguran los recursos necesarios para la construcción, operación y mantenimiento de la infraestructura, contribuyen a mantener altos niveles de servicio, facilitan la atención de emergencias y promueven una movilidad más eficiente y segura para los usuarios.",
    "lat": 10.886275,
    "lng": -74.844509,
    "image": "assets/images/puntos/Peaje Galapa.webp",
    "location": "Galapa, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "UF5",
      "Ruta 25AT04",
      "PR 11+700"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 77,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pesaje Malambo (PR 3+900)",
    "description": "Las estaciones de pesaje son infraestructuras técnicas diseñadas para controlar y verificar el peso de los vehículos de carga mediante básculas y zonas de inspección especializadas, asegurando el cumplimiento de la normatividad vigente. Estas estaciones generan beneficios clave como la protección de la vía al prevenir el deterioro prematuro por sobrecarga, la reducción de costos de mantenimiento a largo plazo, el fortalecimiento de la seguridad vial al disminuir riesgos asociados a cargas excesivas y la promoción de prácticas responsables en el transporte de mercancías.",
    "lat": 10.834097,
    "lng": -74.8063,
    "image": "assets/images/puntos/Estación Pesaje 2.webp",
    "location": "Malambo, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 3+900"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 78,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pesaje Malambo (PR 3+300)",
    "description": "Las estaciones de pesaje son infraestructuras técnicas diseñadas para controlar y verificar el peso de los vehículos de carga mediante básculas y zonas de inspección especializadas, asegurando el cumplimiento de la normatividad vigente. Estas estaciones generan beneficios clave como la protección de la vía al prevenir el deterioro prematuro por sobrecarga, la reducción de costos de mantenimiento a largo plazo, el fortalecimiento de la seguridad vial al disminuir riesgos asociados a cargas excesivas y la promoción de prácticas responsables en el transporte de mercancías.",
    "lat": 10.83204,
    "lng": -74.801544,
    "image": "assets/images/puntos/Estación Pesaje 3.webp",
    "location": "Malambo, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 3+300"
    ]
  },
  {
    "id": 79,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal Galapa",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 10.912588,
    "lng": -74.871901,
    "image": "assets/images/puntos/galapa.webp",
    "location": "Galapa, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 16+000"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 80,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Centro de Control de Operaciones - CCO",
    "description": "El Centro de Control de Operaciones (CCO) es una instalación estratégica encargada de monitorear, coordinar y gestionar en tiempo real el funcionamiento integral del corredor vial. Desde este centro se supervisa el tráfico mediante sistemas tecnológicos como cámaras, sensores y comunicaciones, permitiendo detectar incidentes, coordinar la atención de emergencias y brindar información oportuna a los usuarios. Su principal función es garantizar una operación segura y eficiente de la vía, optimizando la movilidad y reduciendo tiempos de respuesta ante eventualidades. Entre sus beneficios se destacan el fortalecimiento de la seguridad vial, la atención rápida de accidentes o contingencias, la gestión eficiente del flujo vehicular y la mejora continua en la calidad del servicio ofrecido a los usuarios.",
    "lat": 10.888349,
    "lng": -74.848911,
    "image": "assets/images/puntos/Centro de Control de Operaciones.webp",
    "location": "Galapa, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 12+200"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 81,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Paso de fauna Galapa",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 10.839909,
    "lng": -74.815649,
    "image": "assets/images/puntos/pasos de fauna 2.webp",
    "location": "Galapa, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 6+000 / PR 16+000"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 82,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Peaje Juan Mina",
    "description": "Las estaciones de peaje son infraestructuras destinadas al recaudo de tarifas por el uso de la vía, las cuales garantizan la sostenibilidad financiera del proyecto bajo el modelo de concesión 4G. Estas instalaciones están ubicadas en puntos estratégicos del corredor y cuentan con carriles operativos, cabinas de cobro y sistemas tecnológicos de control. Su principal beneficio radica en que aseguran los recursos necesarios para la construcción, operación y mantenimiento de la infraestructura, contribuyen a mantener altos niveles de servicio, facilitan la atención de emergencias y promueven una movilidad más eficiente y segura para los usuarios.",
    "lat": 10.929208,
    "lng": -74.894498,
    "image": "assets/images/puntos/Peaje Juan Mina.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "UF6",
      "Ruta 25AT04",
      "PR 19+300"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 83,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pesaje Juan Mina",
    "description": "Las estaciones de pesaje son infraestructuras técnicas diseñadas para controlar y verificar el peso de los vehículos de carga mediante básculas y zonas de inspección especializadas, asegurando el cumplimiento de la normatividad vigente. Estas estaciones generan beneficios clave como la protección de la vía al prevenir el deterioro prematuro por sobrecarga, la reducción de costos de mantenimiento a largo plazo, el fortalecimiento de la seguridad vial al disminuir riesgos asociados a cargas excesivas y la promoción de prácticas responsables en el transporte de mercancías.",
    "lat": 10.984274,
    "lng": -74.890172,
    "image": "assets/images/puntos/Estación Pesaje 4.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 26+130"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 84,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pesaje Galapa",
    "description": "Las estaciones de pesaje son infraestructuras técnicas diseñadas para controlar y verificar el peso de los vehículos de carga mediante básculas y zonas de inspección especializadas, asegurando el cumplimiento de la normatividad vigente. Estas estaciones generan beneficios clave como la protección de la vía al prevenir el deterioro prematuro por sobrecarga, la reducción de costos de mantenimiento a largo plazo, el fortalecimiento de la seguridad vial al disminuir riesgos asociados a cargas excesivas y la promoción de prácticas responsables en el transporte de mercancías.",
    "lat": 10.980829,
    "lng": -74.890956,
    "image": "assets/images/puntos/Estación Pesaje.webp",
    "location": "Galapa, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 25+850"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 85,
    "category": "infraestructura",
    "categories": [
      "infraestructura",
      "paradores"
    ],
    "title": "Área de Servicio Malambo",
    "description": "Las áreas de servicio son espacios complementarios dentro del corredor vial diseñados para brindar atención integral a los usuarios, ofreciendo servicios como zonas de descanso, baterías sanitarias, estaciones de combustible, puntos de alimentación y, en algunos casos, asistencia mecánica básica. Estas áreas están ubicadas estratégicamente a lo largo de la vía para facilitar paradas seguras durante los recorridos, especialmente en trayectos largos. Su implementación contribuye significativamente a la seguridad vial, ya que ayudan a reducir la fatiga del conductor, promueven pausas activas y disminuyen el riesgo de accidentes. Además, mejoran la experiencia del usuario al proporcionar comodidad, bienestar y acceso a servicios, fortaleciendo la calidad del corredor vial y su enfoque en el servicio al ciudadano.",
    "lat": 10.969251,
    "lng": -74.898691,
    "image": "assets/images/puntos/Área de Servicio.webp",
    "location": "Malambo, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Parador turístico",
      "Ruta 25AT04",
      "PR 24+138"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 86,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Puente Peatonal San Vicente de Paul",
    "description": "Los puentes peatonales de Ruta Costera son estructuras elevadas diseñadas para permitir el cruce seguro de personas sobre vías de alto tráfico, separando el tránsito peatonal del vehicular. Ubicados estratégicamente en zonas de alta afluencia como universidades, colegios y áreas residenciales, reducen significativamente el riesgo de accidentes, organizan la movilidad y facilitan el acceso seguro a servicios e instituciones, convirtiéndose en elementos clave para la seguridad vial y la protección de la comunidad.",
    "lat": 11.030949,
    "lng": -74.858066,
    "image": "assets/images/puntos/San Vicente de Paul.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta AT05"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 87,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pasos de fauna (PR 35+400)",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 11.030688,
    "lng": -74.846314,
    "image": "assets/images/puntos/pasos de fauna PF1-02.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 35+400"
    ],
    "contact": {
      "phone": "Atención al usuario: +57 321 226 5650\nEmergencias 24 h: #567 · +57 311 480 3629 · 01 8000 977 330",
      "email": "contacto@rutacostera.co",
      "web": "www.rutacostera.co\nInstagram: @rutacostera_\nFacebook: facebook.com/RutaCosteraCaba"
    }
  },
  {
    "id": 88,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pasos de fauna (PR 35+600)",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 11.031165,
    "lng": -74.844496,
    "image": "assets/images/puntos/pasos de fauna PF3-01.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 35+600"
    ]
  },
  {
    "id": 89,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pasos de fauna (PR 36+040)",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 11.032186,
    "lng": -74.84066,
    "image": "assets/images/puntos/pasos de fauna IMG_20210423_140815911.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 36+040"
    ]
  },
  {
    "id": 90,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pasos de fauna (PR 26+000)",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 10.973733,
    "lng": -74.892834,
    "image": "assets/images/puntos/pasos de fauna UF6-01_(10).webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 26+000"
    ]
  },
  {
    "id": 91,
    "category": "infraestructura",
    "categories": [
      "infraestructura"
    ],
    "title": "Pasos de fauna (PR 31+000)",
    "description": "Los pasos de fauna son estructuras diseñadas para permitir el cruce seguro de animales a través de las vías, ubicadas en zonas de tránsito natural de especies. Su implementación favorece la conservación de la biodiversidad al mantener la conectividad de los ecosistemas, reducir los atropellamientos de fauna y disminuir riesgos para los usuarios de la vía, contribuyendo a un equilibrio entre el desarrollo vial y la protección ambiental.",
    "lat": 11.014546,
    "lng": -74.876357,
    "image": "assets/images/puntos/pasos de fauna TimePhoto_20201002_153840.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "24/7",
    "price": "Gratuito.",
    "tags": [
      "Infraestructura",
      "Corredor Vial",
      "Ruta 25AT04",
      "PR 31+000"
    ]
  },
  {
    "id": 92,
    "eventMonth": 1,
    "startDay": 14,
    "endDay": 17,
    "category": "eventos",
    "categories": [
      "eventos"
    ],
    "title": "Carnaval de Barranquilla",
    "description": "Cuatro días que concentran siglos de mezcla cultural africana, indígena y europea en las calles de Barranquilla. Patrimonio Oral e Inmaterial de la Humanidad declarado por la UNESCO, el Carnaval no se visita: se vive. Cada danza, cada disfraz y cada tambor es la expresión colectiva de una identidad que el río y el mar construyeron juntos.",
    "lat": 10.9967,
    "lng": -74.8181,
    "image": "assets/images/puntos/carnaval de barranquilla.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "4 días oficiales previos al Miércoles de Ceniza (14–17 de febrero).",
    "price": "Gratuito.",
    "tags": [
      "Festividad cultural",
      "Patrimonio Unesco",
      "Evento masivo",
      "Música y danza",
      "Desfiles y comparsas"
    ],
    "contact": {
      "phone": "+57 605 385 3524",
      "web": "carnavaldebarranquilla.org\nInstagram: @carnavalbaq\nFacebook: facebook.com/carnavalbaq"
    }
  },
  {
    "id": 93,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Catedral de Cartagena",
    "description": "La catedral más antigua de Colombia en tierra firme concentra en sus muros la historia religiosa y arquitectónica de Cartagena desde el siglo XVI. Cada reforma que resistió y cada daño que acumuló es parte del relato de una ciudad que construyó fe e identidad al mismo tiempo que construía sus murallas.",
    "lat": 10.4238769,
    "lng": -75.5505382,
    "image": "assets/images/puntos/catedral_de_cartagena.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "7:00 a.m. – 12:00 m. / 3:00 p.m. – 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio religioso",
      "Visita cultural"
    ]
  },
  {
    "id": 94,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Palacio de la Gobernación de Bolívar",
    "description": "Sede del poder departamental de Bolívar y testigo arquitectónico de la vida política de Cartagena. El Palacio de la Gobernación conserva en su fachada y sus patios interiores el estilo colonial que define el centro histórico, siendo parte inseparable del patrimonio urbano que convierte a Cartagena en ciudad de memoria.",
    "lat": 10.42352,
    "lng": -75.55095,
    "image": "assets/images/puntos/palacio_de_la_gobernación.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "8:00 a.m. – 12:00 m. / 2:00 p.m. – 5:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio arquitectónico",
      "Visita institucional"
    ]
  },
  {
    "id": 95,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Plaza Bolívar",
    "description": "El corazón del centro histórico de Cartagena donde la arquitectura colonial converge con la vida cotidiana de la ciudad. La Plaza Bolívar no es solo un espacio turístico: es el lugar donde la historia pública de Cartagena se escribe desde siempre, con la catedral, el palacio y la estatua del Libertador como testigos permanentes.",
    "lat": 10.42325,
    "lng": -75.5512222,
    "image": "assets/images/puntos/IID95 Imagen plaza de Bolivar.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "24 horas (espacio abierto).",
    "price": "Gratuito.",
    "tags": [
      "Espacio público",
      "Patrimonio histórico"
    ]
  },
  {
    "id": 96,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Las Bóvedas",
    "description": "Construidas en el siglo XVIII como almacenes militares y luego usadas como calabozos, Las Bóvedas guardan capas de historia colonial entre sus paredes de piedra. Hoy artesanos locales ocupan estos espacios convirtiéndolos en un mercado vivo donde el patrimonio arquitectónico y la economía comunitaria comparten el mismo techo.",
    "lat": 10.4286,
    "lng": -75.5515,
    "image": "assets/images/puntos/las_bóvedas.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "9:00 a.m. – 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio histórico",
      "Artesanías",
      "Comercio"
    ]
  },
  {
    "id": 97,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo del Oro",
    "description": "La colección zenú del Museo del Oro de Cartagena revela el dominio técnico y simbólico de los orfebres precolombinos que habitaron la Costa Caribe. Cada pieza de filigrana de oro es evidencia de una civilización que dominó el metal mucho antes de que los europeos llegaran a estas costas con sus propios criterios de valor.",
    "lat": 10.4231612,
    "lng": -75.5508695,
    "image": "assets/images/puntos/museo_del_oro.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "10:00 a.m. – 5:00 p.m. / Domingo 10:00 a.m. – 1:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Museo",
      "Cultura",
      "Arqueología"
    ],
    "contact": {
      "phone": "+57 605 654 5014\n+57 605 660 0778",
      "web": "banrepcultural.org/cartagena"
    }
  },
  {
    "id": 98,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Casa del Marqués de Premio Real",
    "description": "Una de las casas coloniales mejor conservadas de Cartagena, con balcones de madera y patios interiores que reproducen el modelo arquitectónico que la élite criolla construyó durante el Virreinato. Recorrerla es entender cómo se vivía el poder y la distinción social en la ciudad portuaria más importante del Caribe colonial.",
    "lat": 10.4222922,
    "lng": -75.5507459,
    "image": "assets/images/puntos/casa_del_marqués_de_premio_real.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "8:00 a.m. – 5:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio arquitectónico colonial",
      "Visita cultural"
    ]
  },
  {
    "id": 99,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "El Laguito",
    "description": "Una extensión de mar protegida por la formación natural de Bocagrande que ofrece aguas tranquilas y temperatura constante en Cartagena. El Laguito combina el paisaje del Caribe con la escala íntima de una ensenada urbana donde el baño, el paseo y la contemplación del horizonte coexisten con el perfil de la ciudad. Bandera de seguridad diaria por salvavidas municipales (Distrito de Cartagena).",
    "lat": 10.3975509,
    "lng": -75.5626241,
    "image": "assets/images/puntos/el_laguito.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Espacio abierto.",
    "price": "Gratuito.",
    "tags": [
      "Playa",
      "Sector turístico",
      "Recreación"
    ]
  },
  {
    "id": 100,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa Boca Grande",
    "description": "Arena blanca y aguas del Caribe con la silueta de Cartagena de fondo. Castillo Grande y Bocagrande ofrecen el litoral más accesible de la ciudad histórica, donde el mar llega con temperatura cálida y color turquesa. Un espacio costero donde el entorno natural del Caribe colombiano se vive a pocos metros del centro histórico. Bandera de seguridad diaria por salvavidas municipales (Distrito de Cartagena).",
    "lat": 10.3955111,
    "lng": -75.5549756,
    "image": "assets/images/puntos/playa_castillo_grande.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Espacio abierto.",
    "price": "Gratuito.",
    "tags": [
      "Playa",
      "Recreación",
      "Natación"
    ]
  },
  {
    "id": 101,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo de las Fortificaciones",
    "description": "Las murallas y castillos que defendieron a Cartagena de piratas e imperios son hoy el mayor sistema de ingeniería militar colonial del continente. El museo explica cómo se construyó esta defensa y qué significó para la ciudad. Cada piedra coralina es el resultado de una estrategia que mantuvo a Cartagena en pie durante siglos.",
    "lat": 10.4307269,
    "lng": -75.5458671,
    "image": "assets/images/puntos/museo_de_las_fortificaciones.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "8:00 a.m. – 6:00 p.m.",
    "price": "Tarifa adultos: $7.000 COP, Tarifa niños (menores de 12 años): $4.000 COP.",
    "tags": [
      "Museo de sitio",
      "Patrimonio militar colonial"
    ],
    "contact": {
      "phone": "+57 605 656 1233\n+57 310 657 0701",
      "email": "comunicaciones@smpcartagena.org",
      "web": "smpcartagena.org/museo-de-las-fortificaciones\nInstagram: @smpcartagena"
    }
  },
  {
    "id": 102,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo Romántico",
    "description": "Objetos cotidianos, vestidos, cartas y fotografías del siglo XIX y principios del XX que reconstruyen la vida íntima de la élite barranquillera en sus años de mayor esplendor. El Museo Romántico preserva la memoria doméstica de una época en que el comercio del río convirtió a Barranquilla en ciudad cosmopolita.",
    "lat": 10.9949113,
    "lng": -74.7945569,
    "image": "assets/images/puntos/ID102 Museo romantico.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "9:00 a.m. – 12:00 m. / 2:00 p.m. – 5:30 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Museo histórico",
      "Patrimonio cultural urbano"
    ]
  },
  {
    "id": 103,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Teatro Amira de la Rosa",
    "description": "El teatro más emblemático de Barranquilla lleva el nombre de una escritora caribeña y es el escenario donde la ciudad ha celebrado su vida cultural por décadas. Su arquitectura y su historia lo convierten en patrimonio urbano activo: no es solo un edificio histórico sino un espacio donde la cultura viva sigue encontrando su lugar.",
    "lat": 10.9932289,
    "lng": -74.7897284,
    "image": "assets/images/puntos/teatro_amira_de_la_rosa.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Variable según cartelera.",
    "price": "Varía según el tipo de evento.",
    "tags": [
      "Teatro",
      "Centro cultural",
      "Espectáculos"
    ],
    "contact": {
      "phone": "+57 605 322 5660\n+57 605 371 6666 ext. 5150 y 5155",
      "web": "banrepcultural.org/barranquilla/teatro-amira-de-la-rosa"
    }
  },
  {
    "id": 104,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Catedral Metropolitana María Reina",
    "description": "La catedral principal de Barranquilla concentra en su interior la historia religiosa y la identidad espiritual de una ciudad que construyó su fe al mismo ritmo que construyó su vocación comercial. Su arquitectura moderna contrasta con la tradición que alberga, siendo parte inseparable del paisaje urbano del centro barranquillero.",
    "lat": 10.9895,
    "lng": -74.7937,
    "image": "assets/images/puntos/ID104 Catedral metropolitana de Barranquilla.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Sujeto a horarios de los oficios religiosos.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio religioso",
      "Visita cultural"
    ]
  },
  {
    "id": 105,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Estadio Metropolitano",
    "description": "El Estadio Metropolitano Roberto Meléndez no es solo un recinto deportivo: es el corazón de la identidad futbolera de Barranquilla. Con capacidad para más de 50.000 personas, es escenario de la Selección Colombia y del Atlético Junior, siendo parte del imaginario colectivo de una ciudad que vive el fútbol como expresión cultural.",
    "lat": 10.9272935,
    "lng": -74.8032621,
    "image": "assets/images/puntos/estadio_metropolitano.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Variable según evento.",
    "price": "Varía según el tipo de evento.",
    "tags": [
      "Estadio",
      "Deporte",
      "Eventos masivos"
    ]
  },
  {
    "id": 106,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Barrio El Prado",
    "description": "El primer barrio planificado de Colombia conserva sus calles arboladas, sus casonas de estilo republicano y el ambiente tranquilo de una época en que Barranquilla proyectaba su prosperidad en la arquitectura. Recorrer El Prado es leer la historia de una ciudad que se pensó a sí misma con ambición y elegancia en los años veinte.",
    "lat": 10.9982874,
    "lng": -74.8008951,
    "image": "assets/images/puntos/ID106 Barrio el Prado.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Espacio abierto (recorrido exterior).",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio urbano",
      "Arquitectura republicana",
      "Turismo cultural"
    ]
  },
  {
    "id": 107,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo Antropológico y Etnológico",
    "description": "Colecciones que abarcan las culturas prehispánicas y las tradiciones étnicas del Caribe colombiano. El museo ofrece una lectura profunda de la diversidad humana que habitó y habita este territorio, con piezas que permiten entender los sistemas simbólicos, los rituales y las formas de vida que precedieron y acompañan la historia oficial.",
    "lat": 10.9967659,
    "lng": -74.7981077,
    "image": "assets/images/puntos/ID107 Museo Antropológico y Etnológico.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "8:00 a.m. – 12:00 m. / 2:00 p.m. – 5:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Museo universitario",
      "Arqueología",
      "Etnología"
    ]
  },
  {
    "id": 108,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Zoológico de Barranquilla",
    "description": "El zoológico más antiguo de Colombia alberga especies de fauna nativa e internacional en un entorno verde dentro de la ciudad. Más que un paseo, es un espacio de educación ambiental donde el contacto con animales silvestres genera conciencia sobre la biodiversidad y la conservación de especies que el desarrollo urbano amenaza.",
    "lat": 11.0109951,
    "lng": -74.800609,
    "image": "assets/images/puntos/ID108 Zoologico Barranquilla.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "9:00 a.m. – 5:00 p.m.",
    "price": "Adultos y público general: $42.900 COP. Niños: $36.900 COP.",
    "tags": [
      "Zoológico",
      "Conservación",
      "Educación ambiental"
    ],
    "contact": {
      "phone": "+57 320 560 4163 (teléfono y WhatsApp)",
      "email": "info@zoobaq.org",
      "web": "zoobaq.org\nInstagram: @zoobaq"
    }
  },
  {
    "id": 109,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Castillo de Salgar",
    "description": "Construido en el siglo XIX sobre la costa atlántica, el Castillo de Salgar es uno de los patrimonios históricos más singulares del departamento. Su arquitectura defensiva frente al mar cuenta la historia de una época en que el litoral del Atlántico era frontera entre el comercio y la inseguridad, entre el orden y lo desconocido.",
    "lat": 11.0182381,
    "lng": -74.9441948,
    "image": "assets/images/puntos/castillo_de_salgar.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "9:00 a.m. – 6:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Centro de eventos",
      "Patrimonio histórico",
      "Recreación"
    ]
  },
  {
    "id": 110,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Biblioteca Piloto del Caribe",
    "description": "Centro de la memoria escrita del Caribe colombiano, la Biblioteca Piloto preserva colecciones documentales, archivos históricos y fondos especiales que hacen de este espacio un referente cultural ineludible. Más que repositorio, es un lugar vivo donde la investigación, la lectura y el acceso al conocimiento regional tienen casa propia.",
    "lat": 10.9884559,
    "lng": -74.7788765,
    "image": "assets/images/puntos/ID110 Biblioteca piloto del caribe.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "8:00 a.m. – 8:00 p.m. / Sábados 8:00 a.m. – 4:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Biblioteca pública",
      "Centro cultural",
      "Archivo regional"
    ],
    "contact": {
      "phone": "+57 605 379 29 49",
      "email": "bpc@clena.org",
      "web": "https://www.bibliotecapilotodelcaribe.com/"
    }
  },
  {
    "id": 111,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Parque Isla Salamanca",
    "description": "Una franja de tierra entre el mar Caribe y la Ciénaga Grande de Santa Marta que alberga uno de los ecosistemas de manglar más extensos y biodiversos de Colombia. El Parque Isla Salamanca es corredor biológico, refugio de aves migratorias y zona de reproducción de especies que dependen del equilibrio entre el agua salada y la dulce.",
    "lat": 11.0487593,
    "lng": -74.8151028,
    "image": "assets/images/puntos/parque_isla_salamanca.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "8:00 a.m. – 4:00 p.m.",
    "price": "Nacionales o extranjeros residentes (6 a 25 años): $19.000 COP. Adultos mayores de 25 años: $28.000 COP. Extranjeros no residentes: $80.000 COP. Menores de 6 años: Gratuito.",
    "tags": [
      "Parque natural",
      "Ecoturismo",
      "Avistamiento de fauna",
      "Avistamiento de aves"
    ]
  },
  {
    "id": 112,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo"
    ],
    "title": "Jardín Botánico",
    "description": "Una colección de flora nativa e introducida que convierte un espacio de Barranquilla en laboratorio vivo de la biodiversidad vegetal del Caribe. Los senderos del Jardín Botánico permiten identificar especies, entender sus relaciones ecológicas y apreciar la riqueza de un territorio donde la vegetación tropical es también historia y cultura.",
    "lat": 10.9512537,
    "lng": -74.7993843,
    "image": "assets/images/puntos/jardín_botánico.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "9:00 a.m. – 5:00 p.m.",
    "price": "Gratuito.",
    "tags": [
      "Reserva urbana",
      "Ecoturismo",
      "Educación ambiental"
    ]
  },
  {
    "id": 113,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Iglesia San Roque",
    "description": "Una de las iglesias más antiguas de Barranquilla, levantada en el barrio de San Roque donde la devoción popular y la arquitectura colonial conviven con la vida del mercado público. La iglesia es testigo de la historia social del centro barranquillero y punto de referencia de la religiosidad popular que define al Caribe urbano.",
    "lat": 10.9753664,
    "lng": -74.7806259,
    "image": "assets/images/puntos/iglesia_san_roque.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Sujeto a horarios de los oficios religiosos.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio religioso",
      "Visita cultural"
    ]
  },
  {
    "id": 114,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Plaza de la Intendencia Fluvial",
    "description": "Un espacio histórico junto al río Magdalena que evoca la época en que Barranquilla era el principal puerto fluvial del país. La Plaza de la Intendencia Fluvial recuerda el tiempo en que el río era la arteria principal del comercio nacional y esta ciudad era la puerta de entrada de la modernidad al interior de Colombia.",
    "lat": 10.9861341,
    "lng": -74.7780901,
    "image": "assets/images/puntos/ID114Plaza de la Intendencia Fluvi.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Espacio abierto.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio histórico",
      "Espacio público"
    ]
  },
  {
    "id": 115,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo de Arte Moderno",
    "description": "El MAMB es el espacio donde el arte contemporáneo del Caribe colombiano y de América Latina dialoga con el mundo. Su colección permanente y sus exposiciones temporales presentan obras que cuestionan, celebran y reinterpretan la identidad cultural de una región que ha producido artistas de alcance internacional desde sus propias raíces.",
    "lat": 11.0036548,
    "lng": -74.80776,
    "image": "assets/images/puntos/museo_de_arte_moderno.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "9:00 a.m. – 1:00 p.m. / 3:00 p.m. – 7:00 p.m.",
    "price": "Donación voluntaria desde $10.000 COP.",
    "tags": [
      "Museo de arte",
      "Exposiciones",
      "Cultura contemporánea"
    ],
    "contact": {
      "email": "comunicaciones@mambq.org",
      "web": "mambq.org\nInstagram: @mambq_museo"
    }
  },
  {
    "id": 116,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Estatua del Joe Arroyo",
    "description": "Joe Arroyo inmortalizado en bronce en el corazón de Barranquilla. La estatua es el reconocimiento de una ciudad a quien llevó su ritmo al mundo: la salsa, el porro y la fusión caribeña en una voz que se convirtió en patrimonio sonoro. Visitarla es recordar que la cultura popular es también la historia más honesta de un pueblo.",
    "lat": 10.9947728,
    "lng": -74.8061694,
    "image": "assets/images/puntos/estatua_del_joe_arroyo.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Espacio abierto.",
    "price": "Gratuito.",
    "tags": [
      "Monumento",
      "Patrimonio cultural",
      "Espacio público"
    ]
  },
  {
    "id": 117,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Museo Mapuka",
    "description": "Colecciones arqueológicas, etnográficas y de historia natural que hacen del Museo Mapuka el espacio donde Barranquilla cuenta sus capas más profundas. Desde los vestigios precolombinos hasta las expresiones culturales contemporáneas, el museo traza un recorrido que muestra la complejidad de una ciudad construida sobre múltiples historias.",
    "lat": 11.02022,
    "lng": -74.8511682,
    "image": "assets/images/puntos/museo_mapuka.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "8:00 a.m. – 5:00 p.m.",
    "price": "Adulto nacional: $10.000 COP. Adulto extranjero: $20.000 COP. Egresados de Uninorte: $6.000 COP. Estudiantes, adultos mayores y niños: $5.000 COP.",
    "tags": [
      "Museo arqueológico",
      "Pueblos Karib",
      "Educación cultural"
    ],
    "contact": {
      "email": "mapuka@uninorte.edu.co",
      "web": "uninorte.edu.co/web/centro-cultural-cayena/museo"
    }
  },
  {
    "id": 118,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Plaza Principal de Puerto Colombia",
    "description": "El centro de la vida social de Puerto Colombia desde siempre. La plaza principal concentra la arquitectura histórica del municipio, la iglesia, los kioscos y el ritmo cotidiano de un pueblo costero que conserva su escala humana. Un espacio donde la historia del puerto más importante del Atlántico se vive en la conversación diaria.",
    "lat": 10.988422,
    "lng": -74.9595477,
    "image": "assets/images/puntos/ID118Plaza Principal de Puerto Colombia.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Espacio abierto.",
    "price": "Gratuito.",
    "tags": [
      "Espacio público",
      "Patrimonio urbano",
      "Turismo"
    ]
  },
  {
    "id": 119,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Taller del Rey Momo",
    "description": "Aquí se fabrican los disfraces, las caretas y los muñecos que dan vida al Carnaval de Barranquilla. El taller del Rey Momo es el espacio donde artesanos populares transforman cartón, tela y pintura en personajes que durante cuatro días son el alma de la fiesta. Un oficio comunitario que el turismo puede visitar, no solo presenciar.",
    "lat": 10.8989,
    "lng": -74.8838,
    "image": "assets/images/puntos/ID119 Taller del Rey Momo.webp",
    "location": "Galapa, Atlántico.",
    "hours": "9:00 a.m. – 5:00 p.m. (previa cita).",
    "price": "Gratuito.",
    "tags": [
      "Taller artesanal",
      "Turismo cultural",
      "Patrimonio del Carnaval"
    ]
  },
  {
    "id": 120,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Bocas de Cenizas",
    "description": "Donde el Magdalena entrega al Caribe el agua que recorrió todo el país. En Bocas de Cenizas el río y el mar se encuentran visiblemente: dos colores, dos temperaturas, dos mundos que se mezclan en un fenómeno geológico e hidrológico único. Un punto de la geografía colombiana donde la escala del territorio se vuelve tangible. Bandera de seguridad diaria por autoridades municipales (Alcaldía de Barranquilla).",
    "lat": 11.1063345,
    "lng": -74.8572919,
    "image": "assets/images/puntos/bocas de ceniza.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Espacio natural abierto.",
    "price": "Gratuito.",
    "tags": [
      "Atractivo natural",
      "Turismo fluvial",
      "Observación paisajística"
    ]
  },
  {
    "id": 121,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Estatua de Shakira",
    "description": "Un homenaje de Barranquilla a su hija más universal. La estatua de Shakira frente al estadio celebra a una artista que llevó el Caribe colombiano al mundo sin dejar de nombrarlo. Para la ciudad, el monumento es también un acto de reconocimiento: la cultura popular barranquillera tiene dimensión global y la ciudad lo sabe.",
    "lat": 11.0099574,
    "lng": -74.7820282,
    "image": "assets/images/puntos/estatua_shakira.webp",
    "location": "Barranquilla, Atlántico.",
    "hours": "Espacio abierto.",
    "price": "Gratuito.",
    "tags": [
      "Monumento",
      "Patrimonio cultural",
      "Espacio público"
    ]
  },
  {
    "id": 122,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Castillo de San Felipe",
    "description": "La fortaleza militar más grande construida por España en América. El Castillo de San Felipe de Barajas en Cartagena es una obra de ingeniería del siglo XVII diseñada para resistir cualquier ataque. Sus túneles, rampas y bastiones cuentan la historia de un imperio que protegió su joya del Caribe con todo lo que tenía.",
    "lat": 10.4220285,
    "lng": -75.5421521,
    "image": "assets/images/puntos/castillo_de_san_felipe.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "8:00 a.m. – 6:00 p.m.",
    "price": "Tarifa plena: $38.000 COP. Nacionales: $33.000 COP. Tarifa reducida (6 a 13 años, estudiantes y docentes): $16.000 COP.",
    "tags": [
      "Fortaleza colonial",
      "Museo",
      "Patrimonio Unesco"
    ],
    "contact": {
      "phone": "+57 605 642 1293",
      "web": "fortificacionescartagena.com.co\nInstagram: @fortificacionesctg\nFacebook: facebook.com/fortificacionescartagena"
    }
  },
  {
    "id": 123,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Monumento Torre del Reloj",
    "description": "La puerta de entrada al centro histórico de Cartagena desde el siglo XVII. La Torre del Reloj marcó durante siglos el límite entre la ciudad amurallada y el mundo exterior. Hoy es el umbral simbólico por donde millones de visitantes ingresan a un patrimonio de la humanidad que comenzó a construirse hace más de cuatro siglos.",
    "lat": 10.4228085,
    "lng": -75.5495241,
    "image": "assets/images/puntos/monumento_torre_del_reloj.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Espacio abierto (exterior 24h).",
    "price": "Gratuito.",
    "tags": [
      "Monumento histórico",
      "Patrimonio",
      "Espacio público"
    ]
  },
  {
    "id": 124,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Santuario de San Pedro Claver",
    "description": "El jesuita que dedicó su vida a los africanos esclavizados que llegaban por el puerto de Cartagena tiene aquí su santuario. San Pedro Claver no es solo un santo colonial: es la memoria de una resistencia moral en medio de una de las épocas más oscuras de la historia americana, preservada en piedra en el corazón de la ciudad.",
    "lat": 10.4217512,
    "lng": -75.553694,
    "image": "assets/images/puntos/santuario_san_pedro_claver.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Sujeto a horarios de los oficios religiosos.",
    "price": "Adultos nacionales: $21.000 COP. Estudiantes/mayores: $13.000 COP. Internacionales: $30.000 COP. Cartageneros: $8.000 COP.",
    "tags": [
      "Patrimonio religioso",
      "Museo",
      "Visita cultural"
    ],
    "contact": {
      "phone": "+57 302 267 1257 (WhatsApp)\n+57 311 661 2883 (parroquia)",
      "email": "comunicaciones@sanpedroclaver.co",
      "web": "sanpedroclaver.co\nInstagram: @museosanpedroclaver"
    }
  },
  {
    "id": 125,
    "category": "cultura",
    "categories": [
      "cultura"
    ],
    "title": "Iglesia de Santo Domingo",
    "description": "La iglesia más antigua de Cartagena guarda en sus bóvedas y columnas las marcas del tiempo y de los terremotos que intentaron derribarla. Construida por los dominicos en el siglo XVI, Santo Domingo sobrevivió a todo y hoy preside la plaza más concurrida del centro histórico como testigo inmóvil de cinco siglos de historia caribeña.",
    "lat": 10.4243142,
    "lng": -75.5529982,
    "image": "assets/images/puntos/iglesia_santo_domingo.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Sujeto a horarios de los oficios religiosos.",
    "price": "Gratuito.",
    "tags": [
      "Patrimonio religioso",
      "Visita cultural",
      "Siglo XVI"
    ]
  },
  {
    "id": 126,
    "category": "paradores",
    "categories": [
      "paradores",
      "gastronomía"
    ],
    "title": "Parador Gastronómico Sostenible de Lomita Arena",
    "description": "En la frontera entre Atlántico y Bolívar, sobre la Vía al Mar, los puestos de Lomita Arena llevan años ofreciendo arepa de huevo, carimañola y arepa dulce a quienes recorren la costa. El nuevo parador les da cocinas comunitarias a gas, terrazas, baños, zonas verdes y senderos, y convierte a sus comerciantes en concesionarios de sus propios espacios. Una parada para comer frito caribeño hecho por la comunidad, camino del Volcán del Totumo y las playas de Loma Arena.",
    "lat": 10.7423,
    "lng": -75.2504,
    "image": "assets/images/puntos/parador-lomita-arena.webp",
    "location": "Santa Catalina, Bolívar (sector Zarabanda, Vía al Mar).",
    "hours": "Apertura prevista a finales de 2026.",
    "price": "Variable según el puesto.",
    "tags": [
      "Comida autóctona",
      "Experiencias sensoriales",
      "Parador turístico"
    ]
  },
  {
    "id": 127,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "playas",
      "gastronomía",
      "aves"
    ],
    "title": "Asociación Ecoturística Lomarenatour",
    "description": "A orillas de la Ciénaga del Totumo, la Asociación Ecoturística Lomarenatour recibe a los visitantes en su muelle artesanal y en el estadero campestre Rincón del Totumo. Desde allí parten los paseos en lancha por la ciénaga hacia el Volcán del Totumo y la bahía La Redonda, guiados por gente de Lomita Arena que conoce cada recodo del agua. Productos y servicios: Paseos en lancha por la Ciénaga del Totumo, visita al Volcán del Totumo y a la bahía La Redonda, estadero campestre Rincón del Totumo y muelle artesanal.",
    "lat": 10.739161,
    "lng": -75.256883,
    "image": "assets/images/puntos/lomarenatour.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "Servicio todo el día.",
    "price": "Consultar según recorrido.",
    "tags": [
      "Paseos en lancha",
      "Ciénaga del Totumo",
      "Estadero campestre",
      "Avistamiento de aves",
      "Turismo comunitario"
    ]
  },
  {
    "id": 128,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "playas",
      "aves"
    ],
    "title": "Rhizotour – Asociación ecoturística",
    "description": "Rhizotour es una asociación ecoturística de Santa Catalina dedicada a la educación ambiental y al aprovechamiento sostenible de los ecosistemas estratégicos de la zona. Ofrece rutas de avistamiento de aves, paseos en lancha, senderismo y turismo rural, con la conservación como hilo conductor de cada recorrido. Productos y servicios: Rutas turísticas, avistamiento de aves, paseos en lancha y senderismo, turismo rural.",
    "lat": 10.731929,
    "lng": -75.265043,
    "image": "assets/images/puntos/rhizotour.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "8:00 a.m. - 12:00 m. y 2:00 p.m. - 6:00 p.m.",
    "price": "Consultar según recorrido.",
    "tags": [
      "Rutas turísticas",
      "Avistamiento de aves",
      "Paseos en lancha",
      "Senderismo",
      "Turismo rural"
    ]
  },
  {
    "id": 129,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "playas",
      "aves"
    ],
    "title": "ASOPEZLOMA – Asociación de Pescadores Artesanales Afrodescendientes",
    "description": "Pescadores artesanales afrodescendientes de la Ciénaga del Totumo que convirtieron su oficio en una forma de cuidar el territorio. Enseñan las prácticas tradicionales de pesca, guían recorridos por las ciénagas de La Redonda y del Totumo para avistar aves y sembrar mangle, y ofrecen transporte y equipos para buceo y deportes acuáticos.",
    "lat": 10.7312897,
    "lng": -75.2642877,
    "image": "assets/images/puntos/asopezloma.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "7:00 a.m. - 12:00 m. y 1:00 p.m. - 4:00 p.m.",
    "price": "Consultar según actividad.",
    "tags": [
      "Pesca recreativa",
      "Avistamiento de aves",
      "Siembra de mangle",
      "Buceo y deportes acuáticos"
    ]
  },
  {
    "id": 130,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía"
    ],
    "title": "ANMUCIPIO – Asociación Municipal de Mujeres Campesinas, Negras e Indígenas de Piojó",
    "description": "Mujeres campesinas, negras e indígenas de Piojó que se organizaron para fortalecer el bienestar de sus integrantes y de sus familias. Su oferta reúne la cocina ancestral con productos del campo, artesanías, transformación de materias primas, guianza ecoturística y talleres de gastronomía para otras mujeres del territorio.",
    "lat": 10.748627,
    "lng": -75.107979,
    "image": "assets/images/puntos/anmucipio.webp",
    "location": "Piojó, Atlántico.",
    "hours": "8:00 a.m. - 4:00 p.m., según demanda; sábados, domingos, festivos y ferias.",
    "price": "Segun producto o recorrido.",
    "tags": [
      "Cocina ancestral",
      "Artesanías",
      "Ecoturismo y guianza",
      "Talleres de gastronomía"
    ]
  },
  {
    "id": 131,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "ecoturismo"
    ],
    "title": "Fundación Palma Piojonera (FUNPALPI)",
    "description": "En el casco urbano de Piojó, la Fundación Palma Piojonera desarrolla un eco-camping con carpas y hospedaje ancestral bajo techo. El espacio se proyecta como un aula viva que recrea zonas históricas y naturales, donde los visitantes participan en talleres culturales, oficios tradicionales y ecología urbana.",
    "lat": 10.747213,
    "lng": -75.10717,
    "image": "assets/images/puntos/palma-piojonera.webp",
    "location": "Piojó, Atlántico.",
    "hours": "8:00 a.m. - 8:00 p.m.",
    "price": "Consultar hospedaje y talleres.",
    "tags": [
      "Eco-camping urbano",
      "Hospedaje ancestral",
      "Talleres culturales",
      "Oficios tradicionales",
      "Ecología urbana"
    ]
  },
  {
    "id": 132,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "aves"
    ],
    "title": "Asoguacharacas – Asociación de Campesinos de Hibácharo y Cerrito",
    "description": "En Hibácharo, corregimiento de Piojó, 34 familias campesinas cuidan 609 hectáreas de bosque seco tropical en la OMEC Las Guacharacas, vecina de la Reserva El Palomar y del Cerro La Vieja. Su vivero comunitario produce más de 50 especies nativas, y sus cuatro senderos permiten conocer algunas de las más de 130 especies de aves registradas, junto con la gastronomía ancestral, la apicultura y las artesanías del bosque.",
    "lat": 10.822814,
    "lng": -75.148119,
    "image": "assets/images/puntos/asoguacharacas.webp",
    "location": "Piojó, Atlántico (Corregimiento de Hibácharo).",
    "hours": "24/7 (agendar la visita con anticipación).",
    "price": "Por reserva previa.",
    "tags": [
      "Avistamiento de aves",
      "Senderos de ecoturismo",
      "Gastronomía ancestral",
      "Vivero comunitario",
      "Apicultura y artesanías"
    ]
  },
  {
    "id": 133,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "cultura"
    ],
    "title": "Asociación de Confeccionistas de Juan de Acosta",
    "description": "Confeccionistas de Juan de Acosta que ponen su oficio al servicio de vecinos y visitantes. En su taller ofrecen asesoría textil y confección, y trabajan por dar a conocer el potencial del municipio a quienes llegan a la zona.",
    "lat": 10.8304124,
    "lng": -75.0371398,
    "image": "assets/images/puntos/Confeccionistas de Juan de Acosta.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "7:00 a.m. - 5:00 p.m.",
    "price": "Según prenda o servicio.",
    "tags": [
      "Asesoría textil",
      "Confección",
      "Cultura y oficios",
      "Turismo comunitario"
    ]
  },
  {
    "id": 134,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía"
    ],
    "title": "Asociación Mujeres Ancla",
    "description": "Mujeres de Puerto Colombia organizadas alrededor del mar que rodea su municipio. Su principal objetivo es crear una escuela de piezas artesanales elaboradas con frutos del mar, junto con una oferta de comida típica.",
    "lat": 10.743,
    "lng": -75.2498,
    "image": "assets/images/puntos/Mujeres de Puerto Colombia.webp",
    "location": "Puerto Colombia, Atlántico / Lomita Arena.",
    "hours": "Horario de oficina.",
    "price": "Según plato o artesanía.",
    "tags": [
      "Piezas artesanales con frutos del mar",
      "Comida típica",
      "Turismo comunitario"
    ]
  },
  {
    "id": 135,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía"
    ],
    "title": "ANUC Malambo – Asociación de Usuarios Campesinos de Malambo",
    "description": "Organización agropecuaria campesina de Malambo, parte de la Asociación Nacional de Usuarios Campesinos. Sus asociados cultivan yuca, guandul, limoncillo, flor de Jamaica, frutas y plantas medicinales.",
    "lat": 10.859514,
    "lng": -74.773667,
    "image": "assets/images/puntos/anuc-malambo.webp",
    "location": "Malambo, Atlántico.",
    "hours": "7:00 a.m. - 6:00 p.m.",
    "price": "Según producto.",
    "tags": [
      "Cultivos de yuca y guandul",
      "Limoncillo y flor de Jamaica",
      "Frutas y plantas medicinales",
      "Turismo comunitario"
    ]
  },
  {
    "id": 136,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía"
    ],
    "title": "Fundación César Miranda Pérez",
    "description": "La Fundación César Miranda Pérez crea programas de turismo, gastronomía, cultura y desarrollo productivo con mujeres cabeza de hogar, niños y adultos mayores de Malambo, para visibilizar sus costumbres y saberes. Organiza el Festival Enyúcate en la primera semana de junio y ofrece durante todo el año una ruta turística, gastronómica y rural concertada con cada grupo.",
    "lat": 10.86055,
    "lng": -74.83675,
    "image": "assets/images/puntos/fundacion-cesar-miranda.webp",
    "location": "Malambo, Atlántico.",
    "hours": "8:00 a.m. - 6:00 p.m.",
    "price": "Por concertación.",
    "tags": [
      "Festival Enyúcate",
      "Ruta turística, gastronómica y rural",
      "Saberes tradicionales"
    ]
  },
  {
    "id": 137,
    "category": "comunitario",
    "categories": [
      "comunitario"
    ],
    "title": "REDETUR – Red Departamental de Turismo Rural del Atlántico",
    "description": "La Red Departamental de Turismo Rural del Atlántico articula a los prestadores de servicios turísticos del departamento para fortalecer sus negocios y promover un turismo sostenible, responsable e innovador. Ofrece promoción turística, ruedas de negocios, capacitación, participación en ferias y diseño de productos y rutas turísticas.",
    "lat": 10.94007,
    "lng": -75.0056,
    "image": "assets/images/puntos/Red Departamental de Turismo.webp",
    "location": "Atlántico (Corredor Turístico).",
    "hours": "8:00 a.m. - 5:00 p.m.",
    "price": "Consultar servicios.",
    "tags": [
      "Articulación empresarial",
      "Promoción turística",
      "Ruedas de negocios",
      "Diseño de productos y rutas turísticas"
    ]
  },
  {
    "id": 138,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía",
      "ecoturismo"
    ],
    "title": "ASUCGA – Asociación de Usuarios Campesinos Afro El Gavilán",
    "description": "En Arroyo Grande, corregimiento de Cartagena, 36 familias campesinas transforman lo que cultivan en pulpas, jugos, bolis, yogures, tortas y helados que abastecen la red agroalimentaria de Bolívar. Su ruta turística parte de las letras del pueblo y pasa por la parcela Villa Noha, el mirador de La Casona y las ciénagas de Las Ventas y del Medio, hasta llegar al bosque seco tropical de Barranquito.",
    "lat": 10.661705,
    "lng": -75.34212,
    "image": "assets/images/puntos/gavilan.webp",
    "location": "Cartagena, Bolívar (Corregimiento Arroyo Grande).",
    "hours": "7:00 a.m. - 5:00 p.m.",
    "price": "Según producto o recorrido.",
    "tags": [
      "Productos a base de frutas",
      "Yogures, tortas y helados",
      "Ruta por estaciones naturales",
      "Bosque seco tropical Barranquito"
    ]
  },
  {
    "id": 139,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Reserva Ecológica Los Charcones. Fundación Los Charcones",
    "description": "En el bosque seco de Piojó, a unos 46 km de Barranquilla por la vía costera, Los Charcones guarda pozos de agua dulce que brotan de la tierra y bajan desde el Cerro La Vieja. Un sendero de siete estaciones parte a un kilómetro del pueblo y llega al mirador Vista El Tucán, donde los tucanes se dejan ver a cualquier hora, junto a monos aulladores y la memoria del territorio Mokaná. Es la primera reserva natural de la sociedad civil del Atlántico registrada ante Parques Nacionales Naturales.",
    "lat": 10.755,
    "lng": -75.112,
    "image": "assets/images/puntos/reserva-los-charcones.webp",
    "location": "Piojó, Atlántico.",
    "hours": "Por solicitud de los grupos.",
    "price": "Por confirmar.",
    "tags": [
      "Avistamiento de aves",
      "Experiencias sensoriales",
      "Vistas panorámicas",
      "Senderismo",
      "Pozos naturales"
    ],
    "contact": {
      "phone": "+57 301 576 6142",
      "email": "fundecharcones@gmail.com"
    }
  },
  {
    "id": 140,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Reserva El Palomar",
    "description": "En la serranía de Piojó, El Palomar protege uno de los relictos de bosque seco tropical que la Gobernación del Atlántico identificó como sitios clave para el avistamiento de aves del departamento. Limita con la OMEC Las Guacharacas, cuyas familias campesinas guían recorridos por senderos donde se han registrado más de 130 especies de aves.",
    "lat": 10.898611,
    "lng": -75.127778,
    "image": "assets/images/puntos/Reserva El Palomar.webp",
    "location": "Piojó, Atlántico.",
    "hours": "Visitas con guía local.",
    "price": "Por confirmar.",
    "tags": [
      "Avistamiento de aves",
      "Vistas panorámicas",
      "Experiencias sensoriales"
    ]
  },
  {
    "id": 141,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Sabanilla",
    "description": "Sabanilla es una de las playas que forman los 18 kilómetros de costa de Puerto Colombia sobre el mar Caribe. La Gobernación del Atlántico la incluye en la zona de deportes náuticos donde se practican windsurf, canotaje, paddle y surf, y la Dimar la registra entre las playas del departamento con concesiones para servicios turísticos. Bandera de seguridad diaria por autoridades municipales (Puerto Colombia).",
    "lat": 11.0211,
    "lng": -74.8789,
    "image": "assets/images/puntos/Playa de Sabanilla.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa",
      "Deportes náuticos",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 142,
    "category": "playas",
    "categories": [
      "playas",
      "gastronomía"
    ],
    "title": "Playa de Miramar",
    "description": "Playa urbana de Puerto Colombia, en el extremo del Malecón, junto al faro Ventana de Sueños (70 m, el más alto de Latinoamérica). Hace parte del circuito turístico Malecón del Mar de la Gobernación del Atlántico, con la Plaza, el Muelle 1888, el Mercado Sazón Atlántico y las playas Pescadores y Manglar. Cuenta con zona gastronómica con tres cocinas y kioscos tipo bohío frente al mar, canchas de fútbol, tenis y vóley playa, módulos biosaludables, skatepark y bodega para la Liga de Surf del Atlántico, senderos, plaza cultural, la escultura La Nadadora (10 m, de Elsa Marina Losada), baños, duchas, enfermería y parqueadero. Punto de referencia del surf y el longboard en el municipio. Bandera de seguridad diaria por autoridades municipales.",
    "lat": 11.0011,
    "lng": -74.9534,
    "image": "assets/images/puntos/playa miramar.webp",
    "location": "Puerto Colombia, Atlántico (Sector Miramar).",
    "hours": "Uso de playa y baño: 7:00 a. m. a 4:00 p. m., de lunes a domingo (Decreto Municipal 0059 de 2025).",
    "price": "Acceso gratuito (playa pública). Restaurantes, parqueadero y alquiler de equipos con costo aparte.",
    "tags": [
      "Sol y playa",
      "Surf y longboard",
      "Skatepark",
      "Gastronomía local frente al mar",
      "Arte público",
      "Malecón del Mar"
    ]
  },
  {
    "id": 143,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Pradomar",
    "description": "Playa urbana de Puerto Colombia, en el sector del Castillo de Salgar, donde la Ruta de Turismo Náutico del Atlántico ubica actividades de paddle, surf, paddle surf, body board y kayak. La Dimar la registra entre las playas del departamento con concesiones para servicios turísticos. Bandera de seguridad diaria por autoridades municipales (Puerto Colombia).",
    "lat": 11.0132,
    "lng": -74.8978,
    "image": "assets/images/puntos/Playa de Pradomar.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Deportes náuticos",
      "Relax en la playa"
    ]
  },
  {
    "id": 144,
    "category": "aves",
    "categories": [
      "aves",
      "ecoturismo"
    ],
    "title": "Aviario Nacional de Colombia",
    "description": "Parque ecológico de la Fundación Aviario Nacional de Colombia (entidad sin ánimo de lucro), en la isla de Barú, a unos 50 minutos de Cartagena. Hoy alberga más de 2.000 aves de cerca de 200 especies, entre nativas, endémicas, exóticas y amenazadas; casi el 80 % llegaron rescatadas del tráfico ilegal. Es un «aviario de inmersión»: un sendero de 1,7 km en casi 8 hectáreas recorre 22 ambientes que recrean tres ecosistemas de Colombia (selva húmeda tropical, litoral y desierto). Desarrolla programas de conservación y reproducción de especies amenazadas, como el paujil piquiazul, el flamenco rosado y el águila harpía.",
    "lat": 10.2147,
    "lng": -75.5847,
    "image": "assets/images/puntos/Aviario.webp",
    "location": "Cartagena, Isla Barú, Bolívar.",
    "hours": "Lunes a domingo, 9:00 a. m. a 5:00 p. m. Último ingreso: 4:00 p. m. Presentación «Aves al vuelo»: 11:30 a. m. y 3:30 p. m.",
    "price": "Adulto nacional $50.000; niño o estudiante nacional $40.000; adulto extranjero $90.000; niño o estudiante extranjero $65.000.",
    "tags": [
      "Avistamiento y fotografía de aves",
      "Recorrido por 22 ambientes",
      "Presentación Aves al vuelo",
      "Educación ambiental y conservación"
    ],
    "contact": {
      "phone": "+57 314 610 4049 (WhatsApp)",
      "web": "aviarionacional.co\nInstagram: @aviarionacional\nFacebook: facebook.com/AviarioNacionalDeColombia"
    }
  },
  {
    "id": 145,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Ensenada de Amansaguapos",
    "description": "Este paraje natural destaca por sus playas vírgenes, manglares y la calma de sus aguas costeras. Históricamente, los lugareños asocian su peculiar nombre a mitos locales de la región. Al estar ubicado a solo unos 4.5 kilómetros al sur de Galerazamba, forma parte de un circuito turístico mágico rodeado por el Mar Rosado (Salinas de Galerazamba) y el Volcán del Totumo.",
    "lat": 10.748333,
    "lng": -75.253611,
    "image": "assets/images/puntos/Ensenada de Amansaguapos.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "Visitas con guía local.",
    "price": "Por confirmar.",
    "tags": [
      "Avistamiento de aves",
      "Playas vírgenes",
      "Manglares"
    ]
  },
  {
    "id": 146,
    "category": "ecoturismo",
    "categories": [
      "ecoturismo",
      "aves"
    ],
    "title": "Ciénaga de Juan Polo",
    "description": "La Ciénaga de Juan Polo es una laguna costera estratégicamente ubicada al norte de Cartagena de Indias, en el corregimiento de La Boquilla. Este cuerpo de agua forma parte integral de un complejo lagunar mayor interconectado directamente con la Ciénaga de la Virgen y el Mar Caribe. Es un humedal vital y un refugio de gran valor ecológico reconocido internacionalmente como sitio de conteo del Global Big Day por albergar una inmensa riqueza de aves acuáticas y migratorias.",
    "lat": 10.5103,
    "lng": -75.4853,
    "image": "assets/images/puntos/Cienaga de Juan Polo.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Visitas con guía local.",
    "price": "Por confirmar.",
    "tags": [
      "Avistamiento de aves",
      "Global Big Day",
      "Humedal costero"
    ]
  },
  {
    "id": 147,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Tubará (Palmarito)",
    "description": "La playa del municipio de Tubará, en el sector de Palmarito, hace parte de la zona de deportes náuticos de la Vía al Mar, donde se practican windsurf, canotaje, paddle, surf y kitesurf. La Dimar la registra entre las playas del Atlántico con concesiones para servicios turísticos. Bandera de seguridad diaria por autoridades municipales (Tubará).",
    "lat": 10.9701,
    "lng": -74.9818,
    "image": "assets/images/puntos/Playa de Tubará.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa",
      "Deportes náuticos"
    ]
  },
  {
    "id": 148,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa Mendoza",
    "description": "Playa de Tubará sobre la Vía al Mar, marcada por un antiguo acantilado que el INVEMAR registra en su estudio de la zona costera del Atlántico. Hace parte de la zona de deportes náuticos del departamento y de las playas con concesiones turísticas de la Dimar. Bandera de seguridad diaria por autoridades municipales (Tubará).",
    "lat": 10.9022,
    "lng": -75.0415,
    "image": "assets/images/puntos/Playa Mendoza.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa",
      "Vistas panorámicas",
      "Deportes náuticos"
    ]
  },
  {
    "id": 149,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Puerto Caimán",
    "description": "La Playa de Puerto Caimán, ubicada en el municipio de Tubará, Atlántico, es un paraje costero ideal si buscas total tranquilidad y contacto con la naturaleza. Se encuentra sobre la Autopista al Mar (Km 82-83), a solo unos 25 o 30 minutos de Barranquilla, situada estratégicamente entre los balnearios de Playa Mendoza y Caño Dulce. Bandera de seguridad diaria por autoridades municipales (Tubará).",
    "lat": 10.9141,
    "lng": -75.0304,
    "image": "assets/images/puntos/Playa de Puerto Caimán.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa"
    ]
  },
  {
    "id": 150,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Turipaná",
    "description": "Playa de Tubará vecina de Puerto Velero. La Gobernación del Atlántico la incluye en la zona de deportes náuticos de la Vía al Mar: windsurf, canotaje, paddle, surf y kitesurf. Ampliamente conocida en la región por albergar el famoso Centro Recreacional Turipaná de Comfamiliar. Bandera de seguridad diaria por autoridades municipales (Tubará).",
    "lat": 10.9855,
    "lng": -74.9781,
    "image": "assets/images/puntos/Playa de Turipaná.webp",
    "location": "Tubará, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa",
      "Deportes náuticos"
    ]
  },
  {
    "id": 151,
    "category": "playas",
    "categories": [
      "playas",
      "aves"
    ],
    "title": "Playa de Bocatocino",
    "description": "La Playa de Bocatocino (también conocida como Boca de Tocino) es una de las playas más exóticas y vírgenes del departamento del Atlántico, ubicada en el municipio de Juan de Acosta, muy cerca de los límites con Tubará y a unos 45 a 50 minutos de Barranquilla saliendo por la Vía al Mar. A diferencia de los balnearios urbanizados, Bocatocino destaca por su imponente paisaje donde el mar Caribe se encuentra directamente con dunas de arena y vegetación de bosque seco, ofreciendo un ambiente completamente rústico, místico y libre de turismo masivo. Bandera de seguridad diaria por autoridades municipales (Juan de Acosta).",
    "lat": 10.9388,
    "lng": -75.0569,
    "image": "assets/images/puntos/Playa de Bocatocino.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa",
      "Avistamiento de aves",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 152,
    "category": "playas",
    "categories": [
      "playas"
    ],
    "title": "Playa de Cielo Mar",
    "description": "La Playa de Cielo Mar (estrechamente conectada con las playas de La Boquilla y el sector conocido como Playa Azul) se encuentra en la zona norte de Cartagena de Indias, Colombia. Es una de las franjas costeras de mayor crecimiento y exclusividad en la ciudad, combinando modernos edificios de apartamentos con un litoral amplio y un ambiente sustancialmente más relajado. Bandera de seguridad diaria por autoridades municipales (Cartagena).",
    "lat": 10.4535,
    "lng": -75.5125,
    "image": "assets/images/puntos/Playa de Cielo Mar.webp",
    "location": "Cartagena, Bolívar.",
    "hours": "Acceso público; servicios según concesión.",
    "price": "Gratuito (playa pública); casetas y servicios con costo.",
    "tags": [
      "Relax en la playa",
      "Vistas panorámicas"
    ]
  },
  {
    "id": 153,
    "category": "paradores",
    "categories": [
      "paradores",
      "infraestructura"
    ],
    "title": "Punto de Apoyo al Viajero Puerto Colombia (PR 102+500)",
    "description": "Punto de apoyo para los viajeros ubicado a un lado de la Vía al Mar donde pueden realizar una parada cómoda y segura durante su recorrido. Ofrece servicios básicos para facilitar el viaje, incluyendo espacios de descanso, opciones de alimentación, productos de conveniencia y atención al usuario, convirtiéndose en un lugar ideal para recargar energías y continuar el trayecto.",
    "lat": 11.010194,
    "lng": -74.911108,
    "image": "assets/images/puntos/punto-apoyo-puerto-colombia.webp",
    "location": "Puerto Colombia, Atlántico (Vía al Mar, PR 102+500).",
    "hours": "24/7",
    "price": "Acceso libre (consumo según servicio).",
    "tags": [
      "Parador turístico",
      "Infraestructura",
      "Corredor Vial",
      "UF4",
      "Ruta 90A01",
      "PR 102+500"
    ]
  },
  {
    "id": 154,
    "category": "paradores",
    "categories": [
      "paradores",
      "infraestructura"
    ],
    "title": "Punto de Apoyo al Viajero Tubará (PR 54+000)",
    "description": "Punto de apoyo para los viajeros ubicado a un lado de la Vía al Mar donde pueden realizar una parada cómoda y segura durante su recorrido. Ofrece servicios básicos para facilitar el viaje, incluyendo estación de servicio (EDS), espacios de descanso, opciones de alimentación, productos de conveniencia y atención al usuario, convirtiéndose en un lugar ideal para recargar energías y continuar el trayecto.",
    "lat": 10.771886,
    "lng": -75.210806,
    "image": "assets/images/puntos/punto-apoyo-tubara.webp",
    "location": "Tubará, Atlántico (Vía al Mar, PR 54+000).",
    "hours": "EDS 24/7 · Market de 6:00 a.m. a 9:00 p.m.",
    "price": "Acceso libre (consumo según servicio).",
    "tags": [
      "Parador turístico",
      "Estación de servicio",
      "Infraestructura",
      "Corredor Vial",
      "UF3",
      "Ruta 90A01",
      "PR 54+000"
    ]
  },
  {
    "id": 155,
    "category": "paradores",
    "categories": [
      "paradores",
      "infraestructura"
    ],
    "title": "Punto de Apoyo al Viajero Cartagena (PR 12+500)",
    "description": "Punto de apoyo para los viajeros ubicado a un lado de la Vía al Mar donde pueden realizar una parada cómoda y segura durante su recorrido. Ofrece servicios básicos para facilitar el viaje, incluyendo espacios de descanso, opciones de alimentación, productos de conveniencia y atención al usuario, convirtiéndose en un lugar ideal para recargar energías y continuar el trayecto.",
    "lat": 10.535122,
    "lng": -75.460222,
    "image": "assets/images/puntos/punto-apoyo-cartagena.webp",
    "location": "Cartagena, Bolívar (Vía al Mar, PR 12+500).",
    "hours": "24/7",
    "price": "Acceso libre (consumo según servicio).",
    "tags": [
      "Parador turístico",
      "Infraestructura",
      "Corredor Vial",
      "UF3",
      "Ruta 90A01",
      "PR 12+500"
    ]
  },
  {
    "id": 156,
    "category": "paradores",
    "categories": [
      "paradores",
      "infraestructura",
      "cultura"
    ],
    "title": "Parador Turístico Artesanal Santa Catalina (PR 47+000)",
    "description": "Parador turístico artesanal ubicado a un lado de la Vía al Mar en el municipio de Santa Catalina. Punto de parada estratégicamente dispuesto sobre el corredor vial para que los viajeros descansen, conozcan muestras artesanales y gastronómicas de la región y disfruten del recorrido costero con seguridad.",
    "lat": 10.740611,
    "lng": -75.259158,
    "image": "assets/images/puntos/parador-artesanal-santa-catalina.webp",
    "location": "Santa Catalina, Bolívar (Vía al Mar, PR 47+000).",
    "hours": "24/7",
    "price": "Acceso libre.",
    "tags": [
      "Parador turístico",
      "Artesanías",
      "Infraestructura",
      "Corredor Vial",
      "UF3",
      "Ruta 90A02",
      "PR 47+000"
    ]
  },
  {
    "id": 157,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "ecoturismo",
      "aves",
      "gastronomía"
    ],
    "title": "Corporación Arroyo Grande Tours (Arroyo Grande)",
    "description": "En el corregimiento de Arroyo Grande, en la zona rural de Cartagena, mujeres y hombres de la comunidad que se formaron juntos en un curso del SENA crearon esta operadora de turismo rural. Su experiencia gira en torno a la ciénaga de Las Ventas y a los lugares ancestrales del pueblo: las ciénagas del Medio y Rojas, la plaza y la iglesia. Se recorre en bicicleta, se navega en canoa y se termina en la mesa, con la cocina y los dulces típicos del corregimiento. Productos y servicios: Bienvenida con cóctel y reseña histórica del corregimiento. Bici-tour hasta la ciénaga de Las Ventas y paseo en canoa. Pesca ancestral, avistamiento de aves y mirador. Gastronomía ancestral, presentación típica y dulces tradicionales.",
    "lat": 10.656264,
    "lng": -75.34799,
    "image": "assets/images/puntos/arroyo-grande-tours-1.webp",
    "location": "Cartagena, Bolívar (Corregimiento Arroyo Grande).",
    "hours": "Con reserva previa: fines de semana, festividades y temporada alta. Consultar disponibilidad con la organización.",
    "price": "Consultar según recorrido.",
    "tags": [
      "Bici-tour y paseo en canoa",
      "Pesca ancestral",
      "Avistamiento de aves",
      "Gastronomía ancestral y dulces tradicionales",
      "Turismo comunitario"
    ]
  },
  {
    "id": 158,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "playas",
      "aves"
    ],
    "title": "Asociación Cultura y Turismo Alternativo Playa Bella",
    "description": "A 30 minutos de Cartagena, en Arroyo de Piedra, pescadores y campesinos nativos se unieron para cuidar el territorio que sostiene a sus familias: el manglar, la laguna, los morros y la playa. Proponen un ecoturismo al aire libre, en un paisaje rico en pescado, camarones y cangrejos, con la vista de los morros, las montañas y las cangrejeras. Productos y servicios: Ecoturismo y turismo rural al aire libre. Avistamiento de aves y peces en la laguna. Visita al mirador, la cantera, la playa y las cangrejeras. Gastronomía, cultura, deporte y alojamiento.",
    "lat": 10.608251,
    "lng": -75.447242,
    "image": "assets/images/puntos/playa-bella-1.webp",
    "location": "Cartagena, Bolívar (Corregimiento Arroyo de Piedra).",
    "hours": "Todo el año, con reserva previa.",
    "price": "Consultar con la organización.",
    "tags": [
      "Ecoturismo y turismo rural",
      "Avistamiento de aves y peces",
      "Visita al mirador, playa y cangrejeras",
      "Gastronomía, cultura y alojamiento"
    ]
  },
  {
    "id": 159,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "ecoturismo",
      "aves"
    ],
    "title": "Consejo Comunitario de Villa Gloria",
    "description": "En la vereda Villa Gloria, al fondo del corregimiento de La Boquilla, la comunidad vive entre el mar y la ciénaga de Juan Polo. Un grupo de mujeres del Consejo Comunitario, junto con la asociación de pescadores, guía recorridos en canoa por el manglar y trabaja en su restauración con un vivero propio. No es el tour habitual: el visitante comparte la vida cotidiana de la comunidad. Productos y servicios: Tour en canoa por la ciénaga de Juan Polo. Restauración y siembra de mangle; visita al vivero. Avistamiento de aves. Caminata por el camino ancestral y la playa.",
    "lat": 10.49598,
    "lng": -75.496367,
    "image": "assets/images/puntos/villa-gloria-1.webp",
    "location": "Cartagena, Bolívar (Vereda Villa Gloria, La Boquilla).",
    "hours": "Todo el año; recorridos de 3 a 4 horas. Consultar horario con la organización.",
    "price": "Consultar con la organización.",
    "tags": [
      "Tour en canoa por ciénaga de Juan Polo",
      "Restauración y siembra de mangle",
      "Avistamiento de aves",
      "Caminata por camino ancestral y playa"
    ]
  },
  {
    "id": 160,
    "eventMonth": 10,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "eventos",
      "cultura"
    ],
    "title": "Fundación Cultural La Tierra del Cóndor",
    "description": "Juan de Acosta es tierra con corazón vallenato. La Fundación Cultural La Tierra del Cóndor organiza cada noviembre el Festival Vallenato Cóndor Legendario, tres días de música en homenaje a la canción «El cóndor legendario», de Ángel Alfonso Molino, hijo del municipio. En 2026 llega a su versión 27 y sigue abriendo espacio a los jóvenes que heredan el folclor. Productos y servicios: Festival Vallenato Cóndor Legendario (tres días en noviembre). Concursos de música vallenata. Nuevos talentos del folclor. Recorrido por el pueblo de Juan de Acosta.",
    "lat": 10.830173,
    "lng": -75.031777,
    "image": "assets/images/puntos/tierra-del-condor-1.webp",
    "location": "Juan de Acosta, Atlántico.",
    "hours": "Tres días en noviembre (fechas por confirmar cada año).",
    "price": "Consultar programación del festival.",
    "tags": [
      "Festival Vallenato Cóndor Legendario",
      "Concursos de música vallenata",
      "Nuevos talentos del folclor",
      "Recorrido por Juan de Acosta"
    ]
  },
  {
    "id": 161,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "cultura"
    ],
    "title": "Fundación Puerto Colombia",
    "description": "Junto al muelle, la antigua estación del ferrocarril de Puerto Colombia, inaugurada en 1871 como parte del segundo ferrocarril del país, es hoy un centro de memoria cultural e histórica. Desde allí la Fundación Puerto Colombia cuenta la historia del municipio, ligada a la modernidad y a la migración, prepara la apertura del Museo de la Memoria y mantiene una programación permanente de arte. Productos y servicios: Recorridos históricos por la estación del ferrocarril. Exposiciones de arte y artesanías. Talleres de artes. Encuentros comunitarios y eventos culturales.",
    "lat": 10.988184,
    "lng": -74.959125,
    "image": "assets/images/puntos/fundacion-puerto-colombia-1.webp",
    "location": "Puerto Colombia, Atlántico.",
    "hours": "Lunes a domingo.",
    "price": "Acceso gratuito / Consultar talleres.",
    "tags": [
      "Recorridos históricos estación del ferrocarril",
      "Exposiciones de arte y artesanías",
      "Talleres de artes",
      "Encuentros comunitarios y eventos culturales"
    ]
  },
  {
    "id": 162,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "cultura",
      "gastronomía"
    ],
    "title": "ASOCODERPI – Asociación Comité para el Desarrollo y Reconstrucción de Piojó",
    "description": "Durante años, los pozos de agua de manantial abastecieron a Piojó, el pueblo más alto del Atlántico. ASOCODERPI quiere salvaguardarlos y darles un nuevo uso social como circuito turístico cultural por el casco urbano, con guía profesional, la cocina de las matronas, artesanías locales y el clima fresco del pueblo. Productos y servicios: Recorrido cultural por los pozos artesanales de Piojó. Guía profesional certificado. Gastronomía de matronas y artesanías locales. Vistas y tranquilidad del pueblo.",
    "lat": 10.748094,
    "lng": -75.108008,
    "image": "assets/images/puntos/asocoderpi-1.webp",
    "location": "Piojó, Atlántico.",
    "hours": "Todo el año; recorridos de medio día. Consultar horario con la organización.",
    "price": "Consultar con la organización.",
    "tags": [
      "Recorrido cultural por pozos artesanales",
      "Guía profesional certificado",
      "Gastronomía de matronas y artesanías locales",
      "Vistas y tranquilidad del pueblo"
    ]
  },
  {
    "id": 163,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía"
    ],
    "title": "Asociación Delicias de Chorrera",
    "description": "En Chorrera, corregimiento de Juan de Acosta, la yuca es uno de los cultivos que identifican a la comunidad. Hace ocho años nació aquí una asociación para dar empleo a los agricultores: hoy elabora rosquitas de almidón de yuca y queso, artesanales, 100 % naturales y sin gluten, que se venden en la región Caribe y en otras ciudades del país. El visitante conoce la planta y participa en la elaboración. Productos y servicios: Visita a la planta productora. Elaborar, hornear, pesar y empacar rosquitas. Rosquitas naturales y picantes recién horneadas. Rosquitas personalizadas para bodas, cumpleaños y eventos.",
    "lat": 10.799934,
    "lng": -75.011237,
    "image": "assets/images/puntos/delicias-de-chorrera-1.webp",
    "location": "Juan de Acosta, Atlántico (Corregimiento de Chorrera).",
    "hours": "Todo el año; visitas de menos de 1 hora para grupos de hasta 6 personas. Consultar horario con la organización.",
    "price": "Según producto o taller.",
    "tags": [
      "Visita a la planta productora",
      "Elaboración de rosquitas de yuca y queso",
      "Rosquitas naturales y picantes recién horneadas",
      "Turismo comunitario"
    ]
  },
  {
    "id": 164,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "gastronomía"
    ],
    "title": "ASOMUPENLO (Santa Catalina)",
    "description": "En Santa Catalina, esta asociación comunitaria ofrece a los visitantes la comida típica de la región, preparada y servida por la propia comunidad, con el buen trato como su principal garantía. Recibe a familias y grupos grandes. Productos y servicios: Platos típicos de la cocina de la región. Atención para grupos (hasta 150 personas) y familias.",
    "lat": 10.605006,
    "lng": -75.288508,
    "image": "assets/images/puntos/asomupenlo-1.webp",
    "location": "Santa Catalina, Bolívar.",
    "hours": "Todo el año, fines de semana. Consultar horario con la organización.",
    "price": "Según plato o menú para grupos.",
    "tags": [
      "Platos típicos de la cocina de la región",
      "Atención para grupos y familias",
      "Turismo comunitario"
    ]
  },
  {
    "id": 165,
    "category": "comunitario",
    "categories": [
      "comunitario",
      "cultura"
    ],
    "title": "Fundación Pueblo Santo – Centro Holístico",
    "description": "Sobre la Vía al Mar, en Tubará, con vista al mar, a la laguna de Balboa y a Puerto Colombia, Pueblo Santo (Aaramko Jor) honra la memoria de los pueblos mokaná. Desde 2014 es un centro holístico y artístico: un sitio para el silencio, libre de alcohol y drogas, con talleres de arte y cultura ancestral, meditación, retiros, comida vegetariana y hospedaje. Cada agosto recibe el Festival de Música Medicina del Caribe. Productos y servicios: Retiros, meditación y talleres de bienestar. Exposición permanente de arte, escultura y muralismo. Talleres de arte y artesanía. Comida vegetariana y hospedaje. Festival de Música Medicina del Caribe.",
    "lat": 10.9685,
    "lng": -74.993834,
    "image": "assets/images/puntos/pueblo-santo-1.webp",
    "location": "Tubará, Atlántico (Vía al Mar).",
    "hours": "Todo el año, con reserva; fines de semana y fechas especiales.",
    "price": "Consultar talleres, hospedaje y retiros.",
    "tags": [
      "Retiros, meditación y talleres de bienestar",
      "Exposición permanente de arte y muralismo",
      "Talleres de arte y artesanía",
      "Comida vegetariana y hospedaje",
      "Festival de Música Medicina del Caribe"
    ]
  },
  {
    "id": 166,
    "category": "otros",
    "categories": [
      "otros"
    ],
    "icon": "🚌",
    "title": "Terminal Metropolitana de Transportes de Barranquilla",
    "description": "Es la terminal de buses intermunicipales e interdepartamentales del área metropolitana de Barranquilla. Queda en Soledad, a unos 6 km del centro de la ciudad, y es la puerta de llegada por carretera para quienes vienen a recorrer la Ruta Costera desde el interior del país o desde Cartagena. Desde aquí salen buses hacia Cartagena, Santa Marta, Valledupar, Sincelejo, Montería, Medellín y Bogotá, entre otras ciudades. Servicios: Taquillas de más de diez empresas autorizadas y compra de tiquetes en línea. Parqueadero público con vigilancia, estación de taxis, guarda equipaje, encomiendas, restaurantes, baños, cajeros, punto de carga y zona de coworking. Contacto: +57 316 017 8026 · www.ttbaq.com.co",
    "lat": 10.908901,
    "lng": -74.793443,
    "image": "assets/images/puntos/terminal-barranquilla-1.webp",
    "location": "Carrera 14 No. 54-186, Soledad, Atlántico.",
    "hours": "Salidas según cada empresa. Atención al ciudadano: lun–vie, 8:00 a.m. – 12:00 m. y 1:00 p.m. – 5:30 p.m.",
    "price": "Acceso gratuito (tiquetes según destino).",
    "tags": [
      "Terminal de transportes",
      "Buses interdepartamentales",
      "Taquillas y tiquetes en línea",
      "Parqueadero y taxis",
      "Coworking y servicios"
    ]
  },
  {
    "id": 167,
    "category": "otros",
    "categories": [
      "otros"
    ],
    "icon": "🚌",
    "title": "Terminal de Transportes de Cartagena",
    "description": "Es la terminal principal de buses de Cartagena. Funciona desde 1994 sobre la carretera La Cordialidad, en el barrio El Pozón, y conecta a la ciudad con municipios y departamentos de la región y del resto del país. Para el viajero que llega a Cartagena por carretera es el punto de partida hacia la ciudad y hacia el norte de la Ruta Costera. Servicios: Taquillas de las empresas de transporte, puesto de información turística y de horarios, hotel con habitaciones con aire acondicionado, restaurantes y salas de espera, baños, cajeros, wifi gratuito, guarda equipaje, encomiendas y estación de taxis y buses. Contacto: Tel. 605 663 0454 · WhatsApp 320 572 1282 · www.terminaldecartagena.com",
    "lat": 10.401704,
    "lng": -75.459455,
    "image": "assets/images/puntos/terminal-cartagena-1.webp",
    "location": "Carretera La Cordialidad, Diag. 56 No. 57-236, El Pozón, Cartagena, Bolívar.",
    "hours": "Abierta 24 horas (taxis, buses, cajeros y vigilancia). Atención al usuario: lun–vie, 7:00 a.m. – 12:00 m. y 1:00 p.m. – 5:30 p.m.",
    "price": "Acceso gratuito (tiquetes según destino).",
    "tags": [
      "Terminal de transportes",
      "Información turística",
      "Wifi gratuito",
      "Hotel y restaurantes",
      "Estación de taxis y buses"
    ]
  },
  {
    "id": 168,
    "category": "otros",
    "categories": [
      "otros"
    ],
    "icon": "🚌",
    "title": "Terminal del Norte (Terminal Satélite Serena del Mar)",
    "description": "Es la sede alterna de la Terminal de Transportes de Cartagena, en la zona norte de la ciudad, a la entrada de Tierrabaja (Serena del Mar). Abrió en diciembre de 2020 y opera con despachos regulares desde noviembre de 2022. Atiende sobre todo los viajes por la Vía al Mar, por lo que es la terminal más cercana al corredor de la Ruta Costera: desde aquí salen buses hacia Barranquilla y Santa Marta. Se llega en vehículo particular o en la ruta C017 de Transcaribe, que pasa por La Boquilla y Manzanillo del Mar. Servicios: Despachos de empresas interdepartamentales como Expreso Brasilia, Berlinas, Exalpa, Expreso del Sol, Concorde y Rápido El Carmen hacia Barranquilla y Santa Marta, por la Vía al Mar y por La Cordialidad. Contacto: Tel. 605 663 0454 · WhatsApp 320 572 1282 · www.terminaldecartagena.com/terminal-norte",
    "lat": 10.492033,
    "lng": -75.477741,
    "image": "assets/images/puntos/terminal-del-norte-1.webp",
    "location": "Zona Norte, entrada a Tierrabaja (Serena del Mar), Cartagena, Bolívar.",
    "hours": "Salidas según el horario de cada empresa.",
    "price": "Acceso gratuito (tiquetes según destino).",
    "tags": [
      "Terminal satélite",
      "Vía al Mar",
      "Ruta C017 Transcaribe",
      "Buses hacia Barranquilla y Santa Marta"
    ]
  },
  {
    "id": 169,
    "category": "playas",
    "categories": [
      "playas",
      "ecoturismo",
      "gastronomía"
    ],
    "title": "Gran Malecón del Mar (primer tramo: Playa Azul – Crespo)",
    "description": "En la zona norte de Cartagena, el Gran Malecón del Mar devuelve a la ciudad su encuentro con el Caribe. Su primer tramo, de dos kilómetros, va desde Playa Azul, en La Boquilla, hasta el Parque Lineal de Crespo, junto al aeropuerto, y fue inaugurado por la Alcaldía de Cartagena el 30 de octubre de 2026. Es un paseo para caminar, trotar o pedalear frente al mar, con plazoletas, playa y atardeceres, y con la cocina de las matronas de La Boquilla en el restaurante La Matrona. La obra seguirá creciendo hacia El Cabrero, el Centro Histórico y Bocagrande. Servicios: Sendero peatonal y ciclorruta frente al mar, plazoletas, zona de calistenia y zona de mascotas. Playa con salvavidas, duchas y baños públicos. Chiringuitos, locales y quioscos de comida y bebida, entre ellos el restaurante La Matrona. Parqueadero en Playa Azul (180 cupos), punto de información y área de primeros auxilios. Agenda gratuita de deporte, bienestar y cultura: yoga, rumba aeróbica, rodadas nocturnas, cine al aire libre y música en vivo al atardecer. Sitio oficial: granmalecondelmarctg.com · Instagram: @granmalecondelmarctg",
    "lat": 10.457841,
    "lng": -75.509718,
    "image": "assets/images/puntos/gran-malecon-del-mar-1.webp",
    "location": "Playa Azul (La Boquilla) – Parque Lineal de Crespo, Cartagena, Bolívar.",
    "hours": "Todos los días, de 5:00 a.m. a 10:00 p.m. (No fumar, alcohol ni drones; mascotas con correa).",
    "price": "Gratuito (restaurantes, locales y parqueadero con costo aparte).",
    "tags": [
      "Sendero peatonal y ciclorruta",
      "Playa con salvavidas",
      "Restaurante La Matrona",
      "Zona de calistenia y mascotas",
      "Agenda deportiva y cultural",
      "Atardeceres frente al mar"
    ]
  }
];

const rutasExistentes = [
  {
    "id": "RE-002",
    "categoria": "Cultural",
    "nombre": "Ruta de la Cumbia y las Músicas del Caribe",
    "departamentos": "Magdalena, Bolívar, Sucre, Atlántico",
    "ubicacion": "El Banco, San Jacinto, Ovejas, Soledad, Barranquilla (entre otros)",
    "puntosDestacados": "Festivales musicales, danzas tradicionales, encuentros culturales, cuna de la cumbia y el vallenato",
    "tipoTurismo": "Cultural, Patrimonio Inmaterial",
    "webRedes": "https://colombiavisible.com/ruta-de-la-cumbia-y-otras-musicas-del-caribe/",
    "observaciones": "Ruta temática musical. Identificar fechas de festivales clave y mapear la secuencia lógica del recorrido por temporada.",
    "descripcion": "Los tambores marcan el camino. Esta ruta sigue el rastro sonoro de la cumbia desde las orillas del río Magdalena hasta los patios donde nació el porro y la gaita. Festivales que transforman pueblos enteros, danzas que llevan siglos contando lo que las palabras no alcanzan, y comunidades que guardan en su memoria el ritmo fundacional del Caribe.",
    "imagen": "assets/images/puntos/Ruta_de_la_Cumbia.webp",
    "pointsIds": [
      13,
      30,
      42,
      48,
      49,
      61
    ]
  },
  {
    "id": "RE-003",
    "categoria": "Artesanal",
    "nombre": "Ruta Artesanal del Atlántico",
    "departamentos": "Atlántico",
    "ubicacion": "Galapa, Usiacurú",
    "puntosDestacados": "Talleres artesanales, máscaras de carnaval, artesanías en palma de iraca, tradición oral",
    "tipoTurismo": "Cultural, Artesanal, Comunitario",
    "webRedes": "https://www.visitatlantico.com/ruta23",
    "observaciones": "Dos municipios con vocación artesanal consolidada. Verificar si hay operador turístico que integre ambos destinos o si funcionan por separado.",
    "descripcion": "Dos pueblos, dos oficios, una misma raíz creadora. En Galapa las manos dan forma a las máscaras que cada año protagonizan el carnaval: animales fantásticos, diablos y figuras que nacen del ingenio colectivo. En Usiacurú la palma de iraca se transforma en hamacas, sombreros y cestería fina, herencia de un saber que pasa de generación en generación entre patios y talleres abiertos al visitante.",
    "imagen": "assets/images/puntos/ruta_artesanal_atlantico.webp",
    "pointsIds": [
      14,
      16,
      39,
      45,
      46,
      51
    ]
  },
  {
    "id": "RE-005",
    "categoria": "Cultural",
    "nombre": "Ruta Cultural del Atlántico",
    "departamentos": "Atlántico",
    "ubicacion": "Barranquilla y alrededores",
    "puntosDestacados": "Carnaval de Barranquilla, museos, patrimonio cultural urbano, gastronomía local",
    "tipoTurismo": "Cultural, Patrimonio, Gastronómico",
    "webRedes": "https://colombiaartesanal.com.co/rutas/atlantico/",
    "observaciones": "Ruta centrada en Barranquilla. Incluye patrimonio UNESCO (Carnaval). Mapear museos, recorridos urbanos y experiencias gastronómicas disponibles.",
    "descripcion": "Barranquilla no se entiende sin su carnaval, pero su riqueza cultural va mucho más allá de los cuatro días de fiesta. Museos que guardan la memoria industrial y artística de la ciudad, barrios con arquitectura republicana que resiste el tiempo, y una escena gastronómica donde la butifarra, el arroz de lisa y el bollo limpio cuentan tanto de la identidad local como cualquier monumento. Una ciudad que se vive caminando.",
    "imagen": "assets/images/puntos/ruta_cultural_atlantico.webp",
    "pointsIds": [
      6,
      9,
      19,
      20,
      21,
      22,
      30,
      41,
      44
    ]
  }
];
