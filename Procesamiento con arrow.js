const numeros =
[12, 45, 67, 23, 89, 11, 56, 34];

const mayores =
numeros.filter(n => n > 30);

console.log("Mayores:", mayores);

const multiplicados =
mayores.map(n => n * 2);

console.log("Multiplicados:", multiplicados);

const suma =
multiplicados.reduce(
    (acum, n) => acum + n,
    0
);

console.log("Total:", suma);