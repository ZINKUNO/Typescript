//Union ,| pipe in typescript
// function combine(num1:number| string,num2:number|string){
//     let result;
//     if (typeof num1==='number' && typeof num2=='number'){
//         result= num1+num2;
//     }
//     else{
//         result= num1.toString() + num2.toString();
//     }
//     return result;
// }
function combine(num1, num2, conversionType) {
    var result;
    if (typeof num1 === 'number' && typeof num2 == 'number' || conversionType === 'as-number') {
        result = +num1 + +num2;
    }
    else {
        result = num1.toString() + num2.toString();
    }
    return result;
}
var result = combine(10, 20, 'as-number');
var result2 = combine(10, 20, "as-string");
console.log(result);
var user = {
    name: "arpit",
    age: 12,
    skills: ["react", "node.js"]
};
function greet(user) {
    console.log("hi am ".concat(user.name));
}
greet(user);
