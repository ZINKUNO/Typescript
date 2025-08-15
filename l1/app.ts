//number ,string ,boolean
function add(num1:number,num2:number ,printResult:boolean){
    // if (typeof num1 ==="number" && typeof num2==="number"){
    //     return num1 + num2;
    // }
    // else{
    //     return +num1 + num2;
    // }//for js
    return num1+num2;
    
}
const num1=5;
const num2=10;
const printResult=true;
const result = add(num1, num2,printResult);
console.log(`The sum of ${num1} and ${num2} is ${result}`);

