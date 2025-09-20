
let amigos = []
let indiceSorteado = null;

//Funcion para agregar nombres a mi lista de amigos 
function agregarAmigo() {
    let nombre = document.querySelector("#amigo").value;
    if (nombre ===""){
        alert ("Por favor, inserte un nombre.");
    } else if (amigos.includes(nombre)){
        alert("El nombre ya existe.");
    } else {
        amigos.push(nombre);
    }

    document.querySelector("#amigo").value = "";

    actualizarListaAmigos();

}

//función para actualizar la lista de amigos
function actualizarListaAmigos(){
    let lista = document.querySelector("#listaAmigos");
    lista.innerHTML = "";

    for (let amigo of amigos ){
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    }
}

//función para sortear los amigos
function sortearAmigo(){
    if (amigos.length <=0){
        alert ("Por favor, agregue al menos un amigo.");
        return;
    }

    let indiceAleatorio = generarIndiceAleatorio();
    let amigoSorteado = amigos [indiceAleatorio];

    document.querySelector("#resultado").innerHTML = `El amigo secreto sorteado es: ${amigoSorteado}`;
}
function generarIndiceAleatorio(){
    let numeroAleatorio = Math.floor(Math.random()*amigos.length);

    if (indiceSorteado !== numeroAleatorio){
        indiceSorteado = numeroAleatorio;
        return numeroAleatorio;
    }

    return generarIndiceAleatorio();
}