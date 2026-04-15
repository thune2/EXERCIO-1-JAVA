const soma = (num1, num2) => num1+ num2;
const subtrai =(num1, num2 )=> num1 - num2;
const mutiplica = (num1, num2) => num1 * num2;
const divide =(num1, num2) => num1 / num2;

const mostraResutado =(num1, num2) => {
    console.log(`[Soma] entre ${num1} e ${num2}:`, soma(num1, num2));
    console.log(`[Subtrai] entre ${num1} e ${num2}:`,subtrai(num1, num2));
    console.log(`[mutiplica] entre ${num1} e ${num2}:`, mutiplica(num1, num2));
    console.log(`[Divide] entre ${num1} e ${num2}:`, divide(num1, num2));

}

mostraResutadoResultado(10, 5)
