//number ,string ,boolean
function add(num1, num2) {
    // if (typeof num1 ==="number" && typeof num2==="number"){
    //     return num1 + num2;
    // }
    // else{
    //     return +num1 + num2;
    // }//for js
    return num1 + num2;
}
var num1 = 5;
var num2 = 10;
var result = add(num1, num2);
console.log("The sum of ".concat(num1, " and ").concat(num2, " is ").concat(result));
