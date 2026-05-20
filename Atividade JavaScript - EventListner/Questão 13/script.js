const peso = document.getElementById("peso");
const altura = document.getElementById("altura");
const resultado = document.getElementById("resultado");

function calcularIMC(){

    const p = Number(peso.value);
    const a = Number(altura.value);

    if(p > 0 && a > 0){

        const imc = p / (a * a);

        resultado.textContent = "IMC: " + imc.toFixed(2);

    }

}

peso.addEventListener("input", calcularIMC);
altura.addEventListener("input", calcularIMC);