const quantidade = document.getElementById("quantidade");
const total = document.getElementById("total");

quantidade.addEventListener("input", function(){

    const resultado = quantidade.value * 3000;

    total.textContent = resultado;

});