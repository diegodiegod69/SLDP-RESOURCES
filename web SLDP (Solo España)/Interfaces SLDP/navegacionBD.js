// Pone en el iframe la plantilla que corresponde a ?tipo=...
(() => {
    function ponerPlantilla() {
        const iframe = document.querySelector("iframe.BD");
        if (!iframe) return; // el resto de páginas no tienen que hacer nada

        const tipo = new URLSearchParams(location.search).get("tipo") || "Jugadores";

        // La ruta sale del data-value del enlace del menú con ese data-value-tipo
        const enlace = [...document.querySelectorAll(".SubBD a[data-value-tipo]")]
            .find(a => a.dataset.valueTipo === tipo);

        if (!enlace) return console.error("No hay ningún enlace con data-value-tipo =", tipo);
        console.log("navegacionBD:", tipo, enlace.dataset.value);
        iframe.src = enlace.dataset.value;
    }

    // Funciona esté donde esté la etiqueta <script>
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", ponerPlantilla);
    } else {
        ponerPlantilla();
    }
})();
