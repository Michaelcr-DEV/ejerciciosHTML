let opcion = Number(prompt("ingresa una opcion del 1 al 5: \n 1.-USD \n 2.-EUR \n 3.-JPY \n 4.-GBP \n 5.-CHF"));
let monto = Number(prompt("Ingrese el monto en MXN a convertir"));
let resultado = 0;
let divisa = "";

function convertirDivisa(opcion, monto) {
    switch (opcion) {
        case 1:
            resultado = (monto / 17.52)
            divisa = "USD";
            break;

        case 2:
            resultado = (monto / 20.48)
            divisa = "EUR";
            break;

        case 3:
            resultado = (monto / 0.1115)
            divisa = "JPY"
            break;

        case 4:
            resultado = (monto / 23.71)
            divisa = "GBP"
            break;

        case 5:
            resultado = (monto / 22.35)
            divisa = "CHF";
            break;
        default:
            console.log("Ingresa un dato valido.");
    }

    return resultado.toFixed(2);

}// convertirDivisa

function mostrarResultado() {
    resultado = convertirDivisa(opcion, monto);
    console.log("El monto a convertir es: " + monto + " mxn.");
    console.log("La opción seleccionada: " + opcion + " -> " + divisa);
    console.log("El total convertido es: " + resultado + " " + divisa);

}// mostrarResultado
mostrarResultado();