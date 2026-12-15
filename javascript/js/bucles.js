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

EJERCICIO 3:

let numero = Number(prompt("dime la tabla de multiplicar"));
let contador = 0;
while (contador <= 10) {
    console.log(`${numero} X ${contador} = ${numero * contador}`);

    contador++;


} */


    let numero= Number(prompt("dime un numero"));
    let contador=1;
    let acumulador=0;

    

    while(contador<=numero) {

      acumulador+=contador;
      contador++;

       
    }
 console.log(`Numero introducido:${numero} 
    Suma total:${acumulador}`);




