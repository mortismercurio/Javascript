
/*let texto = "Javascript";


console.log(texto.charAt(0));
console.log(texto.charAt(4));

let texto = "Aprendiendo javascript";

console.log(texto.indexOf("Javascript"));
console.log(texto.indexOf("Python"));
console.log(texto.includes("Java"));
console.log(texto.includes("Python")); 

let saludo = "Hola Hola Hola";

console.log(saludo.lastIndexOf("Hola"));
console.log(saludo.lastIndexOf("Hola")); 

let texto = "Javascript";


console.log(texto.slice(0, 4));
console.log(texto.substring(0, 4));


console.log(texto.slice(4));
console.log(texto.substring(4));


console.log(texto.slice(-6)); 


let texto = "Hola mundo, Hola mundo";
console.log(textp.replace("mundo"));

 EJERCICIO 1

let texto = ("Hola Mundo");

console.log("Ejemplo de resultado: ");
console.log("Frase: " + texto);
console.log("Numero de caracteres: " + texto.length);
console.log("Mayusculas: " + texto.toUpperCase());
console.log("Minusculas: " + texto.toLowerCase());
console.log("Primer caracter: " + texto.charAt(0));
console.log("Ultimo caracter: " + texto.charAt(9)); 

EJERCICIO 2

let nombre  =  prompt("Dime tu nombre");
let apellido = prompt("Dime tu apellido");
let localidad = prompt("Dime tu apellido");

console.log("Tu nombre es: " + nombre.trim().toUpperCase() );
console.log("Tu apellido es: " + apellido.trim().toUpperCase() );
console.log("Tu localidad es: " + localidad.trim().toUpperCase() );  

EJERCICIO 3:

let nombre  =  prompt("Dime tu nombre");
let apellido1 = prompt("Dime tu primer apellido");
let apellido2 = prompt("Dime tu segundo apellido");

console.log("Ejemplo de resultado: ");

console.log("Nombre: " + nombre);
console.log("Apellido: " + apellido1);
console.log("Apellido: "+ apellido2);

console.log("Iniciales: " + nombre.trim().charAt(0).toUpperCase(0)+ "." + apellido1.trim().charAt(0).toUpperCase(0) + "." + apellido2.trim().charAt(0).toUpperCase(0) + "."); 

EJERCICIO 4:


let nombre  =  prompt("Dime tu nombre");
let apellido1 = prompt("Dime tu primer apellido");

console.log("Tu usuario es: " + nombre.trim().substring(0, 3).toLowerCase().slice() + apellido1.trim().substring(0, 3).toLowerCase());



let frase = prompt("Busca una frase");
let palabra = prompt("Busca una palabra");

console.log(frase.includes(palabra));
console.log(frase.indexOf(palabra));
console.log(frase.lastIndexOf(palabra)); 

let frase = prompt("Busca una frase");
let palabra = prompt("Busca una palabra");

console.log(frase.includes(palabra));
console.log(frase.indexOf(palabra));


let exito=frase.toLocaleLowerCase().includes(palabra.toLocaleLowerCase());

let coincide=frase.indexOf(palabra);
let ultima=frase.lastIndexOf(palabra);

(coincide==ultima)? console.log("solo hay una aparicion de la palabra en la posicion" + coincide):console.log("la ultima posicion empieza en: " + ultima);

(coincide===-1)?console.log("No hay coincidencias"):console.log("la primera coincidencia empieza en la posicion: " + coincide);
(exito)? console.log("la palabra SI aparece"): console.log("la palabra NO aparece");

let correo = prompt("dime el correo electronico: ").trim().toLocaleLowerCase();


console.log("correo:"+correo);

let quit_arroba = correo.indexOf("@");
let last_dominio = correo.lastIndexOf(".");

medio = correo.substring(quit_arroba+1,last_dominio);
console.log("Usuario: "+correo.slice(0,quit_arroba));
console.log("Dominio: "+correo.slice(0,quit_arroba+1));
console.log("Tipo de correo: "+correo.slice(0,quit_arroba)); 

EJERCICIO 8:

let texto= prompt("dame un texto");
let palabrasustituir= prompt("dame  palabra a cambiar");
let nuevapalabra= prompt("dame la nueva palabra");
console.log(texto.replaceAll(palabrasustituir,nuevapalabra)); */

let nombre=prompt("dame el nombre");
let apellido1=prompt("dame el primer apellido");
let apellido2=prompt("dame el segundo apellido");

let  formato1=nombre.charAt(0).toUpperCase() + nombre.substring(1).toLowerCase();
console.log("nombre:" +formato1);


let formato2=apellido1.charAt(0).toUpperCase() + apellido1.substring(1).toLowerCase();
console.log("Primer apellido:" +formato2);

let formato3=apellido2.charAt(0).toUpperCase() + apellido2.substring(1).toLowerCase();
console.log("segundo apellido:" +formato3);



















