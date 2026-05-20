
/*for(let i = 1 ; i <=100 ; i++){
    
    if(i % 3 === 0 && i % 5 === 0){
         console.log(`FizzBuzz`)
    }else if(i % 5 === 0 ){
        console.log(`Buzz`)
    }else if (i % 3 === 0 ){
        console.log(`Fizz`)
    }else{
        console.log(i);
    }

}*/

//////////////////Fibonacci

let numero1=0;
let numero2=1;
let resultado;
console.log(numero1)
for(let i = 0 ; i<50 ; i++){
    resultado=numero1+numero2
    console.log(resultado)
    numero1=numero2
    numero2= resultado
}