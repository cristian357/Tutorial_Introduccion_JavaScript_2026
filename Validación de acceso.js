/*
Un sistema deja entrar si: el usuario es mayor de edad Y tiene cuenta activa, O si
es administrador. Crea las variables booleanas, usa operadores lógicos (&&, ||) y
guarda el resultado en puedeEntrar. Imprime el resultado y prueba al menos tres
combinaciones distintas.
*/
let edad = 20;
let cuentaActiva = true;
let esAdmin = false;

let puedeEntrar = (edad >= 18 && cuentaActiva) || esAdmin;

console.log("¿Puede entrar?", puedeEntrar);