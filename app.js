
// Variables
let amigos=[];
let listahtml=document.getElementById('listaAmigos');


function agregarAmigo() {

    let nombreAmigo= document.getElementById('amigo').value.trim();

    
    //Validar una entrada valida
    if(nombreAmigo!='' && !(amigos.includes(nombreAmigo))){
        amigos.push(nombreAmigo);
        console.log(amigos);
        agregarElementosLista();
    }
    else{
        if(amigos.includes(nombreAmigo)){
            alert("Ese nombre ya está en la lista, por favor, ingresa otro nombre o agregalo con sus apellidos.")
        }
        else{
            alert('Por favor, inserte un nombre valido');
        }
    }
    limpiarCajaTexto();
}


function limpiarCajaTexto(){
    document.getElementById("amigo").value='';
}


function agregarElementosLista(){
    listahtml.innerHTML='';
    for (let i=0; i<amigos.length ; i++){
        let nuevoElementoLista=document.createElement('li');
        nuevoElementoLista.textContent=amigos[i];
        document.getElementById('listaAmigos').appendChild(nuevoElementoLista);
    }
}

//Función para sortear al amigo secreto
function sortearAmigo(){
    if (amigos.length>=2){
        const amigoSecreto=Math.floor(Math.random()*amigos.length);
        const resultadoHTML=document.getElementById('resultado');
        resultadoHTML.innerHTML=`El amigo secreto es: ${amigos[amigoSecreto]}`;
        limpiarLista();
    }
    else{
        alert("Por favor, agrega nombres a la lista para hacer el sorteo");
    }
}


function limpiarLista(){
    amigos=[];
    listahtml.innerHTML='';
}