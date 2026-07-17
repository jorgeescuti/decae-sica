const extremophiles=[

   /* ===================================
   TERMÓFILOS
   Organismos adaptados a altas temperaturas
=================================== */


{
nombre:"Thermus aquaticus",
tipo:"Bacteria termófila",
grupo:"Termófilo",
temperatura:{
min:50,
max:80
},
agua:90,
radiacion:40,
presion:50,
habitat:"Fuentes termales continentales",
uso:"Producción de Taq polimerasa utilizada en PCR",
descripcion:"Bacteria termófila aislada de fuentes termales. Sus enzimas funcionan a altas temperaturas.",
referencias:{
dsmz:"https://www.dsmz.de/collection/catalogue/details/culture/DSM-625",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=270",
bacdive:"https://bacdive.dsmz.de",
info:"https://es.wikipedia.org/wiki/Thermus_aquaticus"
}
},


{
nombre:"Pyrolobus fumarii",
tipo:"Arquea hipertermófila",
grupo:"Termófilo",
temperatura:{
min:90,
max:113
},
agua:90,
radiacion:30,
presion:70,
habitat:"Chimeneas hidrotermales submarinas",
uso:"Investigación sobre los límites térmicos de la vida",
descripcion:"Arquea capaz de crecer cerca del límite superior conocido de temperatura para organismos vivos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=186497",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Pyrolobus_fumarii"
}
},


{
nombre:"Sulfolobus acidocaldarius",
tipo:"Arquea termoacidófila",
grupo:"Termófilo",
temperatura:{
min:55,
max:85
},
agua:80,
radiacion:40,
presion:50,
habitat:"Fuentes volcánicas ácidas",
uso:"Estudio de enzimas resistentes y metabolismo extremo",
descripcion:"Organismo capaz de vivir con altas temperaturas y ambientes muy ácidos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=2287",
bacdive:"https://bacdive.dsmz.de",
info:"https://es.wikipedia.org/wiki/Sulfolobus"
}
},


{
nombre:"Aquifex aeolicus",
tipo:"Bacteria hipertermófila",
grupo:"Termófilo",
temperatura:{
min:65,
max:95
},
agua:90,
radiacion:30,
presion:70,
habitat:"Fuentes hidrotermales submarinas",
uso:"Estudios sobre evolución temprana de la vida",
descripcion:"Una de las bacterias conocidas capaces de sobrevivir a temperaturas muy elevadas.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=63363",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Aquifex_aeolicus"
}
},


{
nombre:"Thermococcus kodakarensis",
tipo:"Arquea hipertermófila",
grupo:"Termófilo",
temperatura:{
min:60,
max:100
},
agua:90,
radiacion:30,
presion:70,
habitat:"Ambientes marinos calientes",
uso:"Investigación de enzimas extremas y metabolismo anaeróbico",
descripcion:"Arquea marina adaptada a temperaturas cercanas a la ebullición del agua.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=69014",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Thermococcus_kodakarensis"
}
},


{
nombre:"Ferroplasma acidarmanus",
tipo:"Arquea termoacidófila",
grupo:"Termófilo",
temperatura:{
min:35,
max:55
},
agua:80,
radiacion:40,
presion:50,
habitat:"Drenajes ácidos de minas",
uso:"Biominería y estudio de ambientes extremos",
descripcion:"Organismo capaz de combinar resistencia a temperatura y acidez extrema.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Ferroplasma"
}
},



/* ===================================
   PSICRÓFILOS
   Organismos adaptados al frío extremo
=================================== */


{
nombre:"Colwellia psychrerythraea",
tipo:"Bacteria psicrófila",
grupo:"Psicrófilo",
temperatura:{
min:-20,
max:10
},
agua:90,
radiacion:40,
presion:50,
habitat:"Océanos polares y hielo marino",
uso:"Estudio de adaptación microbiana al frío extremo",
descripcion:"Puede crecer cerca del punto de congelación del agua.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=167879",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Colwellia_psychrerythraea"
}
},


{
nombre:"Psychromonas ingrahamii",
tipo:"Bacteria psicrófila extrema",
grupo:"Psicrófilo",
temperatura:{
min:-12,
max:10
},
agua:90,
radiacion:40,
presion:50,
habitat:"Hielo marino ártico",
uso:"Investigación sobre vida en ambientes congelados",
descripcion:"Una de las bacterias capaces de crecer a temperaturas más bajas conocidas.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Psychromonas"
}
},


{
nombre:"Planococcus halocryophilus",
tipo:"Bacteria psicrófila y halófila",
grupo:"Psicrófilo",
temperatura:{
min:-20,
max:25
},
agua:80,
radiacion:50,
presion:50,
habitat:"Permafrost ártico",
uso:"Modelo para estudiar supervivencia en Marte",
descripcion:"Combina resistencia al frío extremo y alta salinidad.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Planococcus_halocryophilus"
}
},


{
nombre:"Polaromonas vacuolata",
tipo:"Bacteria psicrófila",
grupo:"Psicrófilo",
temperatura:{
min:-5,
max:4
},
agua:90,
radiacion:40,
presion:50,
habitat:"Aguas oceánicas polares",
uso:"Estudios de metabolismo en frío",
descripcion:"Microorganismo adaptado a ambientes permanentemente fríos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Polaromonas"
}
},


{
nombre:"Methanogenium frigidum",
tipo:"Arquea psicrófila",
grupo:"Psicrófilo",
temperatura:{
min:-5,
max:18
},
agua:90,
radiacion:40,
presion:50,
habitat:"Lagos antárticos",
uso:"Estudio de producción de metano en ambientes fríos",
descripcion:"Arquea productora de metano adaptada a condiciones polares.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Methanogenium"
}
},


{
nombre:"Chryseobacterium greenlandensis",
tipo:"Bacteria psicrófila",
grupo:"Psicrófilo",
temperatura:{
min:-10,
max:20
},
agua:80,
radiacion:50,
presion:50,
habitat:"Hielo profundo de Groenlandia",
uso:"Investigación de microorganismos atrapados en hielo antiguo",
descripcion:"Aislada desde capas profundas de hielo glaciar.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Chryseobacterium"
}
},

/* ===================================
   HALÓFILOS
   Organismos adaptados a alta salinidad
=================================== */


{
nombre:"Haloferax volcanii",
tipo:"Arquea halófila",
grupo:"Halófilo",
temperatura:{
min:20,
max:50
},
agua:70,
radiacion:40,
presion:50,
habitat:"Salinas y lagos hipersalinos",
uso:"Modelo para estudiar adaptación celular a altas concentraciones de sal",
descripcion:"Arquea que requiere ambientes con alta concentración de sales para sobrevivir.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=2246",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Haloferax_volcanii"
}
},


{
nombre:"Halobacterium salinarum",
tipo:"Arquea halófila extrema",
grupo:"Halófilo",
temperatura:{
min:30,
max:45
},
agua:60,
radiacion:40,
presion:50,
habitat:"Lagos salinos y salinas naturales",
uso:"Investigación de proteínas adaptadas a condiciones extremas",
descripcion:"Necesita grandes concentraciones de sal para mantener su estructura celular.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=2242",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Halobacterium_salinarum"
}
},


{
nombre:"Haloarcula marismortui",
tipo:"Arquea halófila",
grupo:"Halófilo",
temperatura:{
min:25,
max:45
},
agua:60,
radiacion:40,
presion:50,
habitat:"Lagos salados y ambientes marinos hipersalinos",
uso:"Estudio de proteínas de arqueas",
descripcion:"Una de las arqueas halófilas más estudiadas en biología molecular.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Haloarcula_marismortui"
}
},


{
nombre:"Halorubrum lacusprofundi",
tipo:"Arquea halófila psicrófila",
grupo:"Halófilo",
temperatura:{
min:-5,
max:40
},
agua:70,
radiacion:50,
presion:50,
habitat:"Lago Deep Lake en la Antártida",
uso:"Modelo de adaptación a ambientes fríos y salinos",
descripcion:"Combina resistencia a bajas temperaturas con alta salinidad.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Halorubrum_lacusprofundi"
}
},


{
nombre:"Salinibacter ruber",
tipo:"Bacteria halófila extrema",
grupo:"Halófilo",
temperatura:{
min:20,
max:45
},
agua:60,
radiacion:40,
presion:50,
habitat:"Lagunas hipersalinas",
uso:"Estudio de adaptación bacteriana a altas sales",
descripcion:"Bacteria capaz de competir con arqueas en ambientes extremadamente salinos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Salinibacter_ruber"
}
},


{
nombre:"Natronomonas pharaonis",
tipo:"Arquea haloalcalófila",
grupo:"Halófilo",
temperatura:{
min:25,
max:45
},
agua:60,
radiacion:40,
presion:50,
habitat:"Lagos alcalinos hipersalinos",
uso:"Estudio de adaptación a salinidad y pH extremo",
descripcion:"Vive en ambientes con alta concentración de sales y pH elevado.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Natronomonas_pharaonis"
}
},



/* ===================================
   RADIÓFILOS
   Organismos resistentes a radiación extrema
=================================== */


{
nombre:"Deinococcus radiodurans",
tipo:"Bacteria radiorresistente",
grupo:"Radiófilo",
temperatura:{
min:-20,
max:50
},
agua:80,
radiacion:100,
presion:50,
habitat:"Suelos secos, ambientes irradiados y desérticos",
uso:"Investigación de reparación del ADN y supervivencia extrema",
descripcion:"Puede sobrevivir dosis de radiación miles de veces superiores a las toleradas por humanos.",
referencias:{
dsmz:"https://www.dsmz.de/collection/catalogue/details/culture/DSM-20539",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1299",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Deinococcus_radiodurans"
}
},


{
nombre:"Deinococcus geothermalis",
tipo:"Bacteria radiorresistente termófila",
grupo:"Radiófilo",
temperatura:{
min:25,
max:55
},
agua:80,
radiacion:90,
presion:50,
habitat:"Ambientes calientes expuestos a radiación",
uso:"Estudio de resistencia combinada a calor y radiación",
descripcion:"Combina resistencia a radiación con tolerancia a temperaturas elevadas.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Deinococcus_geothermalis"
}
},


{
nombre:"Rubrobacter radiotolerans",
tipo:"Bacteria radiorresistente",
grupo:"Radiófilo",
temperatura:{
min:20,
max:50
},
agua:70,
radiacion:90,
presion:50,
habitat:"Suelos áridos y ambientes irradiados",
uso:"Investigación sobre mecanismos de resistencia celular",
descripcion:"Presenta una alta tolerancia a radiación ionizante.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Rubrobacter"
}
},


{
nombre:"Kineococcus radiotolerans",
tipo:"Bacteria radiorresistente",
grupo:"Radiófilo",
temperatura:{
min:20,
max:35
},
agua:70,
radiacion:90,
presion:50,
habitat:"Suelos contaminados y ambientes extremos",
uso:"Biotecnología ambiental",
descripcion:"Resiste radiación, desecación y estrés químico.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Kineococcus_radiotolerans"
}
},


{
nombre:"Rubrobacter xylanophilus",
tipo:"Bacteria termófila radiorresistente",
grupo:"Radiófilo",
temperatura:{
min:40,
max:70
},
agua:70,
radiacion:90,
presion:50,
habitat:"Suelos calientes y secos",
uso:"Estudio de reparación del ADN",
descripcion:"Combina resistencia a radiación y temperaturas elevadas.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Rubrobacter_xylanophilus"
}
},


{
nombre:"Chroococcidiopsis spp.",
tipo:"Cianobacteria resistente",
grupo:"Radiófilo",
temperatura:{
min:-10,
max:45
},
agua:30,
radiacion:90,
presion:50,
habitat:"Desiertos extremos y ambientes áridos",
uso:"Investigación de vida potencial en Marte",
descripcion:"Cianobacteria capaz de resistir radiación, sequedad y condiciones similares a Marte.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Chroococcidiopsis"
}
},

/* ===================================
   ACIDÓFILOS
   Organismos adaptados a ambientes muy ácidos
=================================== */


{
nombre:"Acidithiobacillus ferrooxidans",
tipo:"Bacteria acidófila",
grupo:"Acidófilo",
temperatura:{
min:20,
max:40
},
agua:80,
radiacion:40,
presion:50,
habitat:"Drenajes ácidos de minas",
uso:"Biominería y estudio de metabolismo extremo",
descripcion:"Bacteria capaz de vivir en ambientes con pH muy bajo oxidando minerales de hierro y azufre.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=920",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Acidithiobacillus_ferrooxidans"
}
},


{
nombre:"Picrophilus torridus",
tipo:"Arquea hiperacidófila",
grupo:"Acidófilo",
temperatura:{
min:45,
max:65
},
agua:70,
radiacion:30,
presion:50,
habitat:"Suelos volcánicos extremadamente ácidos",
uso:"Estudio de límites químicos de la vida",
descripcion:"Uno de los organismos conocidos capaces de vivir en los ambientes más ácidos de la Tierra.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=263820",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Picrophilus"
}
},


{
nombre:"Sulfolobus solfataricus",
tipo:"Arquea termoacidófila",
grupo:"Acidófilo",
temperatura:{
min:55,
max:80
},
agua:80,
radiacion:40,
presion:50,
habitat:"Fuentes volcánicas de azufre",
uso:"Modelo de estudio molecular de arqueas",
descripcion:"Combina resistencia a temperaturas elevadas con ambientes extremadamente ácidos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=2287",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Sulfolobus_solfataricus"
}
},


{
nombre:"Leptospirillum ferrooxidans",
tipo:"Bacteria acidófila",
grupo:"Acidófilo",
temperatura:{
min:20,
max:45
},
agua:80,
radiacion:40,
presion:50,
habitat:"Minas con drenaje ácido",
uso:"Procesos de biominería",
descripcion:"Obtiene energía oxidando hierro en ambientes extremadamente ácidos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Leptospirillum"
}
},


{
nombre:"Ferroplasma acidiphilum",
tipo:"Arquea acidófila",
grupo:"Acidófilo",
temperatura:{
min:25,
max:45
},
agua:70,
radiacion:40,
presion:50,
habitat:"Drenajes ácidos mineros",
uso:"Investigación sobre vida sin pared celular",
descripcion:"Puede vivir a pH extremadamente bajo y obtener energía desde minerales.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Ferroplasma"
}
},



/* ===================================
   PIECÓFILOS / BARÓFILOS
   Organismos adaptados a alta presión
=================================== */


{
nombre:"Photobacterium profundum",
tipo:"Bacteria piezófila",
grupo:"Piezófilo",
temperatura:{
min:2,
max:15
},
agua:90,
radiacion:30,
presion:100,
habitat:"Océanos profundos",
uso:"Estudio de adaptación a presión extrema",
descripcion:"Bacteria marina adaptada a vivir bajo cientos de atmósferas de presión.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Photobacterium_profundum"
}
},


{
nombre:"Moritella yayanosii",
tipo:"Bacteria hiperpiezófila",
grupo:"Piezófilo",
temperatura:{
min:0,
max:20
},
agua:90,
radiacion:30,
presion:100,
habitat:"Fosas oceánicas profundas",
uso:"Estudio de vida en ambientes abisales",
descripcion:"Puede crecer a presiones superiores a las encontradas en la superficie terrestre.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Moritella"
}
},


{
nombre:"Thermococcus barophilus",
tipo:"Arquea piezófila hipertermófila",
grupo:"Piezófilo",
temperatura:{
min:60,
max:100
},
agua:90,
radiacion:30,
presion:100,
habitat:"Chimeneas hidrotermales profundas",
uso:"Investigación sobre límites de la vida",
descripcion:"Combina alta presión y altas temperaturas en ambientes oceánicos profundos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Thermococcus"
}
},


{
nombre:"Shewanella benthica",
tipo:"Bacteria piezófila",
grupo:"Piezófilo",
temperatura:{
min:2,
max:20
},
agua:90,
radiacion:30,
presion:100,
habitat:"Sedimentos oceánicos profundos",
uso:"Estudio de metabolismo bajo presión",
descripcion:"Microorganismo adaptado a ambientes marinos profundos.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Shewanella"
}
},


{
nombre:"Colwellia piezophila",
tipo:"Bacteria piezófila psicrófila",
grupo:"Piezófilo",
temperatura:{
min:-5,
max:15
},
agua:90,
radiacion:30,
presion:100,
habitat:"Océanos profundos fríos",
uso:"Modelo de adaptación a presión y frío",
descripcion:"Combina resistencia a bajas temperaturas y alta presión.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Colwellia"
}
},



/* ===================================
   ORGANISMOS ESPECIALES
   Importantes en astrobiología
=================================== */


{
nombre:"Tardígrado (Milnesium tardigradum)",
tipo:"Animal microscópico",
grupo:"Poliextremófilo",
temperatura:{
min:-200,
max:100
},
agua:20,
radiacion:100,
presion:100,
habitat:"Ambientes terrestres extremos",
uso:"Investigación de supervivencia espacial",
descripcion:"Puede entrar en criptobiosis y resistir vacío espacial, radiación y deshidratación.",
referencias:{
dsmz:"",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"",
info:"https://en.wikipedia.org/wiki/Milnesium_tardigradum"
}
},


{
nombre:"Bacillus subtilis (esporas)",
tipo:"Bacteria formadora de esporas",
grupo:"Poliextremófilo",
temperatura:{
min:-50,
max:120
},
agua:10,
radiacion:80,
presion:70,
habitat:"Suelos terrestres",
uso:"Experimentos de supervivencia microbiana espacial",
descripcion:"Sus esporas pueden sobrevivir condiciones extremas de radiación, sequedad y temperatura.",
referencias:{
dsmz:"https://www.dsmz.de",
ncbi:"https://www.ncbi.nlm.nih.gov",
bacdive:"https://bacdive.dsmz.de",
info:"https://en.wikipedia.org/wiki/Bacillus_subtilis"
}
}

];