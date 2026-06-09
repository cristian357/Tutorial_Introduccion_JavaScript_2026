function imprimirReloj(){
    console.log(new Date().toLocaleTimeString());
}

function imprimirFraseDelDia(){

    const frases = [
        "Nunca te rindas",
        "Sigue aprendiendo",
        "Todo esfuerzo vale la pena",
        "Confía en ti",
        "Hoy será un gran día"
    ];

    const aleatorio =
        Math.floor(Math.random() * frases.length);

    console.log(frases[aleatorio]);
}

imprimirReloj();
imprimirFraseDelDia();

imprimirReloj();
imprimirFraseDelDia();

imprimirReloj();
imprimirFraseDelDia();