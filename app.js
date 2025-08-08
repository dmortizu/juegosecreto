// Metodo document
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextElmento(elemento, texto){
    let elmentoHTML = document.querySelector(elemento);
    elmentoHTML.innerHTML = texto;
    return;

}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    
    if(numeroDeUsuario === numeroSecreto){
        asignarTextElmento('p', `¡Felicidades! Has acertado el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'} `);  
        document.getElementById('reiniciar').removeAttribute('disabled'); 

    }else{
        // El usuario no acerto
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextElmento('p', 'El número secreto es menor');
            
        }else{
            asignarTextElmento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.getElementById('valorUsuario').value = '';
    
}


function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // Si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextElmento('p', 'Ya se sortearon todos los números posibles');
    }else {

        //Si el numero generado está incluido en la lista   
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
            
        }else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }    
}

function condicionesIniciales(){
    asignarTextElmento('h1', 'Juego del número secreto');
    asignarTextElmento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto(); 
    intentos = 1;
}

function reiniciarJuego() {
    // Limpiar la caja de texto
    limpiarCaja();
    // Incicar mensaje de inicio
    condicionesIniciales();
    // Generar el número aleatorio     
    // Iniciañizar el número de intentos   
    // Desactivar el botón de nuevo juego   
    document.getElementById('reiniciar').setAttribute('disabled', 'true');

}


condicionesIniciales();