function ImagVidSelector(e) {
    const TipoArch = e.target.files[0];
    const img = document.getElementById('ErrorImg');
    const video = document.getElementById('ErrorVideo');

    img.src = '';
    video.src = '';

    if (TipoArch) {
        const url = URL.createObjectURL(TipoArch);
        const extension = TipoArch.name.toLowerCase();
        if (extension.endsWith('.mp4') || extension.endsWith('.mov') || extension.endsWith('.mkv') || extension.endsWith('.webm')) {
            video.src = url;
        }

        if (extension.endsWith('.png') || extension.endsWith('.jpg') || extension.endsWith('.adif') || extension.endsWith('.webp')) {
            img.src = url;
        }
    }
}


const seleng = document.getElementById("LSF");
const BanLeg = document.querySelector(".BanderaIdioma");
let jsonlenguas = [
    {
        "codigo": "LCAS",
        "nombre": "Castellano",
        "bandera": "Lenguas/FCas.png",
        "textos": {
            "tituloForm": "Formulario de Errores",
            "lblLengua": "Lengua del formulario",
            "tituloVer": "Versión del Mod",
            "descVer": "Indique la versión del mod del error",
            "tituloDes": "Descripción",
            "descDes": "Detalle el error y los pasos que seguiste",
            "placeholderDes": "Descripcion",
            "tituloMedio": "Imagen o Video",
            "tituloEmail": "Email usuario",
            "descEmail": "Requerido para la respuesta por parte del staff SLDP",
            "btnEnviar": "Enviar"
        }
    },
    {
        "codigo": "LGAL",
        "nombre": "Galego",
        "bandera": "Lenguas/FGal.png",
        "textos": {
            "tituloForm": "Formulario de Erros",
            "lblLengua": "Lingua do formulario",
            "tituloVer": "Versión do Mod",
            "descVer": "Indique a versión do mod do erro",
            "tituloDes": "Descripción",
            "descDes": "Detalle o erro e os pasos que seguiu",
            "placeholderDes": "Descripción",
            "tituloMedio": "Imaxe ou Vídeo",
            "tituloEmail": "Email usuario",
            "descEmail": "Requirido para a resposta por parte do staff SLDP",
            "btnEnviar": "Enviar"
        }
    },
    {
        "codigo": "LCAT",
        "nombre": "Català",
        "bandera": "Lenguas/FCat.png",
        "textos": {
            "tituloForm": "Formulari d'Errors",
            "lblLengua": "Llengua del formulari",
            "tituloVer": "Versió del Mod",
            "descVer": "Indiqueu la versió del mod de l'error",
            "tituloDes": "Descripció",
            "descDes": " detalleu l'error i els passos que heu seguit",
            "placeholderDes": "Descripció",
            "tituloMedio": "Imatge o Vídeo",
            "tituloEmail": "Correu electrònic",
            "descEmail": "Necessari per a la resposta per part de l'staff SLDP",
            "btnEnviar": "Enviar"
        }
    },
    {
        "codigo": "LVAL",
        "nombre": "Valencià",
        "bandera": "Lenguas/FVal.png",
        "textos": {
            "tituloForm": "Formulari d'Errors",
            "lblLengua": "Llengua del formulari",
            "tituloVer": "Versió del Mod",
            "descVer": "Indique la versió del mod de l'error",
            "tituloDes": "Descripció",
            "descDes": " detalle l'error i els passos que ha seguit",
            "placeholderDes": "Descripció",
            "tituloMedio": "Imatge o Vídeo",
            "tituloEmail": "Correu electrònic",
            "descEmail": "Requerit per a la resposta per part del staff SLDP",
            "btnEnviar": "Enviar"
        }
    },
    {
        "codigo": "LAST",
        "nombre": "Asturianu",
        "bandera": "Lenguas/FAst.png",
        "textos": {
            "tituloForm": "Formulariu d'Errores",
            "lblLengua": "Llingua del formulariu",
            "tituloVer": "Versión del Mod",
            "descVer": "Indica la versión del mod na que se produz l'error",
            "tituloDes": "Descripción",
            "descDes": "Esplica l'error y los pasos que siguisti pa reproducilu",
            "placeholderDes": "Descripción",
            "tituloMedio": "Imaxe o vídeu",
            "tituloEmail": "Corréu electrónicu",
            "descEmail": "Necesariu pa que'l personal de SLDP pueda contautar contigo",
            "btnEnviar": "Unviar"
        }
    },
    {
        "codigo": "LLEO",
        "nombre": "Llïonés",
        "bandera": "Lenguas/FLeo.png",
        "textos": {
            "tituloForm": "Formulariu d'Errores",
            "lblLengua": "Llingua del formulariu",
            "tituloVer": "Versión del Mod",
            "descVer": "Indica la versión del mod na que se produz l'error",
            "tituloDes": "Descripción",
            "descDes": "Esplica l'error y los pasos que siguisti pa reproducilu",
            "placeholderDes": "Descripción",
            "tituloMedio": "Imaxe ou vídeu",
            "tituloEmail": "Corréu electrónicu",
            "descEmail": "Necesariu pa que'l personal de SLDP pueda contautar contigo",
            "btnEnviar": "Unviar"
        }
    },
    {
        "codigo": "LEUS",
        "nombre": "Euskara",
        "bandera": "Lenguas/FEus.png",
        "textos": {
            "tituloForm": "Erroreen Inprimakia",
            "lblLengua": "Inprimakiaren hizkuntza",
            "tituloVer": "Mod-aren bertsioa",
            "descVer": "Adierazi errorearen mod-aren bertsioa",
            "tituloDes": "Deskribapena",
            "descDes": "Xehatu errorea eta jarraitutako urratsak",
            "placeholderDes": "Deskribapena",
            "tituloMedio": "Irudia edo Bideoa",
            "tituloEmail": "Erabiltzailearen posta",
            "descEmail": "SLDP staff-aren erantzuna jaso ahal izateko beharrezkoa",
            "btnEnviar": "Bidali"
        }
    },
    {
        "codigo": "LING",
        "nombre": "English",
        "bandera": "Lenguas/FEng.png",
        "textos": {
            "tituloForm": "Error Form",
            "lblLengua": "Form Language",
            "tituloVer": "Mod Version",
            "descVer": "Indicate the mod version of the error",
            "tituloDes": "Description",
            "descDes": "Detail the error and the steps you followed",
            "placeholderDes": "Description",
            "tituloMedio": "Image or Video",
            "tituloEmail": "User Email",
            "descEmail": "Required for a reply from the SLDP staff",
            "btnEnviar": "Submit"
        }
    }
]

// Cambio de idioma del formulario (solo existe en Formulario.html)
if (seleng) seleng.addEventListener("change", () => {
    for (let j of jsonlenguas) {
        let lengua = j.codigo;

        if (seleng.value == lengua) {
            BanLeg.src = j.bandera;
            document.getElementById("Titulo").textContent = j.textos.tituloForm;
            document.getElementById("TitLeng").textContent = j.textos.lblLengua;
            document.getElementById("TitVer").textContent = j.textos.tituloVer;
            document.getElementById("pVer").textContent = j.textos.descVer;
            document.getElementById("TitDesc").textContent = j.textos.tituloDes;
            document.getElementById("pDesc").textContent = j.textos.descDes;
            document.getElementById("TxtDesc").placeholder = j.textos.placeholderDes;
            document.getElementById("TitImg").textContent = j.textos.tituloMedio;
            document.getElementById("TitEmail").textContent = j.textos.tituloEmail;
            document.getElementById("descEmail").textContent = j.textos.descEmail;
            document.getElementById("submit").value = j.textos.btnEnviar;
        }
    }
})

//Idiomas Web (cabecera y pie). Los textos se marcan en el HTML con data-i18n="clave"
const jsonWeb = [
    {
        "codigo": "LAST",
        "nombre": "Asturianu",
        "lang": "ast",
        "bandera": "Lenguas/FAst.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LAST/Recursos",
            "Nosotros": "botones/botones-idiomas/LAST/Nosotros"
        },
        "textos": {
            "bd": "Bases de datos",
            "jugadores": "Xugadores",
            "equipos": "Equipos",
            "descargar": "Descargar",
            "herramientasMod": "Ferramientes de modding",
            "tutoriales": "Tutoriales",
            "otrosMods": "Otros mods",
            "explorar": "Esplorar",
            "descargaMod": "Descarga del mod",
            "herramientas": "Ferramientes",
            "recursosMod": "Recursos del mod",
            "sobreNosotros": "Tocante a nós",
            "baseDatos": "Base de datos",
            "redes": "Redes sociales",
            "creditos": "Crédites",
            "tituloPagTutoriales": "Tutoriales SLDP",
            "tutKitsTit": "Amestar equipaciones",
            "tutKitsDesc": "Tutorial pa camudar y amestar uniformes nun mod",
            "tutInfoTit": "Buscar información de xugadores",
            "tutInfoDesc": "Cómo atopar información pa crear xugadores en FC26",
            "tutMediaTit": "Camudar la media de xugadores",
            "tutMediaDesc": "Tutorial pa modificar xugadores en FC26",
            "tutVersTit": "Volver a versiones antigües",
            "tutVersDesc": "Tutorial pa deprender a volver a versiones anteriores de FC26",
            "tituloPagDescargas": "Descargar SLDP",
            "TitDesc": "IMPORTANTE",
            "TextDesc": "Pa que'l mod funcione correutamente, ye importante ver el vídeu d'instalación completu ensin saltar nenguna parte del procesu.",
            "TextDesc2": "Les ferramientes necesaries pal modding atoparásles calcando nesti enllaz:",
            "AquiEnlace": "Equí",
            "TextDesc3": "Eses ferramientes han tar SIEMPRE na so versión más recién.",
            "TextDesc4": "Una vegada descargaos y aplicaos los mods, pa que los equipos apaezan nel mou carrera hai que mover el siguiente archivu, que ta dientro del Zip del mod:",
            "TextDesc5": "A la siguiente ruta, que se crea al aniciar por primer vegada'l xuegu colos mods:",
            "TextDesc6": "La descarga activaráse automáticamente en:",
            "CheckDesc": "¿Lleísti too? ¿Sí? Entós calca equí p'activar la descarga",
            "tituloPagHerramientas": "Ferramientes SLDP",
            "TituloGalHerr": "Ferramientes de modding",
            "ModManagerDesc": "Ferramientes de modding creaes por FIFER pa modificar el xuegu",
            "LEDesc": "Ferramienta pa saltar l'anti-cheat y que los mods s'apliquen correutamente",
            "FKCDesc": "Páxina pa crear equipaciones pa los xuegos de EAFC",
            "DecoDesc": "Editor esternu de la base de datos del xuegu creáu por Decoruiz",
            "tituloPagInicio": "Aniciu SLDP",
            "descargarMod": "Descargar el mod",
            "TituloGalMenu": "Recursos",
            "recBanderas": "Banderes",
            "recEscudos": "Escudos",
            "recUniformes": "Uniformes",
            "tituloPagNosotros": "Tocante a nós SLDP",
            "nosQuienesTit": "Quién somos y qué ye SLDP",
            "nosQuienesDesc": "SLDP ye un mod de FC26 creáu por un grupu d'aficionaos al fútbol español que por amor al arte fundaron esti proyeutu conocíu como Spanish Low Division Patch o poles sos sigles SLDP.",
            "nosOrigenTit": "El nuesu orixe",
            "nosOrigenDesc": "Esti proyeutu naz de la idea de siguir y ameyorar el legáu del mod conocíu como SEP (Spanish Expansion Patch), que durante 4 años foi la referencia del fútbol de barru na saga FIFA y del que salieron dalgunos de los fundadores de SLDP.",
            "nosHistTit": "La nuesa curtia historia",
            "nosHistDesc": "Dempués de dellos díes de reconocimientu previu y planificación de los pasos que siguiría'l mod, el proyeutu establecióse un 9 d'abril de 2026, trabayando en silenciu hasta rematar la primer versión del mod, que salió'l 27 de mayu de 2026 trayendo a los xugadores una 1RFEF completa y un grupu de 20 equipos de 2RFEF.",
            "nosPresTit": "El nuesu presente",
            "nosPresDesc": "Dempués de la salida de la V1 del mod, l'equipu de modding del proyeutu púnxose a trabayar intensamente nel siguiente pasu previstu, que remató cola salida de la V2 un 12 de setiembre de 2026, una gran actualización qu'amestó más de 270 equipos y dio a los aficionaos la posibilidá de xugar col so equipu inclusive dende'l 6u chanzu del fútbol español.",
            "nosFutTit": "El futuru",
            "nosFutDesc1": "Inda cola salida de la V2, el proyeutu entá nun remató: pal branu de 2027 ta previsto retomar l'actividá pa trabayar na 3ª actualización del mod, na que se prevé amestar los 300 equipos que falten.",
            "nosFutDesc2": "Hasta esa fecha SLDP va recibir delles miniactualizaciones de los gráficos de xugadores y equipos cola ayuda de la mesma comunidá qu'esfruta del trabayu fechu hasta agora.",
            "nosCredTit": "Créditos de collaboradores"
        }
    },
    {
        "codigo": "LCAS",
        "nombre": "Castellano",
        "lang": "es",
        "bandera": "Lenguas/FCas.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LCAS/Recursos",
            "Nosotros": "botones/botones-idiomas/LCAS/Nosotros"
        },
        "textos": {
            "bd": "Bases de datos",
            "jugadores": "Jugadores",
            "equipos": "Equipos",
            "descargar": "Descargar",
            "herramientasMod": "Herramientas Modding",
            "tutoriales": "Tutoriales",
            "otrosMods": "Otros Mods",
            "explorar": "Explorar",
            "descargaMod": "Descarga Mod",
            "herramientas": "Herramientas",
            "recursosMod": "Recursos Mod",
            "sobreNosotros": "Sobre Nosotros",
            "baseDatos": "Base de Datos",
            "redes": "Redes Sociales",
            "creditos": "Créditos",
            "tituloPagTutoriales": "Tutoriales SLDP",
            "tutKitsTit": "Añadir kits",
            "tutKitsDesc": "Tutorial para cambiar y añadir uniformes en un mod",
            "tutInfoTit": "Buscar información de jugadores",
            "tutInfoDesc": "Cómo encontrar información para crear jugadores en FC26",
            "tutMediaTit": "Cambiar la media de jugadores",
            "tutMediaDesc": "Tutorial para la modificación de jugadores en FC26",
            "tutVersTit": "Regresar a versiones antiguas",
            "tutVersDesc": "Tutorial para aprender a volver a versiones anteriores del FC26",
            "tituloPagDescargas": "Descargar SLDP",
            "TitDesc": "IMPORTANTE",
            "TextDesc": "Para el correcto funcionamiento del mod es importante verse el video de instalación completo sin saltarse ninguna parte del proceso.",
            "TextDesc2": "Las herramientas necesarias para el modding las encontrarás al pulsar este enlace:",
            "AquiEnlace": "Aquí",
            "TextDesc3": "Tales herramientas deben encontrarse SIEMPRE en su versión más reciente.",
            "TextDesc4": "Una vez descargados y aplicados los mods, para que aparezcan los equipos en modo carrera debe moverse el siguiente archivo, que se encontrará dentro del Zip del mod:",
            "TextDesc5": "A la siguiente ruta, que se crea al iniciar por primera vez el juego con los mods:",
            "TextDesc6": "La descarga se habilita automáticamente en:",
            "CheckDesc": "¿Leíste todo? ¿Sí? Entonces pulsa acá para activar la descarga",
            "tituloPagHerramientas": "Herramientas SLDP",
            "TituloGalHerr": "Herramientas de Modding",
            "ModManagerDesc": "Herramientas de modding creadas por FIFER para modear el juego",
            "LEDesc": "Herramienta para saltar el anti-cheat y que se apliquen los mods correctamente",
            "FKCDesc": "Página de creación de kits para los juegos de EAFC",
            "DecoDesc": "Editor externo de la base de datos del juego creado por Decoruiz",
            "tituloPagInicio": "Inicio SLDP",
            "descargarMod": "Descargar Mod",
            "TituloGalMenu": "Recursos",
            "recBanderas": "Banderas",
            "recEscudos": "Escudos",
            "recUniformes": "Uniformes",
            "tituloPagNosotros": "Sobre Nosotros SLDP",
            "nosQuienesTit": "Quiénes somos y qué es SLDP",
            "nosQuienesDesc": "SLDP es un mod de FC26 creado por un grupo de aficionados del fútbol español que por amor al arte fundaron este proyecto conocido como Spanish Low Division Patch o por sus siglas SLDP.",
            "nosOrigenTit": "Nuestro Origen",
            "nosOrigenDesc": "El origen de este proyecto viene con la idea de la sucesión y mejora del legado establecido por el mod conocido como SEP (Spanish Expansion Patch), mod que durante 4 años fue la referencia del fútbol de barro en la saga FIFA y del que salieron algunos de los fundadores de SLDP.",
            "nosHistTit": "Nuestra Corta Historia",
            "nosHistDesc": "Tras varios días de reconocimiento previo y planificación de los pasos que seguiría el mod, el proyecto se estableció un 9 de abril de 2026, trabajando en silencio hasta culminar la primera versión del mod, que salió el 27 de mayo de 2026 trayendo a los jugadores una 1RFEF completa y un grupo de 20 equipos de 2RFEF.",
            "nosPresTit": "Nuestro Presente",
            "nosPresDesc": "Tras la salida de la V1 del mod, el equipo de modding del proyecto se puso a trabajar intensivamente en el siguiente escalón de los pasos establecidos, culminando en la salida de la V2 un 12 de septiembre de 2026, una gran actualización que añadió más de 270 equipos y dio a los aficionados la posibilidad de jugar con su equipo incluso desde el 6º escalón del fútbol español.",
            "nosFutTit": "El Futuro",
            "nosFutDesc1": "Aun con la salida de la V2, el proceso del proyecto aún no ha culminado: para verano de 2027 se tiene planeado reanudar las actividades para trabajar en la 3ª actualización del mod, en la que se planea añadir los 300 equipos restantes.",
            "nosFutDesc2": "Hasta esa fecha SLDP recibirá varias miniactualizaciones de las partes gráficas de jugadores y equipos con la ayuda de la misma comunidad que disfruta del arduo trabajo hecho hasta el momento.",
            "nosCredTit": "Créditos de colaboradores"
        }
    },
    {
        "codigo": "LCAT",
        "nombre": "Català",
        "lang": "ca",
        "bandera": "Lenguas/FCat.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LCAT/Recursos",
            "Nosotros": "botones/botones-idiomas/LCAT/Nosotros"
        },
        "textos": {
            "bd": "Bases de dades",
            "jugadores": "Jugadors",
            "equipos": "Equips",
            "descargar": "Descarrega",
            "herramientasMod": "Eines de modding",
            "tutoriales": "Tutorials",
            "otrosMods": "Altres mods",
            "explorar": "Explora",
            "descargaMod": "Descarrega el mod",
            "herramientas": "Eines",
            "recursosMod": "Recursos del mod",
            "sobreNosotros": "Sobre nosaltres",
            "baseDatos": "Base de dades",
            "redes": "Xarxes socials",
            "creditos": "Crèdits",
            "tituloPagTutoriales": "Tutorials SLDP",
            "tutKitsTit": "Afegir equipacions",
            "tutKitsDesc": "Tutorial per canviar i afegir uniformes en un mod",
            "tutInfoTit": "Buscar informació de jugadors",
            "tutInfoDesc": "Com trobar informació per crear jugadors a FC26",
            "tutMediaTit": "Canviar la mitjana dels jugadors",
            "tutMediaDesc": "Tutorial per modificar jugadors a FC26",
            "tutVersTit": "Tornar a versions antigues",
            "tutVersDesc": "Tutorial per aprendre a tornar a versions anteriors de l'FC26",
            "tituloPagDescargas": "Descàrrega SLDP",
            "TitDesc": "IMPORTANT",
            "TextDesc": "Perquè el mod funcioni correctament, és important veure el vídeo d'instal·lació sencer sense saltar-se cap part del procés.",
            "TextDesc2": "Les eines necessàries per al modding les trobaràs en aquest enllaç:",
            "AquiEnlace": "Aquí",
            "TextDesc3": "Aquestes eines han d'estar SEMPRE en la seva versió més recent.",
            "TextDesc4": "Un cop descarregats i aplicats els mods, perquè els equips apareguin al mode carrera cal moure el fitxer següent, que trobaràs dins del Zip del mod:",
            "TextDesc5": "A la ruta següent, que es crea en iniciar el joc amb els mods per primera vegada:",
            "TextDesc6": "La descàrrega s'activarà automàticament en:",
            "CheckDesc": "Ho has llegit tot? Sí? Doncs prem aquí per activar la descàrrega",
            "tituloPagHerramientas": "Eines SLDP",
            "TituloGalHerr": "Eines de modding",
            "ModManagerDesc": "Eines de modding creades per FIFER per modificar el joc",
            "LEDesc": "Eina per saltar l'anti-cheat i que els mods s'apliquin correctament",
            "FKCDesc": "Pàgina de creació d'equipacions per als jocs d'EAFC",
            "DecoDesc": "Editor extern de la base de dades del joc creat per Decoruiz",
            "tituloPagInicio": "Inici SLDP",
            "descargarMod": "Descarrega el mod",
            "TituloGalMenu": "Recursos",
            "recBanderas": "Banderes",
            "recEscudos": "Escuts",
            "recUniformes": "Uniformes",
            "tituloPagNosotros": "Sobre nosaltres SLDP",
            "nosQuienesTit": "Qui som i què és SLDP",
            "nosQuienesDesc": "SLDP és un mod de FC26 creat per un grup d'aficionats al futbol espanyol que per amor a l'art van fundar aquest projecte conegut com a Spanish Low Division Patch o per les sigles SLDP.",
            "nosOrigenTit": "El nostre origen",
            "nosOrigenDesc": "Aquest projecte neix de la idea de continuar i millorar el llegat del mod conegut com a SEP (Spanish Expansion Patch), que durant 4 anys va ser la referència del futbol modest a la saga FIFA i del qual van sortir alguns dels fundadors de SLDP.",
            "nosHistTit": "La nostra curta història",
            "nosHistDesc": "Després de diversos dies de reconeixement previ i de planificar els passos que seguiria el mod, el projecte es va establir un 9 d'abril de 2026, treballant en silenci fins a completar la primera versió del mod, que va sortir el 27 de maig de 2026 i va portar als jugadors una 1RFEF completa i un grup de 20 equips de 2RFEF.",
            "nosPresTit": "El nostre present",
            "nosPresDesc": "Després de la sortida de la V1 del mod, l'equip de modding del projecte es va posar a treballar intensament en el següent pas previst, que va culminar amb la sortida de la V2 un 12 de setembre de 2026, una gran actualització que va afegir més de 270 equips i va donar als aficionats la possibilitat de jugar amb el seu equip fins i tot des del 6è esglaó del futbol espanyol.",
            "nosFutTit": "El futur",
            "nosFutDesc1": "Tot i la sortida de la V2, el projecte encara no ha culminat: per a l'estiu del 2027 està previst reprendre l'activitat per treballar en la 3a actualització del mod, en què es preveu afegir els 300 equips restants.",
            "nosFutDesc2": "Fins llavors SLDP rebrà diverses miniactualitzacions dels gràfics de jugadors i equips amb l'ajuda de la mateixa comunitat que gaudeix de la feina feta fins ara.",
            "nosCredTit": "Crèdits dels col·laboradors"
        }
    },
    {
        "codigo": "LING",
        "nombre": "English",
        "lang": "en",
        "bandera": "Lenguas/FEng.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LING/Recursos",
            "Nosotros": "botones/botones-idiomas/LING/Nosotros"
        },
        "textos": {
            "bd": "Databases",
            "jugadores": "Players",
            "equipos": "Teams",
            "descargar": "Download",
            "herramientasMod": "Modding Tools",
            "tutoriales": "Tutorials",
            "otrosMods": "Other Mods",
            "explorar": "Explore",
            "descargaMod": "Download Mod",
            "herramientas": "Tools",
            "recursosMod": "Mod Resources",
            "sobreNosotros": "About Us",
            "baseDatos": "Database",
            "redes": "Social Media",
            "creditos": "Credits",
            "tituloPagTutoriales": "SLDP Tutorials",
            "tutKitsTit": "Adding Kits",
            "tutKitsDesc": "Tutorial on changing and adding kits in a mod",
            "tutInfoTit": "Finding Player Info",
            "tutInfoDesc": "How to find information to create players in FC26",
            "tutMediaTit": "Changing Player Ratings",
            "tutMediaDesc": "Tutorial on editing players in FC26",
            "tutVersTit": "Rolling Back to Older Versions",
            "tutVersDesc": "Learn how to go back to previous versions of FC26",
            "tituloPagDescargas": "SLDP Download",
            "TitDesc": "IMPORTANT",
            "TextDesc": "For the mod to work properly, it is important to watch the whole installation video without skipping any part of the process.",
            "TextDesc2": "You will find the tools needed for modding at this link:",
            "AquiEnlace": "Here",
            "TextDesc3": "These tools must ALWAYS be on their latest version.",
            "TextDesc4": "Once the mods are downloaded and applied, for the teams to appear in career mode you must move the following file, found inside the mod Zip:",
            "TextDesc5": "To the following path, which is created the first time you start the game with mods:",
            "TextDesc6": "The download will be enabled automatically in:",
            "CheckDesc": "Read everything? Yes? Then click here to enable the download",
            "tituloPagHerramientas": "SLDP Tools",
            "TituloGalHerr": "Modding Tools",
            "ModManagerDesc": "Modding tools created by FIFER to mod the game",
            "LEDesc": "Tool to bypass the anti-cheat so that mods are applied correctly",
            "FKCDesc": "Kit creation website for EAFC games",
            "DecoDesc": "External editor for the game database, created by Decoruiz",
            "tituloPagInicio": "SLDP Home",
            "descargarMod": "Download Mod",
            "TituloGalMenu": "Resources",
            "recBanderas": "Flags",
            "recEscudos": "Badges",
            "recUniformes": "Kits",
            "tituloPagNosotros": "About Us SLDP",
            "nosQuienesTit": "Who we are and what SLDP is",
            "nosQuienesDesc": "SLDP is an FC26 mod created by a group of Spanish football fans who, purely for the love of it, founded this project known as Spanish Low Division Patch, or SLDP for short.",
            "nosOrigenTit": "Our Origins",
            "nosOrigenDesc": "This project was born from the idea of carrying on and improving the legacy of the mod known as SEP (Spanish Expansion Patch), which for 4 years was the reference for grassroots football in the FIFA series and where some of SLDP's founders came from.",
            "nosHistTit": "Our Short History",
            "nosHistDesc": "After several days of groundwork and planning the steps the mod would follow, the project was established on 9 April 2026, working quietly until the first version of the mod was finished. It was released on 27 May 2026, bringing players a complete 1RFEF and a group of 20 teams from 2RFEF.",
            "nosPresTit": "Our Present",
            "nosPresDesc": "After the release of V1, the project's modding team got to work on the next planned step, which led to the release of V2 on 12 September 2026, a major update that added more than 270 teams and let fans play with their team even from the 6th tier of Spanish football.",
            "nosFutTit": "The Future",
            "nosFutDesc1": "Even with V2 out, the project is not finished yet: the plan is to resume work in the summer of 2027 on the 3rd update of the mod, which is expected to add the remaining 300 teams.",
            "nosFutDesc2": "Until then, SLDP will receive several mini-updates to player and team graphics with the help of the same community that enjoys the hard work done so far.",
            "nosCredTit": "Contributor Credits"
        }
    },
    {
        "codigo": "LEUS",
        "nombre": "Euskara",
        "lang": "eu",
        "bandera": "Lenguas/FEus.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LEUS/Recursos",
            "Nosotros": "botones/botones-idiomas/LEUS/Nosotros"
        },
        "textos": {
            "bd": "Datu-baseak",
            "jugadores": "Jokalariak",
            "equipos": "Taldeak",
            "descargar": "Deskargatu",
            "herramientasMod": "Modding tresnak",
            "tutoriales": "Tutorialak",
            "otrosMods": "Beste mod batzuk",
            "explorar": "Esploratu",
            "descargaMod": "Modaren deskarga",
            "herramientas": "Tresnak",
            "recursosMod": "Modaren baliabideak",
            "sobreNosotros": "Guri buruz",
            "baseDatos": "Datu-basea",
            "redes": "Sare sozialak",
            "creditos": "Kredituak",
            "tituloPagTutoriales": "SLDP tutorialak",
            "tutKitsTit": "Ekipazioak gehitu",
            "tutKitsDesc": "Mod batean uniformeak aldatzeko eta gehitzeko tutoriala",
            "tutInfoTit": "Jokalarien informazioa bilatu",
            "tutInfoDesc": "Nola aurkitu informazioa FC26n jokalariak sortzeko",
            "tutMediaTit": "Jokalarien batezbestekoa aldatu",
            "tutMediaDesc": "FC26ko jokalariak aldatzeko tutoriala",
            "tutVersTit": "Bertsio zaharretara itzuli",
            "tutVersDesc": "FC26ren aurreko bertsioetara itzultzen ikasteko tutoriala",
            "tituloPagDescargas": "SLDP deskarga",
            "TitDesc": "GARRANTZITSUA",
            "TextDesc": "Modak ondo funtzionatzeko, garrantzitsua da instalazio-bideo osoa ikustea, prozesuko zatirik saltatu gabe.",
            "TextDesc2": "Modding-erako beharrezko tresnak esteka honetan aurkituko dituzu:",
            "AquiEnlace": "Hemen",
            "TextDesc3": "Tresna horiek BETI bertsio berrienean egon behar dute.",
            "TextDesc4": "Modak deskargatu eta aplikatu ondoren, taldeak karrera moduan ager daitezen, modaren Zip-aren barruan dagoen fitxategi hau mugitu behar da:",
            "TextDesc5": "Jokoa modekin lehen aldiz abiaraztean sortzen den bide honetara:",
            "TextDesc6": "Deskarga automatikoki gaituko da:",
            "CheckDesc": "Dena irakurri duzu? Bai? Orduan sakatu hemen deskarga gaitzeko",
            "tituloPagHerramientas": "SLDP tresnak",
            "TituloGalHerr": "Modding tresnak",
            "ModManagerDesc": "FIFERek jokoa moldatzeko sortutako modding tresnak",
            "LEDesc": "Anti-cheat-a saltatzeko eta modak behar bezala aplikatzeko tresna",
            "FKCDesc": "EAFC jokoetarako ekipazioak sortzeko webgunea",
            "DecoDesc": "Decoruizek sortutako jokoaren datu-basearen kanpoko editorea",
            "tituloPagInicio": "SLDP hasiera",
            "descargarMod": "Modaren deskarga",
            "TituloGalMenu": "Baliabideak",
            "recBanderas": "Banderak",
            "recEscudos": "Armarriak",
            "recUniformes": "Uniformeak",
            "tituloPagNosotros": "Guri buruz SLDP",
            "nosQuienesTit": "Nor garen eta zer den SLDP",
            "nosQuienesDesc": "SLDP FC26rako mod bat da, Espainiako futbolaren zale talde batek sortua; afizio hutsez abiatu zuten Spanish Low Division Patch edo SLDP izenez ezagutzen den proiektu hau.",
            "nosOrigenTit": "Gure jatorria",
            "nosOrigenDesc": "Proiektu hau SEP (Spanish Expansion Patch) modaren ondarea jarraitu eta hobetzeko ideiatik sortu zen. SEP 4 urtez izan zen FIFA sagan futbol apalaren erreferentzia, eta bertatik atera ziren SLDPren sortzaileetako batzuk.",
            "nosHistTit": "Gure historia laburra",
            "nosHistDesc": "Aurreko azterketa eta modak jarraituko zituen urratsen plangintza egiten hainbat egun eman ondoren, proiektua 2026ko apirilaren 9an eratu zen. Isilean lan egin zen lehen bertsioa amaitu arte; 2026ko maiatzaren 27an atera zen, 1RFEF osoa eta 2RFEFko 20 taldeko multzo bat eskainiz.",
            "nosPresTit": "Gure oraina",
            "nosPresDesc": "V1 atera ondoren, proiektuko modding taldea hurrengo urratsean buru-belarri lanean hasi zen, eta 2026ko irailaren 12an V2 argitaratu zen: eguneratze handi horrek 270 talde baino gehiago gehitu zituen, eta zaleei Espainiako futboleko 6. mailatik ere beren taldearekin jokatzeko aukera eman zien.",
            "nosFutTit": "Etorkizuna",
            "nosFutDesc1": "V2 atera arren, proiektua ez dago amaituta: 2027ko udan lanari berriro ekitea aurreikusten da modaren 3. eguneratzea prestatzeko, eta bertan falta diren 300 taldeak gehitu nahi dira.",
            "nosFutDesc2": "Ordura arte, SLDPk jokalarien eta taldeen grafikoen hainbat eguneratze txiki jasoko ditu, orain arte egindako lan gogorraz gozatzen duen komunitate beraren laguntzarekin.",
            "nosCredTit": "Laguntzaileen kredituak"
        }
    },
    {
        "codigo": "LGAL",
        "nombre": "Galego",
        "lang": "gl",
        "bandera": "Lenguas/FGal.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LGAL/Recursos",
            "Nosotros": "botones/botones-idiomas/LGAL/Nosotros"
        },
        "textos": {
            "bd": "Bases de datos",
            "jugadores": "Xogadores",
            "equipos": "Clubes",
            "descargar": "Descargar",
            "herramientasMod": "Ferramentas Modding",
            "tutoriales": "Tutoriais",
            "otrosMods": "Outros Mods",
            "explorar": "Explorar",
            "descargaMod": "Descarga do Mod",
            "herramientas": "Ferramentas",
            "recursosMod": "Recursos do Mod",
            "sobreNosotros": "Sobre nós",
            "baseDatos": "Base de datos",
            "redes": "Redes sociais",
            "creditos": "Créditos",
            "tituloPagTutoriales": "Tutoriais SLDP",
            "tutKitsTit": "Engadir equipacións",
            "tutKitsDesc": "Tutorial para cambiar e engadir uniformes nun mod",
            "tutInfoTit": "Buscar información de xogadores",
            "tutInfoDesc": "Como atopar información para crear xogadores en FC26",
            "tutMediaTit": "Cambiar a media dos xogadores",
            "tutMediaDesc": "Tutorial para a modificación de xogadores en FC26",
            "tutVersTit": "Volver a versións antigas",
            "tutVersDesc": "Tutorial para aprender a volver a versións anteriores do FC26",
            "tituloPagDescargas": "Descargar SLDP",
            "TitDesc": "IMPORTANTE",
            "TextDesc": "Para o correcto funcionamento do mod é importante ver o vídeo de instalación completo sen saltar ningunha parte do proceso.",
            "TextDesc2": "As ferramentas necesarias para o modding atoparalas nesta ligazón:",
            "AquiEnlace": "Aquí",
            "TextDesc3": "Estas ferramentas deben estar SEMPRE na súa versión máis recente.",
            "TextDesc4": "Unha vez descargados e aplicados os mods, para que aparezan os equipos no modo carreira debe moverse o seguinte arquivo, que se atopa dentro do Zip do mod:",
            "TextDesc5": "Á seguinte ruta, que se crea ao iniciar por primeira vez o xogo cos mods:",
            "TextDesc6": "A descarga habilítase automaticamente en:",
            "CheckDesc": "Liches todo? Si? Entón preme aquí para activar a descarga",
            "tituloPagHerramientas": "Ferramentas SLDP",
            "TituloGalHerr": "Ferramentas de Modding",
            "ModManagerDesc": "Ferramentas de modding creadas por FIFER para modificar o xogo",
            "LEDesc": "Ferramenta para saltar o anti-cheat e que se apliquen os mods correctamente",
            "FKCDesc": "Páxina de creación de equipacións para os xogos de EAFC",
            "DecoDesc": "Editor externo da base de datos do xogo creado por Decoruiz",
            "tituloPagInicio": "Inicio SLDP",
            "descargarMod": "Descargar Mod",
            "TituloGalMenu": "Recursos",
            "recBanderas": "Bandeiras",
            "recEscudos": "Escudos",
            "recUniformes": "Uniformes",
            "tituloPagNosotros": "Sobre nós SLDP",
            "nosQuienesTit": "Quen somos e que é SLDP",
            "nosQuienesDesc": "SLDP é un mod de FC26 creado por un grupo de afeccionados ao fútbol español que por amor á arte fundaron este proxecto coñecido como Spanish Low Division Patch ou polas súas siglas SLDP.",
            "nosOrigenTit": "A nosa orixe",
            "nosOrigenDesc": "A orixe deste proxecto vén da idea de continuar e mellorar o legado do mod coñecido como SEP (Spanish Expansion Patch), que durante 4 anos foi a referencia do fútbol de barro na saga FIFA e do que saíron algúns dos fundadores de SLDP.",
            "nosHistTit": "A nosa curta historia",
            "nosHistDesc": "Tras varios días de recoñecemento previo e planificación dos pasos que seguiría o mod, o proxecto estableceuse un 9 de abril de 2026, traballando en silencio ata rematar a primeira versión do mod, que saíu o 27 de maio de 2026 traendo aos xogadores unha 1RFEF completa e un grupo de 20 equipos de 2RFEF.",
            "nosPresTit": "O noso presente",
            "nosPresDesc": "Tras a saída da V1 do mod, o equipo de modding do proxecto púxose a traballar intensamente no seguinte paso previsto, que culminou coa saída da V2 un 12 de setembro de 2026, unha gran actualización que engadiu máis de 270 equipos e deu aos afeccionados a posibilidade de xogar co seu equipo mesmo desde o 6º chanzo do fútbol español.",
            "nosFutTit": "O futuro",
            "nosFutDesc1": "Mesmo coa saída da V2, o proxecto aínda non rematou: para o verán de 2027 está previsto retomar a actividade para traballar na 3ª actualización do mod, na que se prevé engadir os 300 equipos restantes.",
            "nosFutDesc2": "Ata esa data SLDP recibirá varias miniactualizacións dos gráficos de xogadores e equipos coa axuda da mesma comunidade que goza do arduo traballo feito ata o momento.",
            "nosCredTit": "Créditos de colaboradores"
        }
    },
    {
        "codigo": "LLEO",
        "nombre": "Llïonés",
        "lang": "ast",
        "bandera": "Lenguas/FLeo.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LLEO/Recursos",
            "Nosotros": "botones/botones-idiomas/LLEO/Nosotros"
        },
        "textos": {
            "bd": "Bases de datos",
            "jugadores": "Xugadores",
            "equipos": "Equipos",
            "descargar": "Descargar",
            "herramientasMod": "Ferramientes de modding",
            "tutoriales": "Tutoriales",
            "otrosMods": "Otros mods",
            "explorar": "Esplorar",
            "descargaMod": "Descarga del mod",
            "herramientas": "Ferramientes",
            "recursosMod": "Recursos del mod",
            "sobreNosotros": "Sobre nós",
            "baseDatos": "Base de datos",
            "redes": "Redes sociales",
            "creditos": "Créditos",
            "tituloPagTutoriales": "Tutoriales SLDP",
            "tutKitsTit": "Amestar equipaciones",
            "tutKitsDesc": "Tutorial pa cambiar y amestar uniformes nun mod",
            "tutInfoTit": "Buscar información de xugadores",
            "tutInfoDesc": "Cómo atopar información pa crear xugadores en FC26",
            "tutMediaTit": "Cambiar la media de xugadores",
            "tutMediaDesc": "Tutorial pa modificar xugadores en FC26",
            "tutVersTit": "Volver a versiones antigas",
            "tutVersDesc": "Tutorial pa deprender a volver a versiones anteriores del FC26",
            "tituloPagDescargas": "Descargar SLDP",
            "TitDesc": "IMPORTANTE",
            "TextDesc": "Pa que'l mod funcione correutamente, ye importante ver el vídeu d'instalación completu sin saltar ninguna parte del procesu.",
            "TextDesc2": "Las ferramientas necesarias pal modding atoparáslas pulsando este enllaz:",
            "AquiEnlace": "Aquí",
            "TextDesc3": "Esas ferramientas han estar SIEMPRE na sua versión más reciente.",
            "TextDesc4": "Una vez descargaos y aplicaos los mods, pa que los equipos apaezan nel mou carrera hai que mover el siguiente archivu, que ta dientro del Zip del mod:",
            "TextDesc5": "A la siguiente ruta, que se crea al entamar por primera vez el xuegu colos mods:",
            "TextDesc6": "La descarga activaráse automáticamente en:",
            "CheckDesc": "¿Lleíste todo? ¿Sí? Entós pulsa aquí pa activar la descarga",
            "tituloPagHerramientas": "Ferramientas SLDP",
            "TituloGalHerr": "Ferramientas de modding",
            "ModManagerDesc": "Ferramientas de modding creadas por FIFER pa modificar el xuegu",
            "LEDesc": "Ferramienta pa saltar l'anti-cheat y que los mods s'apliquen correutamente",
            "FKCDesc": "Páxina pa crear equipaciones pa los xuegos de EAFC",
            "DecoDesc": "Editor esternu de la base de datos del xuegu creáu por Decoruiz",
            "tituloPagInicio": "Entamu SLDP",
            "descargarMod": "Descargar el mod",
            "TituloGalMenu": "Recursos",
            "recBanderas": "Banderes",
            "recEscudos": "Escudos",
            "recUniformes": "Uniformes",
            "tituloPagNosotros": "Tocante a nós SLDP",
            "nosQuienesTit": "Quién somos y qué ye SLDP",
            "nosQuienesDesc": "SLDP ye un mod de FC26 creáu por un grupu d'aficionaos al fútbol español que por amor al arte fundaron esti proyeutu conocíu como Spanish Low Division Patch o poles sos sigles SLDP.",
            "nosOrigenTit": "El nuesu orixe",
            "nosOrigenDesc": "Esti proyeutu naz de la idea de siguir y ameyorar el legáu del mod conocíu como SEP (Spanish Expansion Patch), que durante 4 años foi la referencia del fútbol de barru na saga FIFA y del que salieron dalgunos de los fundadores de SLDP.",
            "nosHistTit": "La nuesa curtia historia",
            "nosHistDesc": "Dispués de dellos díes de reconocimientu previu y planificación de los pasos que siguiría'l mod, el proyeutu establecióse un 9 d'abril de 2026, trabayando en silenciu hasta rematar la primer versión del mod, que salió'l 27 de mayu de 2026 trayendo a los xugadores una 1RFEF completa y un grupu de 20 equipos de 2RFEF.",
            "nosPresTit": "El nuesu presente",
            "nosPresDesc": "Dispués de la salida de la V1 del mod, l'equipu de modding del proyeutu púnxose a trabayar intensamente nel siguiente pasu previstu, que remató cola salida de la V2 un 12 de setiembre de 2026, una gran actualización qu'amestó más de 270 equipos y dio a los aficionaos la posibilidá de xugar col so equipu inclusive dende'l 6u chanzu del fútbol español.",
            "nosFutTit": "El futuru",
            "nosFutDesc1": "Inda cola salida de la V2, el proyeutu entovía nun remató: pal branu de 2027 ta previsto retomar l'actividá pa trabayar na 3ª actualización del mod, na que se prevé amestar los 300 equipos que falten.",
            "nosFutDesc2": "Hasta esa fecha SLDP va recibir delles miniactualizaciones de los gráficos de xugadores y equipos cola ayuda de la mesma comunidá qu'esfruta del trabayu fechu hasta agora.",
            "nosCredTit": "Créditos de collaboradores"
        }
    },
    {
        "codigo": "LVAL",
        "nombre": "Valencià",
        "lang": "ca-valencia",
        "bandera": "Lenguas/FVal.png",
        "botones": {
            "Discord": "botones/Discord",
            "Twitter": "botones/Twitter",
            "Recursos": "botones/botones-idiomas/LVAL/Recursos",
            "Nosotros": "botones/botones-idiomas/LVAL/Nosotros"
        },
        "textos": {
            "bd": "Bases de dades",
            "jugadores": "Jugadors",
            "equipos": "Equips",
            "descargar": "Descarrega",
            "herramientasMod": "Eines de modding",
            "tutoriales": "Tutorials",
            "otrosMods": "Altres mods",
            "explorar": "Explora",
            "descargaMod": "Descàrrega del mod",
            "herramientas": "Eines",
            "recursosMod": "Recursos del mod",
            "sobreNosotros": "Sobre nosaltres",
            "baseDatos": "Base de dades",
            "redes": "Xarxes socials",
            "creditos": "Crèdits",
            "tituloPagTutoriales": "Tutorials SLDP",
            "tutKitsTit": "Afegir equipacions",
            "tutKitsDesc": "Tutorial per a canviar i afegir uniformes en un mod",
            "tutInfoTit": "Buscar informació de jugadors",
            "tutInfoDesc": "Com trobar informació per a crear jugadors en FC26",
            "tutMediaTit": "Canviar la mitjana dels jugadors",
            "tutMediaDesc": "Tutorial per a modificar jugadors en FC26",
            "tutVersTit": "Tornar a versions antigues",
            "tutVersDesc": "Tutorial per a aprendre a tornar a versions anteriors de l'FC26",
            "tituloPagDescargas": "Descàrrega SLDP",
            "TitDesc": "IMPORTANT",
            "TextDesc": "Perquè el mod funcione correctament, és important vore el vídeo d'instal·lació complet sense botar-se cap part del procés.",
            "TextDesc2": "Les eines necessàries per al modding les trobaràs en este enllaç:",
            "AquiEnlace": "Ací",
            "TextDesc3": "Estes eines han d'estar SEMPRE en la seua versió més recent.",
            "TextDesc4": "Una volta descarregats i aplicats els mods, perquè els equips apareguen en el mode carrera cal moure el següent arxiu, que trobaràs dins del Zip del mod:",
            "TextDesc5": "A la següent ruta, que es crea en iniciar el joc amb els mods per primera vegada:",
            "TextDesc6": "La descàrrega s'activarà automàticament en:",
            "CheckDesc": "Ho has llegit tot? Sí? Doncs polsa ací per a activar la descàrrega",
            "tituloPagHerramientas": "Eines SLDP",
            "TituloGalHerr": "Eines de modding",
            "ModManagerDesc": "Eines de modding creades per FIFER per a modificar el joc",
            "LEDesc": "Eina per a botar-se l'anti-cheat i que els mods s'apliquen correctament",
            "FKCDesc": "Pàgina de creació d'equipacions per als jocs d'EAFC",
            "DecoDesc": "Editor extern de la base de dades del joc creat per Decoruiz",
            "tituloPagInicio": "Inici SLDP",
            "descargarMod": "Descarrega el mod",
            "TituloGalMenu": "Recursos",
            "recBanderas": "Banderes",
            "recEscudos": "Escuts",
            "recUniformes": "Uniformes",
            "tituloPagNosotros": "Sobre nosaltres SLDP",
            "nosQuienesTit": "Qui som i què és SLDP",
            "nosQuienesDesc": "SLDP és un mod de FC26 creat per un grup d'aficionats al futbol espanyol que per amor a l'art van fundar este projecte conegut com a Spanish Low Division Patch o per les sigles SLDP.",
            "nosOrigenTit": "El nostre origen",
            "nosOrigenDesc": "Este projecte neix de la idea de continuar i millorar el llegat del mod conegut com a SEP (Spanish Expansion Patch), que durant 4 anys va ser la referència del futbol modest a la saga FIFA i del qual van sortir alguns dels fundadors de SLDP.",
            "nosHistTit": "La nostra curta història",
            "nosHistDesc": "Després de diversos dies de reconeixement previ i de planificar els passos que seguiria el mod, el projecte es va establir un 9 d'abril de 2026, treballant en silenci fins a completar la primera versió del mod, que va sortir el 27 de maig de 2026 i va portar als jugadors una 1RFEF completa i un grup de 20 equips de 2RFEF.",
            "nosPresTit": "El nostre present",
            "nosPresDesc": "Després de la sortida de la V1 del mod, l'equip de modding del projecte es va posar a treballar intensament en el següent pas previst, que va culminar amb la sortida de la V2 un 12 de setembre de 2026, una gran actualització que va afegir més de 270 equips i va donar als aficionats la possibilitat de jugar amb el seu equip fins i tot des del 6é escaló del futbol espanyol.",
            "nosFutTit": "El futur",
            "nosFutDesc1": "Tot i la sortida de la V2, el projecte encara no ha culminat: per a l'estiu del 2027 està previst reprendre l'activitat per treballar en la 3a actualització del mod, en la qual es preveu afegir els 300 equips restants.",
            "nosFutDesc2": "Fins aleshores SLDP rebrà diverses miniactualitzacions dels gràfics de jugadors i equips amb l'ajuda de la mateixa comunitat que gaudeix de la faena feta fins ara.",
            "nosCredTit": "Crèdits dels col·laboradors"
        }
    }
];

//Selector Idiomas Web
function iniciarSelectorIdioma() {
    const selectorIdioma = document.querySelector("div.BanderaIdioma");
    if (!selectorIdioma) return;                   // esta página no tiene el selector

    const lista = selectorIdioma.querySelector(".SelecBan");
    const banderaActual = document.querySelector("#BanderaActual img");

    // Cambio de lengua: bandera, atributo lang y textos
    function aplicarIdioma(codigo) {
        const idioma = jsonWeb.find((l) => l.codigo === codigo) || jsonWeb.find((l) => l.codigo === "LCAS");

        banderaActual.src = idioma.bandera;
        banderaActual.alt = idioma.nombre;
        document.documentElement.lang = idioma.lang;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const texto = idioma.textos[el.dataset.i18n];
            if (texto !== undefined) el.textContent = texto;
        });

        // Botones de la cabecera (imagen normal .webp / imagen hover .png)
        for (const id in idioma.botones) {
            const img = document.querySelector("#" + id + " img");
            if (!img) continue;
            const base = idioma.botones[id];
            img.dataset.normal = base + ".webp";
            img.dataset.hover = base + ".png";
            img.style.content = "normal";          // anula el content:url() del hover antiguo en el CSS
            img.src = img.matches(":hover") ? img.dataset.hover : img.dataset.normal;
            new Image().src = img.dataset.hover;   // precarga del hover
        }

        // La lengua activa no aparece en la lista
        lista.querySelectorAll("img").forEach((img) => {
            img.classList.toggle("oculta", img.dataset.lang === idioma.codigo);
        });

        try { localStorage.setItem("idiomaSLDP", idioma.codigo); } catch (e) { }
    }

    // Crear la lista de banderas a partir del JSON
    jsonWeb.forEach((l) => {
        const img = document.createElement("img");
        img.className = "Bandera";
        img.src = l.bandera;
        img.alt = l.nombre;
        img.title = l.nombre;
        img.dataset.lang = l.codigo;
        img.addEventListener("click", () => {
            aplicarIdioma(l.codigo);
            selectorIdioma.classList.remove("abierto");
        });
        lista.appendChild(img);
    });

    // Hover de los botones de la cabecera: cambia entre la imagen normal y la hover
    ["Discord", "Twitter", "Recursos", "Nosotros"].forEach((id) => {
        const enlace = document.getElementById(id);
        if (!enlace) return;
        const img = enlace.querySelector("img");
        enlace.addEventListener("mouseenter", () => { if (img.dataset.hover) img.src = img.dataset.hover; });
        enlace.addEventListener("mouseleave", () => { if (img.dataset.normal) img.src = img.dataset.normal; });
    });

    // Abrir / cerrar la lista
    document.getElementById("BanderaActual").addEventListener("click", (e) => {
        e.preventDefault();
        selectorIdioma.classList.toggle("abierto");
    });

    // Cerrar Selector
    document.addEventListener("click", (e) => {
        if (!selectorIdioma.contains(e.target)) selectorIdioma.classList.remove("abierto");
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") selectorIdioma.classList.remove("abierto");
    });

    // Idioma guardado (o castellano por defecto)
    let guardado = "LCAS";
    try { guardado = localStorage.getItem("idiomaSLDP") || "LCAS"; } catch (e) { }
    aplicarIdioma(guardado);
}

iniciarSelectorIdioma();

//Contador de descarga: el enlace se habilita al llegar a 0 o al marcar el check
function iniciarDescarga() {
    const enlace = document.getElementById("btnDescarga");
    const check = document.getElementById("acepto");
    const contador = document.getElementById("contador");
    if (!enlace || !check || !contador) return;    // no es la página de descargas

    const fin = Date.now() + 20000;                // 20 segundos
    let terminado = false;

    function actualizarEnlace() {
        const activo = terminado || check.checked;
        if (activo) enlace.href = enlace.dataset.href;
        else enlace.removeAttribute("href");
        enlace.classList.toggle("deshabilitado", !activo);
        enlace.setAttribute("aria-disabled", String(!activo));
    }

    function actualizarContador() {
        const segundos = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
        contador.textContent = "00:" + String(segundos).padStart(2, "0");
        if (segundos === 0) {
            terminado = true;
            clearInterval(intervalo);
            actualizarEnlace();
        }
    }

    const intervalo = setInterval(actualizarContador, 250);
    check.addEventListener("change", actualizarEnlace);
    actualizarContador();
    actualizarEnlace();
}

iniciarDescarga();
