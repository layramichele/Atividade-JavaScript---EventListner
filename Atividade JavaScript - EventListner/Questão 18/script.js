const horarios = document.querySelectorAll(".horario");

horarios.forEach(function(horario){

    horario.addEventListener("click", function(){

        horarios.forEach(function(h){
            h.style.backgroundColor = "lightgray";
        });

        horario.style.backgroundColor = "lightblue";

    });

});