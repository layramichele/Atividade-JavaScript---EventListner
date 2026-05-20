const controle = document.getElementById("controle");
const lampada = document.getElementById("lampada");

controle.addEventListener("input", function(){

    lampada.style.opacity = controle.value / 100;

});