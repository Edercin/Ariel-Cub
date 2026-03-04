var campoTexto = document.getElementById("campoTexto");

campoTexto.addEventListener("keydown", function(evento) {
    console.log("Tecla: " + evento.key + " - Código: " + evento.code);
});