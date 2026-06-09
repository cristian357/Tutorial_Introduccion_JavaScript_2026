/* 
Un empleado gana 2.000.000 mensuales. Calcula su quincena (la mitad),
descuenta 4% de salud, 4% de pensión y un préstamo de 100.000. Usa operadores
aritméticos y de asignación compuesta (-=). Imprime el salario bruto, cada
deducción y el neto final.
*/
let sueldo=2000000;
let quincena=sueldo/2;
let salud = quincena * 0.04;
let pension = quincena * 0.04;
let prestamo = 100000;
neto = quincena;

neto -= salud;
neto -= pension;
neto -= prestamo;

console.log("Salario mensual:", sueldo);
console.log("Quincena:", quincena);
console.log("Descuento salud:", salud);
console.log("Descuento pensión:", pension);
console.log("Préstamo:", prestamo);
console.log("Pago neto:", neto);