const votos = {
    Ana: 0,
    João: 0
};

const resultado = document.getElementById("resultado");

document.getElementById("votar").addEventListener("click", function(){

    const candidato = document.getElementById("candidato").value;

    votos[candidato]++;

    resultado.textContent =
        "Ana: " + votos.Ana +
        " | João: " + votos.João;

});