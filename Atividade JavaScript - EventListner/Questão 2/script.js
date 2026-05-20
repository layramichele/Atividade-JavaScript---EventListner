const temperatura = document.getElementById("temperatura");

temperatura.addEventListener("keyup", function(){

    const valor = Number(temperatura.value);

    if(valor < 40){
        document.body.style.backgroundColor = "green";
    }else if(valor <= 70){
        document.body.style.backgroundColor = "yellow";
    }else{
        document.body.style.backgroundColor = "red";
    }

});