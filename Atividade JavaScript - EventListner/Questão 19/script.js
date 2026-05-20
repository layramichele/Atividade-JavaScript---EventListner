const reais = document.getElementById("reais");
const dolar = document.getElementById("dolar");

reais.addEventListener("input", function(){

    const valor = reais.value / 5;

    dolar.textContent = "US$ " + valor.toFixed(2);

});