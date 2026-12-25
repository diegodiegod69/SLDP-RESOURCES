// Funciones compartidas por scriptLigas.js y scriptComunidades.js
const BD = (() => {
    const REPO = "diegodiegod69/SLDP-RESOURCES";
    const CARPETA = "web%20SLDP%20(Solo%20Espa%C3%B1a)/";
    const BASE = `https://raw.githubusercontent.com/${REPO}/refs/heads/main/${CARPETA}`;

    // Minúsculas, sin acentos, espacios ni símbolos
    const limpiar = t => String(t).normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");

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

    async function leerTabla(nombre) {
        const res = await fetch(BASE + nombre);
        if (!res.ok) throw new Error(`No se pudo cargar ${nombre} (${res.status})`);
        const bytes = new Uint8Array(await res.arrayBuffer());
        const codificacion = bytes[0] === 0xff && bytes[1] === 0xfe ? "utf-16le" : "utf-8";
        const lineas = arreglarAcentos(new TextDecoder(codificacion).decode(bytes)).split(/\r?\n/).filter(l => l.trim());
        const columnas = lineas[0].split("\t").map(c => c.trim().toLowerCase());
        return lineas.slice(1).map(l => {
            const v = l.split("\t");
            return Object.fromEntries(columnas.map((c, i) => [c, (v[i] ?? "").trim()]));
        });
    }

    // Lista las imágenes de una carpeta del repositorio
    async function leerLogos(carpeta) {
        const clave = "sldp-" + carpeta;
        try {
            const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${CARPETA}${encodeURIComponent(carpeta)}`);
            if (!res.ok) throw new Error(`No se pudo leer "${carpeta}" (${res.status})`);
            const logos = (await res.json()).map(a => ({
                nombre: a.name.replace(/\.\w+$/, ""), url: a.download_url }));
            try { localStorage.setItem(clave, JSON.stringify(logos)); } catch {}
            return logos;
        } catch (error) {
            console.warn(error);
            try { return JSON.parse(localStorage.getItem(clave)) ?? []; } catch { return []; }
        }
    }

    function pintar(elementos) {
        document.querySelector(".GaleriaTarjetas").replaceChildren(...elementos.map(e => {
            const tarjeta = document.createElement("a");
            tarjeta.className = "tarjeta simple";
            tarjeta.href = e.enlace;
            if (e.fondo) { // va primero para quedar detrás
                const bg = document.createElement("img");
                bg.className = "Fotobg";
                bg.src = e.fondo;
                bg.alt = "";
                tarjeta.append(bg);
            }
            if (e.logo) {
                const img = document.createElement("img");
                img.className = "Equipo";
                img.src = e.logo;
                img.alt = e.nombre;
                tarjeta.append(img);
            }
            const p = document.createElement("p");
            p.className = "nombre";
            p.textContent = e.nombre;
            tarjeta.append(p);
            return tarjeta;
        }));
    }

    return { limpiar, leerTabla, leerLogos, pintar };
})();
