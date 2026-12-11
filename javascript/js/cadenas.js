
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
console.log(texto.replaceAll(palabrasustituir,nuevapalabra)); 

let nombre=prompt("dame el nombre");
let apellido1=prompt("dame el primer apellido");
let apellido2=prompt("dame el segundo apellido");

let  formato1=nombre.charAt(0).toUpperCase() + nombre.substring(1).toLowerCase();
console.log("nombre:" +formato1);


let formato2=apellido1.charAt(0).toUpperCase() + apellido1.substring(1).toLowerCase();
console.log("Primer apellido:" +formato2);

let formato3=apellido2.charAt(0).toUpperCase() + apellido2.substring(1).toLowerCase();

console.log("segundo apellido:" +formato3); 

EJERCICIO 10:

let numerotarjeta= (prompt("Dime un numero de tarjeta de 16 digitos: "));
let numerosecreto="*".repeat(12)+numerotarjeta.slice(12);
console.log("Numero de tarjeta: " + numerosecreto.slice(12));

EJERCICIO 11:

let producto= prompt("dime un producto");
let categoria= prompt("dime la categoria");

console.log("categoria: " +categoria.substring(0, 3).toUpperCase());
console.log("producto: " +producto.substring(0, 3).toUpperCase());





let n1=Math.floor(Math.random()*10);
let n2=Math.floor(Math.random()*10);
let n3=Math.floor(Math.random()*10);
let n4=Math.floor(Math.random()*10);
let n5=Math.floor(Math.random()*(9999-1000+1))+1000;





console.log(categoria+"-"+producto+"-"+n1+n2+n3+n4);  


EJERCICIO 1:

let nombre=prompt("Nombre de la persona destinataria").trim();
let tipoflor=prompt("tipo de flor:").trim();
let precioflor=Number(prompt("¿Que precio tiene cada flor?: "));
let numeroflor=Number(prompt("¿Cuantas flores quiere?"));
const ENVOLTORIO=2.5;
let preciofinal=(numeroflor*precioflor+ENVOLTORIO);


console.log(`
=====================================
               PEDIDO FLORES
=====================================

Para: ${nombre.toUpperCase()}
Tipo de flor: ${tipoflor.charAt(0).toUpperCase()+tipoflor.substring(1).toLowerCase()}
Numero de flores: ${numeroflor}
precio por flor: ${precioflor} €
Envoltorio: ${ENVOLTORIO} €

=====================================

Total del pedido: ${(numeroflor*precioflor+ENVOLTORIO).toFixed(2)}€

=====================================

`) 



let nombre=prompt("Nombre de la persona");
let titulo=prompt("dime el titulo del libro");
let autor=prompt("dime el autor del libro");
let numeropaginas=prompt("dime el numero de paginas");
let c1=Math.floor(Math.random()*10);
let c2=Math.floor(Math.random()*10);
let c3=Math.floor(Math.random()*10);


console.log (`Tu codigo de prestamo es: ${ (nombre.trim().substring(0, 3).toUpperCase() )} - ${(titulo.trim().substring(0, 3).toUpperCase())}`);



let respuesta= confirm("¿Desea continuar?");

console.log(respuesta);
console.log(typeof respuesta);*/


let nombre= prompt("Introduce tu nombre");
let suscripcion= confirm("Deseas recibir info");
console.log(typeof suscripcion);





























