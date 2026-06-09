const contraseñas = [
  "hola",
  "123",
  "abc12345",
  "ContraseñaFuerte2026"
];

let i = 0;

while (contraseñas[i].length < 8) {
  console.log("Descartada:", contraseñas[i]);
  i++;
}

console.log("Contraseña válida:", contraseñas[i]);