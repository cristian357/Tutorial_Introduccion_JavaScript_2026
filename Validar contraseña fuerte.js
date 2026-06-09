const contraseñas = [
    "hola",
    "123",
    "abc12345",
    "ContraseñaFuerte2026"
];

let i = 0;
let descartadas = 0;

while(i < contraseñas.length){

    if(contraseñas[i].length >= 8){
        console.log("Contraseña válida:", contraseñas[i]);
        break;
    }

    descartadas++;
    i++;
}

console.log("Descartadas:", descartadas);