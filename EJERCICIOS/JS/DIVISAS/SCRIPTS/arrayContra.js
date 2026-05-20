const arreglo=["admin","clave1234","pass","Supersegura123"];
//const result= arreglo.filter((contra) => contra.length>8);
console.log(arreglo)
for(let i = 0 ; i<arreglo.length; i++){
    
    if(arreglo[i].length >8){
    console.log(i + ".-"+"Contraseña --"+arreglo[i]+"-- válida")
}else{
    console.log(i + ".-"+"Contraseña --"+arreglo[i]+"-- no válida")
}
}