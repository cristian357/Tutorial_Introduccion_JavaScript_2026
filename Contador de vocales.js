function contarVocales(texto){

    let contador = 0;

    texto = texto.toLowerCase();

    for(let letra of texto){

        if("aeiou".includes(letra)){
            contador++;
        }
    }

    return contador;
}

console.log(contarVocales("Hola Mundo"));
console.log(contarVocales("JavaScript"));
console.log(contarVocales("Programación"));