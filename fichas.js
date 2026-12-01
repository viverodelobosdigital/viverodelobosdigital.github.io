/* Fichas técnicas de especies — Vivero de Lobos
   Estructura según "Especificaciones Ficha Producto Especie.md".
   La clave es el nombre científico tal como figura en data.js (sin el nombre común entre paréntesis).
   BORRADOR: salvo Liquidambar (tomada de la ficha ejemplo), los datos son una primera carga
   que tiene que validar el equipo técnico del vivero antes de publicarse.

   nc nombre común · d descripción corta · dl descripción larga
   h altura adulta [mín,máx] m · cp diámetro de copa [mín,máx] m · fc forma de copa · fo follaje
   cr crecimiento · ex exposición · ri riego · he heladas · tm temperatura mínima · ra sistema radicular
   su suelo · to tolerancias · fe época de floración · fv vistosidad · co color otoñal · es época de esplendor
   ve aptitud para vereda · us usos · fm formato · cl clases de tamaño
   z zona de rusticidad (USDA) · rf referencias extra (códigos de REFS en index.html; el resto se deduce de los usos) */
window.FICHAS={
"Liquidambar styraciflua":{nc:"Liquidámbar",d:"Rey del otoño por su follaje multicolor; pide suelo fresco y espacio para su raíz.",
 dl:"El liquidámbar es uno de los árboles caducifolios más valorados por su espectacular cambio de color otoñal, que va del amarillo al rojo bordó pasando por el naranja, muchas veces conviviendo varios tonos en el mismo ejemplar. De porte alto y copa piramidal a redondeada, necesita suelo profundo, fresco y algo ácido para desarrollarse sin problemas; en suelos calcáreos puede sufrir clorosis. Es ideal como punto focal en parques y jardines grandes, o en alineaciones con espacio suficiente para su sistema radicular.",
 h:[12,20],cp:[8,12],fc:"Piramidal a redondeada",fo:"Caducifolio",cr:"Medio",ex:"Sol pleno",ri:"Medio-alto",he:"Alta",tm:"-15 ºC / -12 ºC",ra:"Media-fuerte, superficial",
 su:"Profundo, fresco, algo ácido",to:"Sensible a clorosis en suelo calcáreo",fe:"Primavera",fv:"Poco vistosa",co:"Multicolor",es:"Otoño",
 ve:"Con reparos · vereda ancha",us:["Parque","Alineación","Punto focal de otoño"],z:"5",rf:"so ph",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Jacaranda mimosifolia":{nc:"Jacarandá",d:"El árbol que tiñe de azul violáceo la primavera; de copa abierta y sombra liviana.",
 dl:"Nativo del noroeste argentino, el jacarandá es uno de los árboles de flor más queridos del país. En noviembre se cubre de flores azul violáceas antes de completar el follaje, y suele repetir una floración más leve a fines del verano. Su follaje fino da una sombra tamizada. Los ejemplares jóvenes son sensibles a las heladas fuertes, por eso conviene plantarlo en lugares reparados o elegir plantas de buen tamaño.",
 h:[8,15],cp:[6,10],fc:"Extendida",fo:"Semiperenne",cr:"Medio",ex:"Sol pleno",ri:"Medio",he:"Baja",tm:"-5 ºC / 0 ºC",ra:"Media, no agresiva",
 su:"Profundo, suelto y bien drenado",to:"Tolera sequías cortas una vez establecido; sensible a heladas fuertes de joven",fe:"Primavera (noviembre), con repetición a fines del verano",fv:"Muy vistosa, azul violácea",co:"Poco relevante",es:"Primavera",
 ve:"Apto",us:["Alineación","Vereda","Parque","Plaza / espacio público"],z:"9b",rf:"na so me",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Tipuana tipu":{nc:"Tipa",d:"Gran árbol de sombra, de crecimiento rápido y floración amarilla; necesita mucho espacio.",
 dl:"La tipa es un árbol nativo del noroeste, de gran porte y copa amplia y aparasolada, muy usado en avenidas y parques por la sombra que da. Florece en amarillo anaranjado a fines de la primavera. Crece rápido y es rústica, pero su raíz es fuerte y superficial: hay que darle distancia de veredas, cañerías y construcciones.",
 h:[15,25],cp:[12,20],fc:"Extendida",fo:"Semiperenne",cr:"Rápido",ex:"Sol pleno",ri:"Medio",he:"Media",tm:"-5 ºC / 0 ºC",ra:"Fuerte, superficial",
 su:"Profundo; se adapta a distintos tipos de suelo",to:"Tolera sequía moderada y ambiente urbano; sus ramas pueden quebrarse con vientos fuertes",fe:"Fines de primavera a comienzos del verano",fv:"Vistosa, amarilla",co:"Poco relevante",es:"Primavera–Verano",
 ve:"Con reparos · vereda ancha",us:["Parque","Alineación","Plaza / espacio público"],z:"9",rf:"na so po sq me",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Platanus acerifolia":{nc:"Plátano",d:"Clásico de avenidas y plazas: robusto, longevo y de sombra densa.",
 dl:"El plátano es uno de los árboles urbanos más usados del mundo por su resistencia a la poda, a la contaminación y a los suelos compactados. Tiene tronco de corteza que se desprende en placas, copa amplia y follaje que vira al amarillo ocre en otoño. Es de gran tamaño: conviene reservarlo para avenidas, bulevares, plazas y parques.",
 h:[20,30],cp:[12,18],fc:"Oval",fo:"Caducifolio",cr:"Rápido",ex:"Sol pleno",ri:"Medio",he:"Alta",tm:"-20 ºC / -15 ºC",ra:"Fuerte",
 su:"Profundo y fresco; muy adaptable",to:"Tolera poda intensa, contaminación y suelos compactados",fe:"Primavera",fv:"Poco vistosa",co:"Amarillo",es:"Verano–Otoño",
 ve:"Con reparos · vereda ancha",us:["Alineación","Parque","Plaza / espacio público"],z:"5",rf:"so po",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Quercus palustris":{nc:"Roble de los pantanos",d:"Roble de copa piramidal y otoño rojo intenso; prefiere suelos frescos y algo ácidos.",
 dl:"Es el roble de crecimiento más ágil y uno de los mejores árboles para color otoñal: su follaje pasa del verde brillante al rojo escarlata. De joven tiene copa piramidal muy ordenada, con ramas bajas que tienden a colgar. Tolera suelos húmedos e incluso encharcamientos temporarios, pero en suelos alcalinos puede mostrar clorosis.",
 h:[15,25],cp:[8,12],fc:"Piramidal",fo:"Caducifolio",cr:"Medio",ex:"Sol pleno",ri:"Medio-alto",he:"Alta",tm:"-20 ºC / -15 ºC",ra:"Media, superficial",
 su:"Fresco a húmedo, ácido a neutro",to:"Tolera encharcamiento temporario; sensible a clorosis en suelo alcalino",fe:"Primavera",fv:"Poco vistosa",co:"Rojo",es:"Otoño",
 ve:"Con reparos · vereda ancha",us:["Parque","Alineación","Punto focal de otoño","Plaza / espacio público"],z:"4",rf:"so an ph pa",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Lagerstroemia indica":{nc:"Crespón",d:"Árbol chico de floración larga en pleno verano, ideal para veredas y jardines pequeños.",
 dl:"El crespón reúne casi todo lo que se le pide a un árbol de vereda: tamaño contenido, raíz no agresiva, floración abundante en verano (rosa, fucsia, lila o blanco según la variedad), buen color otoñal y una corteza lisa muy decorativa en invierno. Necesita sol pleno para florecer bien; a la sombra florece poco y puede tener oídio.",
 h:[3,6],cp:[2,4],fc:"Redondeada",fo:"Caducifolio",cr:"Medio",ex:"Sol pleno",ri:"Medio",he:"Alta",tm:"-15 ºC / -12 ºC",ra:"Débil, no agresiva",
 su:"Fértil y bien drenado",to:"Tolera calor y sequías cortas; a la sombra es sensible a oídio",fe:"Verano",fv:"Muy vistosa; rosa, fucsia, lila o blanca",co:"Naranja",es:"Verano–Otoño",
 ve:"Apto",us:["Vereda","Jardín pequeño","Alineación","Maceta / contenedor"],z:"7",rf:"po sq me",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Tabebuia avellanedae":{nc:"Lapacho rosado",d:"Floración rosada sobre la rama desnuda a la salida del invierno; nativo y de raíz noble.",
 dl:"El lapacho rosado es un árbol nativo del norte argentino. A fines del invierno, antes de brotar, se cubre por completo de flores rosadas: es uno de los espectáculos más esperados del año. Tiene raíz profunda que no levanta veredas y madera muy dura. De joven conviene protegerlo de las heladas fuertes.",
 h:[8,15],cp:[6,10],fc:"Redondeada",fo:"Caducifolio",cr:"Medio",ex:"Sol pleno",ri:"Medio",he:"Media",tm:"-5 ºC / 0 ºC",ra:"Profunda, no agresiva",
 su:"Profundo y bien drenado",to:"Tolera sequías cortas; proteger de heladas fuertes los primeros años",fe:"Fines del invierno a comienzos de la primavera",fv:"Muy vistosa, rosada",co:"Poco relevante",es:"Invierno",
 ve:"Apto",us:["Alineación","Vereda","Parque","Plaza / espacio público"],z:"9b",rf:"na me sq",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Erythrina crista-galli":{nc:"Ceibo",d:"La flor nacional: racimos rojos de primavera a otoño, para suelos húmedos y bordes de agua.",
 dl:"El ceibo es un árbol nativo de las riberas del Litoral y del Río de la Plata. De porte bajo y tronco tortuoso, florece en racimos rojos desde octubre hasta el otoño y atrae picaflores. Es la mejor elección para sectores bajos, húmedos o que se anegan. Tiene ramas con aguijones y copa irregular.",
 h:[5,8],cp:[4,6],fc:"Irregular",fo:"Caducifolio",cr:"Medio",ex:"Sol pleno",ri:"Alto",he:"Media",tm:"-5 ºC / 0 ºC",ra:"Media",
 su:"Húmedo; admite suelos pesados y anegables",to:"Tolera anegamiento; las heladas fuertes queman las ramas pero rebrota",fe:"Primavera a otoño",fv:"Muy vistosa, roja",co:"Poco relevante",es:"Primavera–Verano",
 ve:"Con reparos · vereda ancha",us:["Borde de agua","Parque","Plaza / espacio público"],z:"8b",rf:"na an pa me",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Magnolia grandiflora":{nc:"Magnolia",d:"Perenne de hojas lustrosas y grandes flores blancas perfumadas; elegante todo el año.",
 dl:"La magnolia es un árbol de follaje perenne, verde oscuro y brillante, que desde fines de la primavera da flores blancas muy grandes y perfumadas. Crece despacio y forma una copa densa y ordenada, por lo que se usa como ejemplar aislado o punto focal. Prefiere suelos profundos, frescos y ricos en materia orgánica.",
 h:[10,18],cp:[6,10],fc:"Piramidal a redondeada",fo:"Perenne",cr:"Lento",ex:"Sol – Media sombra",ri:"Medio-alto",he:"Alta",tm:"-15 ºC / -12 ºC",ra:"Media, superficial",
 su:"Profundo, fresco, rico en materia orgánica y algo ácido",to:"Sensible a la sequía y al suelo calcáreo",fe:"Fines de primavera y verano",fv:"Muy vistosa, blanca y perfumada",co:"Poco relevante",es:"Todo el año",
 ve:"Con reparos · vereda ancha",us:["Parque","Plaza / espacio público"],z:"7",rf:"fp ph so",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Fraxinus americano":{nc:"Fresno americano",d:"Rústico, de crecimiento rápido y otoño amarillo: el clásico del arbolado de calles.",
 dl:"El fresno americano es de los árboles más plantados en calles y rutas de la región pampeana por su rusticidad y su crecimiento rápido. Se adapta a suelos pesados y húmedos, soporta el viento y el ambiente urbano, y en otoño vira a un amarillo muy parejo. Da sombra densa en verano y deja pasar el sol en invierno.",
 h:[12,18],cp:[8,12],fc:"Oval",fo:"Caducifolio",cr:"Rápido",ex:"Sol pleno",ri:"Medio",he:"Alta",tm:"< -20 ºC",ra:"Media-fuerte, superficial",
 su:"Muy adaptable; admite suelos pesados y húmedos",to:"Tolera viento, frío intenso y ambiente urbano",fe:"Primavera",fv:"Poco vistosa",co:"Amarillo",es:"Otoño",
 ve:"Apto",us:["Alineación","Vereda","Parque","Plaza / espacio público"],z:"3",rf:"so po vi an",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"},

"Acer palmatum":{nc:"Arce japonés",d:"Árbol pequeño de hojas finas y otoño rojo; para rincones reparados y media sombra.",
 dl:"El arce japonés es un árbol de porte chico y crecimiento lento, muy apreciado por la delicadeza de su follaje y por el rojo intenso que toma en otoño. Necesita un lugar reparado del sol fuerte de la tarde y de los vientos secos, con suelo fresco y bien drenado. Funciona muy bien en jardines pequeños, patios y macetas grandes.",
 h:[3,6],cp:[3,5],fc:"Redondeada",fo:"Caducifolio",cr:"Lento",ex:"Media sombra",ri:"Medio-alto",he:"Alta",tm:"-20 ºC / -15 ºC",ra:"Débil, superficial",
 su:"Fresco, bien drenado, algo ácido y rico en materia orgánica",to:"Sensible al sol fuerte de la tarde, a los vientos secos y al suelo calcáreo",fe:"Primavera",fv:"Poco vistosa",co:"Rojo",es:"Otoño",
 ve:"No apto",us:["Jardín pequeño","Maceta / contenedor","Punto focal de otoño"],z:"5b",rf:"ph",fm:"Árbol",cl:"Estándar · Semi-ejemplar"},

"Salix babylonica":{nc:"Sauce llorón",d:"Copa llorona inconfundible para orillas de lagunas y arroyos; crece rápido y pide agua.",
 dl:"El sauce llorón es el árbol clásico de los bordes de agua: sus ramas largas y péndulas llegan casi hasta el suelo. Crece muy rápido en suelos húmedos y tolera el anegamiento. Su raíz busca el agua con fuerza, así que hay que plantarlo lejos de cañerías, pozos y construcciones.",
 h:[8,12],cp:[8,12],fc:"Llorona",fo:"Caducifolio",cr:"Rápido",ex:"Sol pleno",ri:"Alto",he:"Alta",tm:"-20 ºC / -15 ºC",ra:"Invasiva/agresiva",
 su:"Húmedo; puede encharcarse",to:"Tolera anegamiento; madera quebradiza; no plantar cerca de cañerías ni construcciones",fe:"Fines del invierno",fv:"Poco vistosa",co:"Amarillo",es:"Primavera–Verano",
 ve:"No apto",us:["Borde de agua","Parque"],z:"6",rf:"an so me",fm:"Árbol",cl:"Estándar · Semi-ejemplar · Ejemplar"}
};
