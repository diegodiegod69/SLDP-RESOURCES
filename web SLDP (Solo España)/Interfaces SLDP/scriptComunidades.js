(async () => {
    // [id, nombre que se muestra, otros nombres que puede tener el logo]
    const COMUNIDADES = [
        ["Galicia", "Galicia"], ["Asturias", "Asturias"], ["Cantabria", "Cantabria"],
        ["Euskadi", "Euskadi", "País Vasco"], ["Navarra", "Navarra", "Comunidad Foral de Navarra"],
        ["Aragon", "Aragón"], ["Cataluña", "Cataluña", "Catalunya"], ["Rioja", "La Rioja", "Rioja"],
        ["CastillaLeon", "Castilla y León"], ["Madrid", "Madrid", "Comunidad de Madrid"],
        ["Baleares", "Illes Balears", "Baleares", "Illas Baleares", "Islas Baleares"],
        ["Valencia", "Comunidad Valenciana", "Valencia"],
        ["CastillaMancha", "Castilla La Mancha"], ["Extremadura", "Extremadura"],
        ["Andalucia", "Andalucía"], ["Murcia", "Región de Murcia", "Murcia", "Comunidad de Murcia"],
        ["Canarias", "Islas Canarias", "Canarias"], ["Ceuta", "Ceuta"], ["Melilla", "Melilla"]
    ];

    const [logos, banderas] = await Promise.all([
        BD.leerLogos("logos comunidad"),
        BD.leerLogos("banderas")
    ]);

    BD.pintar(COMUNIDADES.map(([id, nombre, ...otros]) => {
        const validos = [id, nombre, ...otros].map(BD.limpiar);
        const logo = logos.find(x => validos.includes(BD.limpiar(x.nombre).replace(/logo|escudo/g, "")));
        if (!logo) console.warn("Comunidad sin logo:", nombre);
        const bandera = banderas.find(x => validos.includes(BD.limpiar(x.nombre).replace(/bandera|flag/g, "")));
        if (!bandera) console.warn("Comunidad sin bandera:", nombre);
        return { nombre, logo: logo?.url, fondo: bandera?.url, enlace: `FichaComunidades.html?id=${encodeURIComponent(id)}` };
    }));
})().catch(error => console.error(error));
