(() => {
const BASE = "https://raw.githubusercontent.com/diegodiegod69/SLDP-RESOURCES/refs/heads/main/";
const DATOS = "web%20SLDP%20(Solo%20Espa%C3%B1a)/";
const NOMBRES = "archivos%20txt%20squads/";
const SIN_FOTO = `${BASE}minifaces/Jugadores3/not-found.png`;
const FOTO_EQUIPO = "https://raw.githubusercontent.com/diegodiegod69/SLDP-RESOURCES/refs/heads/main/web%20SLDP%20(Solo%20Espa%C3%B1a)/SLDP%204.png";
const ID_PAIS = "45"; // España

// Columna "level" de leagues.txt que corresponde a cada filtro de división
const DIVISIONES = { LaLiga: "1", LaLiga2: "2", "1RFEF": "3", "2RFEF": "4", "3RFEF": "5" };
const LIGA_REGIONAL = "2257"; // Regional se identifica por su leagueid, no por "level"

// id del enlace: ciudades (y nombre de la región) de esa comunidad
const COMUNIDADES = {
    Galicia: "galicia,o carballiño,carballiño,galiza,a coruña,la coruña,coruña,santiago de compostela,santiago,ferrol,lugo,ourense,orense,pontevedra,vigo,vilagarcia de arousa,villagarcia de arosa,arteixo,narón,ponteareas,ribadeo,boiro,sarria,o barco,lalin,marin,redondela,cangas,carballo,betanzos,ames,o porriño,porriño,viveiro,monforte de lemos,a estrada,verin,tui",
    Asturias: "asturias,principado de asturias,oviedo,gijon,aviles,langreo,mieres,siero,llanes,luanco,navia",
    Cantabria: "cantabria,santander,torrelavega,laredo,castro urdiales,camargo,santoña",
    Euskadi: "euskadi,amorebieta etxano,zornotza,pais vasco,bilbao,donostia,san sebastian,vitoria,vitoria-gasteiz,eibar,barakaldo,irun,getxo,amorebieta,sestao,basauri,durango,portugalete,zarautz,tolosa,lezama,mondragon,arrasate,beasain,gernika,leioa,galdakao",
    Navarra: "navarra,comunidad foral de navarra,nafarroa,pamplona,iruña,tudela,estella,tafalla,burlada,baranain",
    Aragon: "aragon,tarazona,zaragoza,huesca,teruel,calatayud,barbastro,ejea de los caballeros,monzon,fraga,utebo",
    "Cataluña": "cataluña,catalunya,barcelona,girona,gerona,lleida,lerida,tarragona,reus,sabadell,terrassa,badalona,l'hospitalet de llobregat,hospitalet,cornella,cornella de llobregat,sant andreu,olot,manresa,mataro,figueres,vilafranca del penedes,sant cugat,granollers,vic,cerdanyola,el prat de llobregat,santa coloma de gramenet,montilivi,europa,peralada",
    Rioja: "la rioja,rioja,logroño,calahorra,haro,arnedo,najera,alfaro,varea",
    CastillaLeon: "castilla y leon,valladolid,salamanca,burgos,leon,zamora,palencia,avila,segovia,soria,ponferrada,miranda de ebro,aranda de duero,medina del campo,guijuelo,astorga,benavente,arandina",
    Madrid: "madrid,comunidad de madrid,getafe,leganes,alcorcon,alcala de henares,fuenlabrada,mostoles,majadahonda,las rozas,pozuelo de alarcon,san sebastian de los reyes,alcobendas,torrejon de ardoz,coslada,parla,aranjuez,collado villalba,navalcarnero,rivas,vallecas,boadilla del monte",
    Baleares: "baleares,illas baleares,illes balears,islas baleares,palma,palma de mallorca,ibiza,eivissa,mahon,mao,manacor,inca,ciutadella,santa eulalia,andratx,llucmajor",
    Valencia: "comunidad valenciana,comunitat valenciana,valencia,alicante,alacant,castellon,castellon de la plana,castello,villarreal,vila-real,elche,elx,elda,alcoy,alcoi,torrevieja,orihuela,gandia,benidorm,sagunto,torrent,paterna,ontinyent,alzira,villajoyosa,eldense,la nucia,intercity",
    CastillaMancha: "castilla la mancha,castilla-la mancha,albacete,ciudad real,cuenca,guadalajara,toledo,talavera de la reina,puertollano,tarancon,illescas,socuellamos,manzanares,alcazar de san juan,tomelloso,villarrobledo",
    Extremadura: "extremadura,badajoz,caceres,merida,plasencia,don benito,villanueva de la serena,almendralejo,zafra,coria,montijo",
    Andalucia: "andalucia,torremolinos,la linea,sevilla,malaga,granada,cordoba,cadiz,huelva,jaen,almeria,jerez de la frontera,jerez,algeciras,la linea de la concepcion,marbella,linares,san fernando,roquetas de mar,el ejido,antequera,ronda,estepona,fuengirola,velez-malaga,utrera,dos hermanas,ecija,lucena,motril,ubeda,sanlucar de barrameda,chiclana,el puerto de santa maria,alcala de guadaira",
    Murcia: "murcia,comunidad de murcia,region de murcia,cartagena,lorca,yecla,jumilla,aguilas,molina de segura,cieza,torre pacheco,la union",
    Canarias: "canarias,islas canarias,las palmas,las palmas de gran canaria,santa cruz de tenerife,tenerife,san cristobal de la laguna,la laguna,arucas,telde,adeje,arona,arrecife,puerto del rosario,los llanos de aridane,mensajero",
    Ceuta: "ceuta",
    Melilla: "melilla"
};

// Minúsculas y sin acentos, para comparar nombres
const limpiar = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[-–\s]+/g, " ").trim();

const REGION_DE_CIUDAD = new Map(Object.entries(COMUNIDADES)
    .flatMap(([region, lista]) => lista.split(",").map(c => [limpiar(c), region])));

// Filtros que agrupan varias comunidades
const GRUPOS = { CeutaMelilla: ["Ceuta", "Melilla"] };

const NOMBRE_CIUDAD = new Map(); // cityid -> nombre en los locs

const filtros = { division: null, comunidad: null };
let pintar = () => {};

const POSICIONES = ["POR","LIB","CAD","LD","DFC","DFC","DFC","LI","CAI","MCD","MCD","MCD","MD",
    "MC","MC","MC","MI","MCO","MCO","MCO","SD","SD","SD","ED","DC","DC","DC","EI"];

// Repara acentos mal codificados ("AlavÃ©s" -> "Alavés")
function arreglarAcentos(texto) {
    const cp1252 = new TextDecoder("windows-1252");
    const byteDe = new Map();
    for (let b = 0x80; b <= 0xff; b++) byteDe.set(cp1252.decode(new Uint8Array([b])), b);

    return texto.replace(/[\u00c2-\u00f4][^\x00-\x7f]{1,3}/g, trozo => {
        const bytes = [...trozo].map(c => byteDe.get(c) ?? (c.charCodeAt(0) < 256 ? c.charCodeAt(0) : null));
        if (bytes.includes(null)) return trozo;
        try {
            return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));
        } catch {
            return trozo; // ya estaba bien
        }
    });
}

// Lee un TXT (la primera línea son las columnas)
async function leerTabla(carpeta, nombre, opcional = false) {
    const res = await fetch(BASE + carpeta + nombre);
    if (!res.ok && opcional) return [];
    if (!res.ok) throw new Error(`No se pudo cargar ${nombre} (${res.status})`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    const codificacion = bytes[0] === 0xff && bytes[1] === 0xfe ? "utf-16le" : "utf-8";
    const lineas = arreglarAcentos(new TextDecoder(codificacion).decode(bytes)).split(/\r?\n/).filter(l => l.trim());
    const separador = ["\t", ";", ","].find(s => lineas[0].includes(s));
    const columnas = lineas[0].split(separador).map(c => c.trim().toLowerCase());
    console.log(nombre, columnas);
    return lineas.slice(1).map(l => {
        const v = l.split(separador);
        return Object.fromEntries(columnas.map((c, i) => [c, (v[i] ?? "").trim()]));
    });
}

// Devuelve cityid -> comunidad. Columnas de los locs: stringid, sourcetext, hashid
async function leerCiudades() {
    const ciudades = new Map();

    for (const archivo of ["LanguageStrings1.txt", "LanguageStrings2.txt"]) {
        const res = await fetch(BASE + "locs%20lenguas/" + archivo);
        if (!res.ok) throw new Error(`No se pudo cargar ${archivo} (${res.status})`);
        for (const linea of (await res.text()).split(/\r?\n/)) {
            const [clave, texto] = linea.split("\t");
            const id = clave.match(/^CityName_(\d+)(_|$)/i)?.[1];
            if (!id || !texto) continue;
            if (!NOMBRE_CIUDAD.has(id)) NOMBRE_CIUDAD.set(id, texto);
            const region = REGION_DE_CIUDAD.get(limpiar(texto));
            if (region) ciudades.set(id, region);
        }
    }
    console.log("Ciudades reconocidas:", ciudades.size);
    return ciudades;
}

// Devuelve { comunidad: url de su bandera } según el nombre de cada archivo
async function leerBanderas() {
    const CLAVE = "sldp-banderas";
    const compacto = t => limpiar(t).replace(/bandera|flag|[^a-z]/g, "");
    const regiones = new Map();
    for (const [ciudad, region] of REGION_DE_CIUDAD) regiones.set(compacto(ciudad), region);
    for (const region of Object.keys(COMUNIDADES)) regiones.set(compacto(region), region);

    let archivos = [];
    try {
        const res = await fetch("https://api.github.com/repos/diegodiegod69/SLDP-RESOURCES/contents/" +
            DATOS + "banderas");
        if (!res.ok) throw new Error(`No se pudo leer la carpeta banderas (${res.status})`);
        archivos = (await res.json()).map(a => ({ nombre: a.name, url: a.download_url }));
        try { localStorage.setItem(CLAVE, JSON.stringify(archivos)); } catch {}
    } catch (error) {
        console.warn(error); // si GitHub falla, usa la última lista guardada
        try { archivos = JSON.parse(localStorage.getItem(CLAVE)) ?? []; } catch {}
    }

    const banderas = {};
    for (const { nombre, url } of archivos) {
        const region = regiones.get(compacto(nombre.replace(/\.\w+$/, "")));
        if (region) banderas[region] = url;
        else console.warn("Bandera sin comunidad:", nombre);
    }
    return banderas;
}

function imagen(clase, src, alt, respaldo) {
    const img = document.createElement("img");
    img.className = clase;
    img.alt = alt;
    img.loading = "lazy"; // solo descarga las que se ven
    img.onerror = () => {
        img.onerror = null;
        if (respaldo) img.src = respaldo;
        else img.style.visibility = "hidden";
    };
    img.src = src;
    return img;
}

function texto(clase, contenido) {
    const p = document.createElement("p");
    p.className = clase;
    p.textContent = contenido;
    return p;
}

function crearTarjeta(idEquipo, nombre, bandera) {
    const tarjeta = document.createElement("a");
    tarjeta.className = "tarjeta";
    tarjeta.href = `FichaEquipos.html?id=${idEquipo}`;
    tarjeta.append(
        imagen("Fotobg", bandera ?? FOTO_EQUIPO, "Fondo de la comunidad", FOTO_EQUIPO),
        imagen("Equipo", `${BASE}Teams/normals/l${idEquipo}.png`, "Escudo Equipo"),
        texto("nombre", nombre)
    );
    return tarjeta;
}

async function iniciar() {
    const galeria = document.querySelector(".GaleriaTarjetas");
    galeria.textContent = "Cargando...";

    const [leagues, leagueLinks, teams, ciudades, banderas] = await Promise.all([
        leerTabla(DATOS, "leagues.txt"),
        leerTabla(DATOS, "leagueteamlinks.txt"),
        leerTabla(DATOS, "teams.txt", true).then(t =>
            t.length ? t : leerTabla(NOMBRES, "teams.txt")),
        leerCiudades().catch(error => (console.error(error), new Map())),
        leerBanderas()
    ]);

    const ligas = leagues.filter(l => l.countryid === ID_PAIS || l.leagueid === LIGA_REGIONAL);
    console.table(ligas); // para comprobar la columna "level"
    const nivelDeLiga = new Map(ligas.map(l => [l.leagueid, l.level]));
    const nivelDeEquipo = new Map(leagueLinks
        .filter(l => nivelDeLiga.has(l.leagueid))
        .map(l => [l.teamid, l.leagueid === LIGA_REGIONAL ? "Regional" : nivelDeLiga.get(l.leagueid)]));
    const regionDeEquipo = new Map(teams.map(t => [t.teamid, ciudades.get(t.cityid)]));

    const datos = new Map(teams.map(t => [t.teamid, t]));

    pintar = () => {
        const tarjetas = [...nivelDeEquipo.keys()]
            .filter(id => !filtros.division || nivelDeEquipo.get(id) ===
                (filtros.division === "Regional" ? "Regional" : DIVISIONES[filtros.division]))
            .filter(id => !filtros.comunidad || (GRUPOS[filtros.comunidad] ?? [filtros.comunidad])
                .includes(regionDeEquipo.get(id)))
            .map(id => crearTarjeta(id, datos.get(id)?.teamname ?? `Equipo ${id}`,
                banderas[regionDeEquipo.get(id)]));

        const fragmento = document.createDocumentFragment();
        fragmento.append(...tarjetas);
        galeria.replaceChildren(fragmento);
        if (!tarjetas.length) galeria.textContent = "No hay equipos con esos filtros.";
    };
    pintar();
}

// Funciona aunque los filtros se añadan a la página más tarde
document.addEventListener("click", evento => {
    const enlace = evento.target.closest(".DivisionesBD a, .CCAABD a");
    if (!enlace) return;
    evento.preventDefault();

    const grupo = enlace.closest(".DivisionesBD, .CCAABD");
    const tipo = grupo.classList.contains("DivisionesBD") ? "division" : "comunidad";
    const yaActivo = enlace.classList.contains("active");

    grupo.querySelectorAll("a").forEach(a => a.classList.remove("active"));
    enlace.classList.toggle("active", !yaActivo); // otro clic lo quita
    filtros[tipo] = yaActivo ? null : enlace.id;
    pintar();
});

function arrancar() {
    console.log("scriptEquipos.js cargado");
    iniciar().catch(error => {
        console.error(error);
        const galeria = document.querySelector(".GaleriaTarjetas");
        if (galeria) galeria.textContent = error.message;
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", arrancar);
} else {
    arrancar();
}
})();