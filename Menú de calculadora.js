const opciones = [1,2,3,0];

let i = 0;
let opcion;

do{

    opcion = opciones[i];

    switch(opcion){

        case 1:
            console.log("Sumar");
            break;

        case 2:
            console.log("Restar");
            break;

        case 3:
            console.log("Multiplicar");
            break;

        case 0:
            console.log("Salir");
            break;
    }

    i++;

}while(opcion !== 0);