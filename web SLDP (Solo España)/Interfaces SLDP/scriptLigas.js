(async () => {
    const ID_PAIS = "45"; // España
    const LIGA_REGIONAL = "2257";

    const [leagues, logos] = await Promise.all([
        BD.leerTabla("leagues.txt"),
        BD.leerLogos("Leagues Logos")
    ]);

    // Nombre que se muestra según la columna "level" de leagues.txt
    const NOMBRES = { 1: "LaLiga", 2: "LaLiga Hypermotion", 3: "1ºRFEF", 4: "2ºRFEF", 5: "3ºRFEF", 6: "Regional" };

    const esFemenina = l => l.iswomencompetition === "1" ||
        /femen|women|femin|liga f\b/i.test(l.leaguename);

    const porNombre = new Map(); // una sola tarjeta por categoría
    for (const l of leagues) {
        if (l.countryid !== ID_PAIS && l.leagueid !== LIGA_REGIONAL) continue;
        if (esFemenina(l)) continue;
        const nivel = l.leagueid === LIGA_REGIONAL ? "6" : l.level;
        const nombre = NOMBRES[nivel];
        console.log(l.leagueid, l.leaguename, "nivel", nivel, "->", nombre ?? "(no se muestra)");
        if (nombre && !porNombre.has(nombre)) porNombre.set(nombre, l);
    }

    BD.pintar(Object.values(NOMBRES).filter(n => porNombre.has(n)).map(nombre => {
        const l = porNombre.get(nombre);
        // El logo puede llamarse con el ID de la liga (l53, 53) o con su nombre
        const logo = logos.find(x => x.nombre.replace(/^\D*?(?=\d+$)/, "") === l.leagueid)
            ?? logos.find(x => [l.leaguename, nombre].map(BD.limpiar).includes(BD.limpiar(x.nombre)));
        if (!logo) console.warn("Liga sin logo:", l.leagueid, l.leaguename);
        return { nombre, logo: logo?.url, enlace: `FichaLigas.html?id=${l.leagueid}` };
    }));
})().catch(error => console.error(error));
