//const precision = [7.44352, 6.77856, 3.89584, 9.00123, 5.99123];




//let tresDecimales = precision.map((Numero) =>Number( Numero.toFixed(3)));
//console.log(tresDecimales);




const usuarios = ["@JaneDoe67", "@DeafToneMXN", "@Sea_fl0wer"];

let minusculas = usuarios.map((usuario) => usuario.toLowerCase());
console.log(minusculas);

const pares = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20];

let impares = pares.map((numero) => numero + 1);
console.log(impares);

let i=10;
const numeros = [];

    
do{
    numeros.push(i);
    console.log(numeros);

}while(i<=0, i--)
