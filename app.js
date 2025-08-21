// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.





let amigos = [];

function agregarAmigo() {

    let input = document.getElementById("amigo"); 
    let lista = document.getElementById("listaAmigos"); 

    if (input.value.trim() !== "") { 


        amigos.push(input.value); 
        lista.innerHTML = ""; 

       
        amigos.forEach(amigo => {
            let nuevoElemento = document.createElement("li");
            nuevoElemento.textContent = amigo;
            lista.appendChild(nuevoElemento);
            
        });

        input.value = ""; 

    

    } else {



        alert("Por favor, Inserte un nombre."); 
    }
}





function sortearAmigo() {


    if (amigos.length === 0) {
        alert("La lista de amigos está vacía. Agrega nombres primero.");
        return;
    }

    

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSeleccionado = amigos[indiceAleatorio];

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>El amigo seleccionado es: ${amigoSeleccionado}</li>`;
}