//fucntion return type
function add(num, num2) {
    return num + num2; //return 36
}
console.log(add(12, 24));
function greet(name) {
    console.log(greet("arpit"));
}
var combineFunction;
// combineFunction=10; //error
combineFunction = function () { }; //valid
combineFunction = function (num1, num2) {
    return num1 + num2;
};
