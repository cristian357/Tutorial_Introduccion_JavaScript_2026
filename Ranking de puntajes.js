const puntajesOriginales = [45, 89, 12, 56, 100, 23, 74];
console.log("Puntajes originales:", puntajesOriginales);

const copiaPuntajes = [...puntajesOriginales];

copiaPuntajes.sort((a, b) => b - a);
console.log("Ordenados de mayor a menor:", copiaPuntajes);

const top3 = copiaPuntajes.slice(0, 3);
console.log("Top 3 de puntajes:", top3);

const sumaTop3 = top3.reduce((acumulador, puntaje) => acumulador + puntaje, 0);
const promedioTop3 = sumaTop3 / top3.length;

console.log("Suma de los Top 3:", sumaTop3);
console.log("Promedio de los Top 3:", promedioTop3.toFixed(2));