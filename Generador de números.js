let numero;
let intentos = 0;

do {
  numero = Math.floor(Math.random() * 100) + 1;
  console.log(numero);
  intentos++;
} while (numero >= 10);

console.log("Intentos:", intentos);