function pesosADolares(pesos, tasa = 4100){
    return (pesos / tasa).toFixed(2);
}

console.log(pesosADolares(100000));
console.log(pesosADolares(500000));
console.log(pesosADolares(1000000, 4000));