/*
| Método      | ¿Qué hace?                                       |
| ----------- | ------------------------------------------------ |
| includes()  | Busca si existe un valor                         |
| indexOf()   | Devuelve la posición de un valor                 |
| find()      | Devuelve el primer valor que cumple              |
| findIndex() | Devuelve la posición del primer valor que cumple |
| some()      | Verifica si al menos uno cumple                  |
| every()     | Verifica si todos cumplen                        |

*/
console.log("----------------------------------------------");
/*
Verifica si existe el número 15.
Verifica si existe el número 30.
Obtén la posición del número 20.
*/
const numeros = [5, 10, 15, 20, 25];
console.log("el 15 existe "+numeros.includes(15));
console.log("el 30 existe "+numeros.includes(30));
console.log("la posicion del 20 es "+numeros.indexOf(20));
console.log("----------------------------------------------");
/*
Encuentra la primera edad mayor a 18.
Encuentra la posición de la primera edad mayor a 18.
*/
const edades = [12, 17, 20, 15, 30];
console.log("la primera edad mayor de 18 es "+edades.find((n)=> n>18));
console.log("la primera presona mayor de 18 esta ubicada en la posicion "+edades.findIndex((n)=> n>18));
console.log("----------------------------------------------");
/*
Verifica si existe alguna nota mayor a 4.
Verifica si todas las notas son mayores a 2.
*/
const notas = [2.5, 3.0, 4.5, 1.8, 5.0];
console.log("existe alguna nota mayor a 4 "+notas.some((x)=>x>4.0));
console.log("todas las notas son mayor a 2 "+notas.every((x)=> x>2));
console.log("----------------------------------------------");
/*
Verifica si existe "Pedro".
Obtén la posición de "Luisa".
Verifica si algún nombre tiene más de 5 letras.
*/
const nombres = ["Ana", "Juan", "Pedro", "Luisa","cristian"];
console.log("pedro existe "+nombres.includes("Pedro"));
console.log("la posición de Luisa "+nombres.indexOf("Luisa"));
for (let i = 0; i < nombres.length; i++) {
    if(nombres[i].length>5){
        console.log("el nombre "+nombres[i]+" ddiene mas de 5 letras")
    }
}
console.log("----------------------------------------------");
/*
Busca si existe "Monitor".
Busca la posición de "Teclado".
Encuentra el primer producto que tenga más de 7 letras.
Encuentra la posición del primer producto que tenga más de 7 letras.
*/
const productos = ["Mouse", "Teclado", "Monitor", "Impresora"];
console.log("existe monitor "+productos.includes("Monitor") );
console.log("la posicion de teclado es "+productos.indexOf("Teclado"));
console.log("producto que tenga más de 7 letras "+productos.find((n)=>n.length>7));
console.log("la posición del primer producto que tenga más de 7 letras "+productos.findIndex((n)=>n.length>7));
console.log("----------------------------------------------");
const arr = [8, 12, 16, 20];

arr.includes(16);
//true
arr.indexOf(20);
//3
arr.find((n) => n > 10);
//12
arr.findIndex((n) => n > 15);
//2
arr.some((n) => n > 18);
//true
arr.every((n) => n > 5);
//true

