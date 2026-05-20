const comentario = document.getElementById("comentario");
const contador = document.getElementById("contador");

comentario.addEventListener("input", function(){

    const restantes = 200 - comentario.value.length;

    contador.textContent = restantes + " caracteres restantes";

});