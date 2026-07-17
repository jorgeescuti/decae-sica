const planets = [

{
nombre:"Mercurio",
tipo:"Planeta rocoso",
temperatura:{
min:-170,
max:430
},
presion:0,
agua:0,
radiacion:95,
atmosfera:5,
descripcion:"Planeta más cercano al Sol. Posee temperaturas extremas y casi ausencia de atmósfera.",
limitante:"Temperatura extrema y ausencia de atmósfera",
referencias:{
nasa:"https://solarsystem.nasa.gov/planets/mercury/overview/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Venus",
tipo:"Planeta rocoso",
temperatura:{
min:430,
max:470
},
presion:92,
agua:0,
radiacion:70,
atmosfera:20,
descripcion:"Planeta con una atmósfera densa de dióxido de carbono y fuerte efecto invernadero.",
limitante:"Temperatura y presión extrema",
referencias:{
nasa:"https://solarsystem.nasa.gov/planets/venus/overview/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Tierra",
tipo:"Planeta rocoso",
temperatura:{
min:-10,
max:50
},
presion:100,
agua:100,
radiacion:100,
atmosfera:100,
descripcion:"Único planeta conocido con vida confirmada y abundante agua líquida superficial.",
limitante:"Ninguna conocida",
referencias:{
nasa:"https://solarsystem.nasa.gov/planets/earth/overview/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Marte",
tipo:"Planeta rocoso",
temperatura:{
min:-120,
max:20
},
presion:1,
agua:40,
radiacion:25,
atmosfera:10,
descripcion:"Posee hielo de agua, minerales hidratados y evidencia de antiguos ambientes habitables.",
limitante:"Baja presión atmosférica y radiación",
referencias:{
nasa:"https://mars.nasa.gov/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Luna",
tipo:"Satélite natural terrestre",
temperatura:{
min:-170,
max:120
},
presion:0,
agua:20,
radiacion:20,
atmosfera:5,
descripcion:"Satélite sin atmósfera significativa. Posee hielo de agua en regiones polares.",
limitante:"Vacío, radiación y ausencia de atmósfera",
referencias:{
nasa:"https://solarsystem.nasa.gov/moons/earths-moon/overview/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Europa",
tipo:"Luna de Júpiter",
temperatura:{
min:-220,
max:-140
},
presion:0,
agua:95,
radiacion:15,
atmosfera:10,
descripcion:"Uno de los lugares más prometedores para buscar ambientes habitables fuera de la Tierra. Posee océano interno.",
limitante:"Radiación superficial y ausencia de atmósfera",
referencias:{
nasa:"https://science.nasa.gov/jupiter/moons/europa/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Encélado",
tipo:"Luna de Saturno",
temperatura:{
min:-240,
max:-180
},
presion:0,
agua:90,
radiacion:60,
atmosfera:20,
descripcion:"Expulsa géiseres de agua y moléculas orgánicas desde un océano bajo el hielo.",
limitante:"Temperatura superficial extrema",
referencias:{
nasa:"https://science.nasa.gov/saturn/moons/enceladus/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Titán",
tipo:"Luna de Saturno",
temperatura:{
min:-200,
max:-150
},
presion:150,
agua:20,
radiacion:70,
atmosfera:90,
descripcion:"Posee una atmósfera densa rica en nitrógeno y lagos de hidrocarburos líquidos.",
limitante:"Ausencia de agua líquida superficial",
referencias:{
nasa:"https://science.nasa.gov/saturn/moons/titan/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Ganímedes",
tipo:"Luna de Júpiter",
temperatura:{
min:-200,
max:-110
},
presion:0,
agua:80,
radiacion:40,
atmosfera:10,
descripcion:"Mayor luna del Sistema Solar. Existen evidencias de un océano interno.",
limitante:"Baja temperatura y atmósfera tenue",
referencias:{
nasa:"https://science.nasa.gov/jupiter/moons/ganymede/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Calisto",
tipo:"Luna de Júpiter",
temperatura:{
min:-200,
max:-100
},
presion:0,
agua:70,
radiacion:70,
atmosfera:10,
descripcion:"Mundo helado con posible océano subterráneo.",
limitante:"Baja energía disponible",
referencias:{
nasa:"https://science.nasa.gov/jupiter/moons/callisto/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"Tritón",
tipo:"Luna de Neptuno",
temperatura:{
min:-240,
max:-200
},
presion:0,
agua:60,
radiacion:80,
atmosfera:20,
descripcion:"Satélite helado con actividad geológica y presencia de nitrógeno congelado.",
limitante:"Temperaturas extremadamente bajas",
referencias:{
nasa:"https://science.nasa.gov/neptune/moons/triton/",
eyes:"https://eyes.nasa.gov/apps/solar-system/"
}
},


{
nombre:"TRAPPIST-1e",
tipo:"Exoplaneta rocoso",
temperatura:{
min:-40,
max:30
},
presion:60,
agua:80,
radiacion:70,
atmosfera:60,
descripcion:"Exoplaneta rocoso ubicado en la zona habitable de su estrella.",
limitante:"Atmósfera desconocida",
referencias:{
nasa:"https://exoplanets.nasa.gov/exoplanet-catalog/5789/trappist-1-e/",
eyes:"https://eyes.nasa.gov/apps/exo/"
}
},


{
nombre:"Proxima Centauri b",
tipo:"Exoplaneta rocoso",
temperatura:{
min:-40,
max:20
},
presion:50,
agua:70,
radiacion:30,
atmosfera:50,
descripcion:"Exoplaneta cercano al Sistema Solar con posible composición rocosa.",
limitante:"Radiación estelar y atmósfera incierta",
referencias:{
nasa:"https://exoplanets.nasa.gov/exoplanet-catalog/2097/proxima-centauri-b/",
eyes:"https://eyes.nasa.gov/apps/exo/"
}
},


{
nombre:"Kepler-452b",
tipo:"Exoplaneta candidato tipo Tierra",
temperatura:{
min:-20,
max:40
},
presion:70,
agua:60,
radiacion:70,
atmosfera:60,
descripcion:"Exoplaneta descubierto por Kepler, ubicado en la zona habitable de su estrella.",
limitante:"Datos atmosféricos insuficientes",
referencias:{
nasa:"https://exoplanets.nasa.gov/exoplanet-catalog/1933/kepler-452-b/",
eyes:"https://eyes.nasa.gov/apps/exo/"
}
},


{
nombre:"55 Cancri e",
tipo:"Exoplaneta rocoso extremo",
temperatura:{
min:1500,
max:2400
},
presion:80,
agua:0,
radiacion:90,
atmosfera:40,
descripcion:"Super-Tierra extremadamente cercana a su estrella. Posee temperaturas muy elevadas y probablemente océanos de magma.",
limitante:"Temperatura extrema y radiación estelar",
referencias:{
nasa:"https://exoplanets.nasa.gov/exoplanet-catalog/399/55-cancri-e/",
eyes:"https://eyes.nasa.gov/apps/exo/"
}
}

];