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

*/