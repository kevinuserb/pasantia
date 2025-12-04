const prompt = require('prompt-sync')();

let numero1 = Number(prompt("ingrese numero 1 "));
let numero2 = Number(prompt("Ingrese numero 2 "));

let suma = numero1 + numero2;
console.log("la suma es: " + suma);

let resta = numero1 - numero2;
console.log("la resta es: " + resta);   

let multiplicacion = numero1 * numero2;
console.log("la multiplicacion es: " + multiplicacion); 

let division = numero1 / numero2;
console.log("la division es: " + division);
