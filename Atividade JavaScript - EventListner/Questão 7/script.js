const busca = document.getElementById("busca");
const filmes = document.querySelectorAll("#lista li");

busca.addEventListener("input", function(){

    const texto = busca.value.toLowerCase();

    filmes.forEach(function(filme){

        if(filme.textContent.toLowerCase().includes(texto)){
            filme.style.display = "block";
        }else{
            filme.style.display = "none";
        }

    });

});