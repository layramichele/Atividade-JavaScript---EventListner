const arquivo = document.getElementById("arquivo");
const nomeArquivo = document.getElementById("nomeArquivo");

arquivo.addEventListener("change", function(){

    nomeArquivo.textContent = arquivo.files[0].name;

});