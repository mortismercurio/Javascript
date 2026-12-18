/*let numero=1;
while(numero<= 5){

    console.log(numero);
    numero++;
}

 let numero=1;
while(numero<= 5){

    console.log(numero);
    numero++;
} 

    let contador=1;
    while(contador<=5){

        console.log(contador);
        contador
    } 
        



let nota= Number(prompt("Introduce una nota entre 0 y 10"));

while(isNaN(nota)|| nota<0||nota>10){

alert("la nota introducida no es valida");

nota=Number(prompt("Introduce nuevamente la nota"));
}

alert(`La nota introducida es ${nota}` ); 


EJERCICIO 1:

 

    let numero= Number(prompt("Introduce un numero"));

    while(numero){

        console.log(numero);
        numero--;


    }
    
    console.log("DESPEGUE"); 

 
EJERCICIO 2: 
    let numero=2

    while(numero <=50){

        console.log(numero);
        numero+=2;
    } 
/*
EJERCICIO 3:




let numero= Number(prompt("dime un numero"));
let contador=1;
let acumulador=0;

 

while(contador<=numero) {

  acumulador+=contador;
  contador++;

   
}
console.log(`Numero introducido:${numero} 
Suma total:${acumulador}`);





const PASS="contraseña";
let passusuario= prompt("Introduce la contraseña");

while(passusuario!==PASS&&passusuario!=="FIN"){
alert("Contraseña incorrecta. Vuelve a introducirla");
passusuario=prompt("Introduce la contraseña de nuevo o escribe fin para terminar");


}

if(passusuario=="FIN"){
alert("Ha cancelado el acceso")

} else{
alert("Acceso autorizado");  
}
OTRA FORMA DE HACERLO


const PASS = "contraseña";
let passusuario = prompt("Introduce la contraseña");
let contador = 2;

while (passusuario !== PASS && contador > 0) {

    alert(`Contraseña incorrecta. Vuelve a introducirla. Quedan ${contador} intentos.`);
    passusuario = prompt("Introduce la contraseña de nuevo ");

    contador--;
}
if (passusuario == PASS) {
    alert("Acceso autorizado");

} else {
    alert("Agotaste los intentos");
}


let nombre= prompt("Dime tu nombre");

let numeronotas= Number(prompt(" Introduce el numero calificaciones"));
let nota;
let sumatorio=0;
let posicion=1;


while(posicion<=numeronotas){
    
    nota=Number(prompt("Ingresa la nota: "));
alert(`Nota${posicion}:${nota}`)
sumatorio+=nota;
posicion++;
}

let media=sumatorio/numeronotas;
prompt(`La nota media es:  ${media.toFixed(2)}`);

document.getElementById("nombrehtml").innerHTML=`<strong>${nombre}</strong>`;
document.getElementById("nota").textContent="Tengo "+numeronotas+"notas ";
document.getElementById("media").textContent=media.toFixed(2);



EJEMPLO 1
let numero=1;

do{
    console.log(numero);
    numero++;
} while (numero<=5);


EJEMPLO 2

let numero=10;

do{
    console.log(numero);
    numero++;

} while (numero<=5);



EJERCICIO 1 DO...... WHILE:

let passusuario;

do{
    passusuario=prompt("Introduce una contraseña de 8 caracteres");
if(passusuario !== null&&passusuario.length>8){

    alert("Bienvenido");
}

} while(passusuario!==null&&passusuario.length<8);

if(passusuario===null){

alert("No ha introducido ningun valor");

}


let lanzamiento;

let suma=0;

do {lanzamiento=Math.floor(Math.random()*2);

   
suma+=1;
if(lanzamiento===0){
    console.log(`Salida del lanzamiento ${suma}: Cara`);
}
else{
 console.log(`Salida del lanzamiento ${suma}: Cruz`);

}

} while(lanzamiento!=1);



let nombre;

let precio;
let contador = 0;
let acumulador = 0;
let continuar;

do {
    nombre = prompt("Indique el nombre del producto");
    precio = Number(prompt("Indique el precio del producto"));
    contador++;
    acumulador = acumulador + precio;
    continuar = confirm("¿Desea añadir otro?");

    document.getElementById("compra").innerHTML+=`<p>${nombre}: ${precio.toFixed(2)}</p>`

 } while (continuar);


  document.getElementById("compra").innerHTML+=`<p>======================================</p>
  <p> Total de productos: ${contador}</p>
  <p> Total de producto: ${acumulador} €</p>`





let contador = 5;
let secreto = Math.floor(Math.random() * 20) + 1;
let numero;
do {
    numero = prompt("Introduce un numero secreto del 1 al 20");
    console.log(numero);
    if (numero != null) {
        contador--;
        if (numero > secreto) {
            alert(`El numero es demasiado bajo. Te quedan ${contador} intentos`);

        } else if (numero < secreto) {
            alert(`El numero es demasiado alto. Te quedan ${contador} intentos`);
        } else {
            alert("Lo adivinaste");
        }
    }

    } while (numero !== null && contador > 0 && numero != secreto);




let opcion;
let saldoinicial = 500;
let cantidad;
let ingresos = 0;
let retiradas = 0;
let totalingresos = 0;
let totalretiradas = 0;

do {

    opcion = Number(prompt(`===== CAJERO =====
                           1. Consultar saldo
                           2. Ingresar dinero
                           3. Retirar dinero
                           0. Salir
                           
                           
                           Selecione una opcion
        
        
        
                                                `));

    switch (opcion) {
        case 1:
            alert("Has seleccionado Consultar saldo:" + saldoinicial);
            break;
        case 2:
            cantidad = Number(prompt("¿Cuanto dinero quiere ingresar?"));
            if (cantidad > 0) {

                saldoinicial += cantidad;
                ingresos++;
                totalingresos += cantidad;

                alert("Actualmente tienes: " + saldoinicial + "€");
            } else {
                alert("Has ingresado una cantidad erronea");
            }

            break;
        case 3:
            cantidad = Number(prompt("¿Cuanto dinero quiere retirar?"));

            saldoinicial -= cantidad;
            retiradas++;
            totalretiradas += cantidad;
            if (cantidad > 0 && saldoinicial > cantidad) {
                saldoinicial -= cantidad;
                alert("Actualmente tienes: " + saldoinicial + "€");
            } else {
                alert("No tienes saldo suficiente");
            }




            break;
        case 0:
            alert("Hasta pronto");
            break;
        default:
            alert("Opción incorrecta");
    }
} while (opcion !== 0);

console.log(`====== RESUMEN DE OPERACIONES ======
    Saldo inicial: 500.00 €

    Numero de ingresos: ${ingresos}

    Total ingresado: ${totalingresos}

    Numero de retiradas: ${retiradas}

    Total retirado: ${totalretiradas}

    Saldo final: ${saldoinicial}`

)


for(let i =1; i<=10; i++){
    console.log(i);
}




let palabra ="javascript";

for(let i=0; i < palabra.length; i++){
    console.log(`Posicion ${i}: ${palabra.charAt(i)}`);
}



EJERCICIO 1 DE BUCLES (FOR):

for(let i=3; i<=100; i+=3){

    console.log(i); 


    EJERCICIO 2: POTENCIAS 

let numero = Number(prompt("Indica un numero entero positivo"));

for (let i = 1; i <= numero; i++) {

    console.log(`${i} | ${i**2} | ${i**3}`)
    
}
EJERCICIO 3: FACTORIALES



let numero = parseInt(prompt("Introduce un numero entero entre el 0 y el 10"));
let factorial = 1;

if (numero == 0) {
    console.log(`${numero} != 1`);


} if (numero >= 0 && numero < 11) {
    for (let i = 1; i <= numero; i++) {

        factorial *= i;
        console.log(`${numero} != ${i}`);
        alert(`El factorial de ${numero} = ${factorial}`);

    }
    console.log(`${numero} != ${factorial}`);
} else {

    console.log("No es el  numero correcto");
}

*/


