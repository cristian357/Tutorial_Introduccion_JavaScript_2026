const edad = 16;
const conAcompañante = true;

if (edad < 13) {
  console.log("No puede entrar");
} else if (edad < 18) {
  if (conAcompañante) {
    console.log("Puede entrar con acompañante");
  } else {
    console.log("No puede entrar solo");
  }
} else {
  console.log("Puede entrar solo");
}