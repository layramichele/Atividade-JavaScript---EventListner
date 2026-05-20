const estoque = document.getElementById("estoque");
const alerta = document.getElementById("alerta");

estoque.addEventListener("input", function(){

    if(estoque.value < 10){
        alerta.textContent = "Estoque baixo!";
        alerta.style.color = "red";
    }else{
        alerta.textContent = "";
    }

});