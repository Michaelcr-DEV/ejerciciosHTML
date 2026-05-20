const cantidad = parseFloat(prompt(`Ingresa la cantidad que deseas convertir`));
let valorFinal = 0;
let div= "";
let divisa = parseInt(prompt(`Ingresa el numero de la divisa a la que deseas convertir tus MXN
    1.-USD
    2.-EUR
    3.-JPY
    4.-GBP
    5.-CHF`));

function conversorDivisas() {

    if (divisa === 1) {
        valorFinal = cantidad / 17.51;
        div= "USD";

    } else if (divisa === 2) {
        valorFinal = cantidad / 20.48;
        div= "EUR";

    } else if (divisa === 3) {
        valorFinal = cantidad / 0.11;
        div = "JPY";
        
    } else if (divisa === 4) {
        valorFinal = cantidad / 23.70;
        div= "GBP";

    } else if (divisa === 5) {
        valorFinal = cantidad / 22.34;
        div= "CHF";

    } else {
        prompt(`Opción no válida. Por favor selecciona un número del 1 al 5.`)
    }
    return valorFinal.toFixed(2);
}//conversordivisas

function mostrarResultado(){
    resultado = conversorDivisas(valorFinal);
    console.log("El monto a convertir es: " + cantidad + " mxn.");
    console.log("La opción seleccionada: " + " -> " + div);
    console.log("El total convertido es: " + valorFinal + " " + div);

}// mostrarResultado
mostrarResultado();