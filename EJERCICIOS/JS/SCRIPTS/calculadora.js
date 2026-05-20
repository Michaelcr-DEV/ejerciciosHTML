const txtObjetouno = document.getElementById("op1");
const txtOperacion = document.getElementById("operacion");
const txtObjdos = document.getElementById("op2");
const btnAccion = document.getElementById("calcular");
const resultado = document.getElementById("res");


function calcular (){
    const operacion = txtOperacion.value 

    if ((operacion == "+" || operacion == "-" || operacion == "*" || operacion == "/") && !isNaN(op1) || !isNaN(op2)){
        let resultado=0;
        const op1 = parseFloat(txtObjetouno.value);
        const op2 = parseFloat(txtObjdos.value);
        switch(operacion){
          
            case "+":
                resultado= op1 + op2;
                break;

            case "-":
                resultado =  op1 - op2;
                break;
            case "/":
                resultado = op1 / op2;
                break;
            case "*":
                resultado = op1 * op2;
                break;
        }




        res.innerText = "=" + resultado
    } else {
        res.style ="color:red"
        res.innerText = "calculo imposible"
    }

}