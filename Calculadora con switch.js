const num1 = 10;
const num2 = 5;
const operador = "+";

switch (operador) {
  case "+":
    console.log(num1 + num2);
    break;

  case "-":
    console.log(num1 - num2);
    break;

  case "*":
    console.log(num1 * num2);
    break;

  case "/":
    if (num2 === 0) {
      console.log("No se puede dividir entre 0");
    } else {
      console.log(num1 / num2);
    }
    break;

  default:
    console.log("Operador inválido");
}