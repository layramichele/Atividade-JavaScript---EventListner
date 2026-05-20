const estrelas = document.querySelectorAll(".estrela");
const mensagem = document.getElementById("mensagem");

estrelas.forEach(function(estrela, index){

    estrela.addEventListener("click", function(){

        mensagem.textContent = "Nota selecionada: " + (index + 1);

    });

});