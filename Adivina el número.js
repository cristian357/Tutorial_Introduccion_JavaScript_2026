const numeroSecreto = 25;
const intentos = [10, 15, 25];

let i = 0;

while (intentos[i] !== numeroSecreto) {
  console.log("Intento incorrecto:", intentos[i]);
  i++;
}

console.log("¡Número acertado!");
console.log("Intentos:", i + 1);