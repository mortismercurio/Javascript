/*function saludar(nombre){

    console.log("Hola " + nombre + " bienvenido al curso de javascript");
}
let minombre = prompt("dime tu nombre");
saludar(minombre);
saludar("Alex");
let misegundonombre = prompt("cual es tu nombre");
saludar (misegundonombre); 
mostrarcabecera("CABECERA");

function mostrarcabecera(estado) {

    console.log(`
        ================
            ${estado}
        ================`)
}

mostrarcabecera("PIE"); 

function lanzardado(){

    console.log(Math.floor(Math.random()*6)+1);
}

for(let i=1; i<=5; i++){

    lanzardado();
}*/
let numero1;
let numero2;
switch (opcion) {

    case 1:
         numero1= Number(prompt("dime el primer numero"));
         numero2= Number(prompt("dime el segundo numero"));
        sumar(numero1,numero2);
        break;
    case 2:
        restar();
        break;
    case 3:
        multiplicar();
        break;
    case 4:
        dividir();
        break;
}

















function sumar(a, b) {

    alert(`la suma de los numeros es: ${a + b}`);
}

function restar(a, b) {

    alert(`la resta de los numeros es: ${a - b}`);

}

function multiplicar(a, b) {

    alert(`la multiplicacion de los numeros es: ${a * b}`);

}

function dividir(a, b) {

    if (b == 0) {
        alert("No se puede dividir entre 0")
    } else {
        alert(`la division de los numeros es: ${a / b}`);
    }



}

