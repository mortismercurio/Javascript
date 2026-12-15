/*let continuar = confirm("¿Desea continuar?");

console.log("Has elegido: " + continuar);

if (continuar) {alert("Has decidido continuar")

}

console.log("Fin del programa");

let edad= Number(prompt("Introduce tu edad"));
if(edad<18){
    alert("Eres menor de edad");
}
console.log("Fin del programa"); 

let alturaseleccionada=Number(prompt("¿Cual es su altura"));

console.log("Su altura es: " + alturaseleccionada)

if(alturaseleccionada<=140){ alert("No cumples la altura minima");

} 

console.log("Fin del programa"); 

let importe=Number(prompt("¿Cual es el importe?"));
let descuento= 0;
if(importe>=100){

    alert("Aplica  a descuento del 10%");
    descuento= (importe*0.1).toFixed(2);
}
let preciofinal = importe-descuento;
alert(`
   Importe original: ${importe+"€"}
   Descuento aplicado ${descuento+"€"}
   Precio final: ${preciofinal+ "€"}

   `); 


   let numero= Number(prompt("Genera un numero entero: "));
   let par=numero/2;
   if(numero % 2=== 0) {
    console.log("Es par");
   }

   if (numero % 2 !==0) {

    console.log("Es impar");
   }
   console.log(`
    Numero introducido: ${numero}
    `);

    EJERCICIO 4:


let aleatorio = Math.floor(Math.random()*5)+1;

console.log(`Numero secreto: ${aleatorio}`);


let numero= Number(prompt("Adivina el numero: "));
if(numero==aleatorio){
    alert("Felicidades");
}

console.log(`Numero secreto: ${aleatorio}`); 

EJERCICIO 5


let contrasena= prompt("Introduce la contraseña: ");
let contrasena2= prompt("Repite la contraseña: ");

if(contrasena===contrasena2) {
    
    alert("Acceso concecido"); 
    
} 



    let edad = Number(prompt("introduce tu edad"));
    
    if (edad=18) {
         alert ("eres mayor de edad");

    } 

    else {
        alert ("eres menor de edad");
    }


console.log("fin del programa");  


let continuar = confirm("¿desea continuar?");

if (continuar) {
    alert("has decidido continuar");

}

else {

    alert("Has cancelado la operacion");
}


EJEMPLO 4



let edad = Number(prompt("Introduce tu edad"));
let precioentrada;

if(edad<12) {

    precioentrada= 5;
}

else{

    precioentrada= 10;
}

alert(`El precio de la entrada es de ${precioentrada} €`); 

EJERCICIO 1:



let personas = Number(prompt("¿Cuantas personas hay en el interior?"));

let plazas =80-personas;

if(personas >=80) {

    alert("Aforo completo");
}

else {

    alert("Quedan " + plazas + " por completar aforo ");
}  

   EJERCICIO 2:

let nombre = prompt("ingresa tu nombre");

let password = prompt("ingresa la contraseña");

const CONTRASENA2 = 123450;
if(password==CONTRASENA2) {

    alert("Acceso concedido");
    alert("Bienvenido, Alejandro");

} 
else{

    alert ("Acceso denegado");
    alert("Intentelo de nuevo");
} 

let jugador= prompt("Introduce el nombre del jugador");
let aleatoriojugador= Math.floor(Math.random()*6)+1;
let aleatorioordenador= Math.floor(Math.random()*6)+1;

alert (" el numero del jugador es " + aleatoriojugador + " el numero del ordenador es " + aleatoriojugador )

if (aleatoriojugador > aleatorioordenador) {
    alert("has ganado");
}
 else{
    alert("has perdido");

 }  EJEMPLOS IF ANIDADOS:

    let nota =Number(prompt("introduce tu nota"));
    if (nota<5) {
        alert("suspenso");
    }

else if (nota<6) {
    alert("suficiente");
}
else if (nota<7) {
    alert("bien");


}

else if (nota<9) {
    alert("notable");
}
else {
    alert("sobresaliente");
}

EJERCICIO 1: NUMEROS POSITIVOS, NEGATIVOS E IGUALES

let numero = Number(prompt("Dime un numero"));

if (numero<0) {

    alert ("es negativo");
}

else if (numero==0) {

    alert ("es igual");
}


else  {

    alert ("es positivo");
}


EJERCICIO 2: EDADES

let nombre = prompt("Ingresa tu nombre");

let edad = Number(prompt("Ingresa la edad"));

if (edad<12) {

    alert("infancia");
}

else if (edad<17) {
    alert("adolescencia");

    
}

else if(edad<64) {

    alert("adulto");
}

else {

    alert ("anciano");
} 



let usuario= prompt("Elige piedra, papel o tijera").trim().toLowerCase();

if (usuario=== "piedra" || usuario==="papel"|| usuario ==="tijera") {


let numero= Math.floor(Math.random()*3)+1;
let eleccionPC;

if(numero==1) {
    eleccionPC="piedra";
} else if(numero==2){
    eleccionPC="papel";
}else{
    eleccionPC="tijera"; }


console.log("Elegiste: " +usuario);
console.log("El PC elegió: " + eleccionPC);

if (usuario==eleccionPC){

    console.log("Es un empate");
} else if ( (usuario == "piedra" && eleccionPC == "tijera") ||
    (usuario == "papel" &&eleccionPC == "piedra") ||
    (usuario == "tijera" &&eleccionPC == "papel")) {
        console.log ("GANASTE!")
    } else{

        console.log("PERDISTE PENDEJO XDDD")
    }

} else{

    console.log("No has introducido una opción valida") 

}
 
EJEMEPLO


let confirmado= confirm("¿Deseas continuar?");

if(!confirmado){
    alert("Operación cancelada");
} else{
    alert ("Operacion aceptada");
}



let opcion = "papel";

switch (opcion) {
    case "piedra":
        console.log("opcion piedra");
        break;
        case "papel":
            console.log("opcion papel");
            break;
            case "tijera":
                console.log("opcion tijera");
                break;
                default:
                console.log ("Elemento no valido");


EJERCICIO 1:


let mes = Number(prompt("¿dime un numero del mes?"));

switch (mes) {
    case 12:
    case 1:
    case 2:
        alert("Es invierno");
        break;
    case 3:
    case 4:
    case 5:
        alert("Es primavera");
        break;
    case 6:
    case 7:
    case 8:
        alert("Es verano");
        break;

    case 9:
    case 10:
    case 11:
        
        alert("Es otoño");
        break;



}
 

EJERCICIO 2:

let menurestaurante = Number(prompt(`¿Que desea?

    1 Hamburguesa (8,50 €)
    2 Pizza (10,00 €)
    3 Ensalada (6,50 €)
    4 Pasta (9,00 €)
    
    
    `));

let nombre;
let precio;
let exito;

switch (menurestaurante) {


    case 1:
        nombre = "Hamburguesa";
        precio = 8.5;
        exito = true;
        break;
    case 2:
        nombre = "Pizza";
        precio = 10.00;
        exito = true
        break;

    case 3:
        nombre = "Ensalada";
        precio = 6.50;
        exito = true;
        break;

    case 4:
        nombre = "Pasta";
        precio = 9.00;
        break;
    default:
        exito = false;
        alert("No ha introducido el plato correcto");

}

if (exito) {

    let cantidad = Number(prompt("¿Cuantas unidades quiere?"));
    let bebida = confirm("¿Quiere bebida?");


    let preciomenu = precio * cantidad;
    let preciototal;

    if (bebida) {

        let preciobebida = cantidad * 2;

        preciototal = preciomenu + preciobebida;
    }

    alert(`
        ====================RESTAURANTE====================
        Plato: ${nombre}
        Cantidad: ${cantidad}
        Precio por plato: ${precio}
        Subtotal: ${preciomenu}
        ----------------------
        Precio Total: ${preciototal}
        `)
}


let nombre= prompt("¿Cual es tu nombre?");
let personaje= prompt(`¿Que personaje deseas:
    
    Guerrero
    Mago
    Arquero
    `).trim();

    let vidajuador=0;
    let fuerzajugador=0;
    let vidaenemigo=100;
    let fuerzaenemigo=Math.floor(Math.random()*(40-20+1)+20);

    switch(personaje.toLowerCase()){

        case"guerrero":
        vidajuador=100;
        fuerzajugador=30;
        
        break;
        case"mago":
        vidajuador=80;
        fuerzajugador=40;
        break;

        case"arquero":
        vidajuador=90;
        fuerzajugador=35;
        break;
        default:

        console.log("No ha introducido una opcion correcta");




        
    }

console.log("primera ronda");

vidaenemigo-=fuerzajugador;
console.log("la vida del enemigo quedo en: "+vidaenemigo);
vidajuador-=fuerzaenemigo;
console.log("la vida del jugador quedo en:" +vidajuador);

if(vidaenemigo==vidajuador){

    console.log("Ha habido un empate");
} else if(vidaenemigo>vidajuador){

    console.log("gano el enemigo");
}else{
    console.log(nombre + "GANASTE");
}


console.log (`

    ========ESTADISTICA========
    JUGADOR:
    Vida: ${vidajuador};
    Fuerza ${fuerzajugador};
    ---------------------
    ENEMIGO:
    Vida: ${vidaenemigo};
    Fuerza: ${fuerzaenemigo};
    
    `) */























