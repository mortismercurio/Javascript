/* Ejercicio 1 y 2
let nombre = prompt("Introduce tu nombre");
let apellido = prompt("Introduce tus apellidos");
let edad = Number(("Introduce tu edad"));
let localidad = prompt ("Introduce tu localidad");
let profesion = prompt ("Introduce su profesion");



console.info("---FICHA PERSONAL--");

console.log("nombre, " + nombre );

console.log("apellido, " + apellido);

console.log("edad, " + edad);
console.log("localidad, " + localidad);
console.log("profesion, " + profesion );

console.info("------------------------");

Ejercicio 4: CALCULADORA

let numero1 = Number(prompt("introduce el primer numero"));
let numero2 = Number(prompt("introduce el segundo numero"));

let suma = numero1 + numero2;
console.log("la suma es " + suma);

let resta = numero1 - numero2;
console.log("la resta es " + resta);

let multiplicacion = numero1 * numero2;
console.log("la multiplicacion es " + multiplicacion);

let division = numero1 / numero2;
console.log("la division es "  + division);

EJERCICIO 5: AREA Y PERIMETRO DEL RECTANGULO

let base =  Number(prompt("introduce la base del rectangulo"));
let altura = Number( prompt("introduce la altura del rectangulo"));

let area = base * altura;
let perimetro = 2 * (base + altura);

console.info("---Rectangulo---");

console.log("Base: " + base + " cm" );

console.log("Altura: " + altura + " cm");

console.log("Area: " + area + " cm2");

console.log("Perimetro: " + perimetro + "cm"); 

EJERCICIO 6

let nombre = prompt("Introduce tu nombre");
let nota1 = Number(prompt("dime tu primera nota"));
let nota2 = Number(prompt("dime tu segunda nota"));
let nota3 = Number(prompt("dime tu tercera nota"));

let media = (nota1 + nota2 + nota3) / 3;

console.log("tu primera nota es: " + nota1);
console.log("tu segunda nota es: " + nota2);
console.log("tu tercera nota es: " + nota3);

console.log("Tu nombre es: " + nombre  + "tu nota  media es " + media);


let producto = prompt("Introduce producto");
let precio =  Number(prompt("Introduce precio"));
let cantidad = Number(prompt("Introduce la cantidad"));

let total = cantidad * precio;

console.log("---TICKET DE COMPRA---");
console.log("Producto: " + producto);
console.log("Precio: " + precio);
console.log("cantidad" + cantidad);
console.log("Importe total: " + total + " euros"); 

let horas = Number(prompt("Introduce una cantidad de horas"));

let minutos = (horas * 60);
let segundos = (minutos * 60);

console.log ("tiempo introducido en horas: " + horas);
console.log ("tiempo introducido en minutos: " + minutos);
console.log ("tiempo introducido en segundos: " + segundos); 

let radio = Number(prompt("Introduce el radio"));
const PI = (3.14);

let area = PI * radio**2;
let perimetro = 2 * PI * radio;

console.log("radio: " + radio + "cm");


console.log(  "Area: "+PI * radio **2);

console.log("Perimetro: "+ 2 * PI * radio); 


let caramelos =  Number(prompt ("¿Cuantos caramelos tienes?"));

let cantidad = Number(prompt ("¿Cuantas personas sois?"));

let division = caramelos % cantidad;

console.log("Se reparten: "+ cantidad + " caramelos" + " y sobran: " +  division +  " caramelos"); 



let caja = 200;
let venta1 = Number(prompt("Dime el importe de la primera venta: "));
console.log ("la primera venta es:" + venta1);
console.log("Dinero en caja: " + (caja+=venta1));



let venta2 = Number(prompt("Dime el importe de la segunda venta: "));
console.log ("la segunda venta es:" + venta2);
console.log("Dinero en caja: " + (caja+=venta2));


let venta3 = Number(prompt("Dime el importe de la tercera venta: "));
console.log ("la tercera venta es:" + venta3);
console.log("Dinero en caja: " + (caja+=venta3));


let devolucion = Number(prompt("Dime el importe de la devolucion: "));
console.log("El importe de la devolucion es: " + devolucion);
console.log("Queda en caja:" + (caja-=devolucion));

let total = caja + venta1 + venta2 + venta3;

console.log("el importe de la caja es: " + caja); */



























