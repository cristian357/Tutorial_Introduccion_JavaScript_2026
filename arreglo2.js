console.log("---------------------------------------------------------------------------");
/*
Verifica si existe "Laptop".
Verifica si existe "Tablet".
Obtén la posición de "Monitor".
Encuentra el primer producto con más de 7 letras.
Encuentra la posición del primer producto con más de 7 letras.
Verifica si algún producto tiene más de 10 letras.
Verifica si todos los productos tienen más de 4 letras.
*/
const productos = ["Mouse", "Teclado", "Monitor", "Impresora", "Laptop"];
console.log("existe Laptop "+productos.includes("Laptop"));
console.log("existe Tablet "+productos.includes("Tablet"));
console.log("la posicion de Monitor es "+productos.indexOf("Monitor"));
console.log("el primer producto con más de 7 letras "+productos.find((n)=>n.length>7));
console.log("la posicion del producto con mas 7 letras es "+productos.findIndex((n)=>n.length>7));
console.log("algún producto tiene más de 10 letras "+productos.find((n)=>n.length>10));
console.log("todos los productos tienen más de 4 letras "+productos.every((n)=>n.length>4));
console.log("---------------------------------------------------------------------------");
/*
Encuentra la primera edad mayor a 20.
Encuentra la posición de la primera edad mayor a 20.
Verifica si existe alguna edad menor a 10.
Verifica si todas las edades son mayores o iguales a 12.
Verifica si existe la edad 30
*/
const edades = [12, 18, 25, 30, 15, 40];
console.log("la primera edad mayor a 20 "+edades.find((n)=>n>20));
console.log("la posicion de la primera edad mayor a 20 "+edades.findIndex((n)=>n>20));
console.log("10 existe "+edades.includes(10));
console.log("si todas las edades son mayores o iguales a 12 "+edades.every((n)=>n>=12));
console.log("existe la edad 30 "+edades.includes(30));
console.log("---------------------------------------------------------------------------");
/*
Encuentra la primera nota mayor a 4.
Encuentra la posición de la primera nota mayor a 4.
Verifica si alguna nota es menor a 3.
Verifica si todas las notas son mayores a 2.
Verifica si existe la nota 5.0.
*/
const notas = [3.5, 4.2, 2.8, 5.0, 4.7];
console.log("la primera nota mayor a 4 "+notas.find((n)=>n>4));
console.log("la posicion de la primera nota mayor a 4 "+notas.findIndex((n)=>n>4));
console.log("si alguna nota es menor a 3 "+notas.some((n)=>n<3));
console.log("si todas las notas son mayores a 2 "+notas.every((n)=>n>2));
console.log("si existe la nota 5.0 "+notas.includes(5.0));
console.log("---------------------------------------------------------------------------");
/* 
Verifica si existe "Luis".
Obtén la posición de "Pedro".
Encuentra el primer nombre con más de 5 letras.
Encuentra la posición del primer nombre con más de 5 letras.
Verifica si algún nombre tiene más de 8 letras.
Verifica si todos los nombres tienen más de 2 letras.
*/
const nombres = ["Ana", "Carlos", "Luis", "Valentina", "Pedro"];
console.log("existe "+nombres.includes("Luis"));
console.log("la posicion de pedro "+nombres.indexOf("Pedro"));
console.log("nombre con más de 5 letras "+nombres.find((n)=>n.length>5));
console.log("si algún nombre tiene más de 8 letras "+nombres.some((n)=>n.length>8));
console.log("si todos los nombres tienen más de 2 letras "+nombres.every((n)=>n.length>2)); 