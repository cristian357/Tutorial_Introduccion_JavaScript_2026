const nombre = " pEDRO peRez ";

const limpio = nombre.trim();

const palabras = limpio.split(" ");

const resultado = palabras.map(p =>
    p.charAt(0).toUpperCase() +
    p.slice(1).toLowerCase()
);

console.log(resultado.join(" "));