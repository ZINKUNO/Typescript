//fucntion return type
function add (num:number,num2:number):number{
    return num+num2;//return 36
}
console.log(add(12,24));

function greet(name:string):void{
    console.log(greet("arpit"));}

// let combineFunction:Function;
// // combineFunction=10; //error
// combineFunction=function(){}//valid
// combineFunction=add;
// // combineFunction=greet;
// console.log(combineFunction(10,20));

//good practice

let combineFunction:(a:number,b:number)=>number;
combineFunction=add;
console.log(combineFunction(100,200));
// combineFunction=greet; //error

//function type & callbacks
type CB =(n:number)=> void;
function addhandle(num1:number,num2:number,cb:CB){
    const result=num1+num2;
    cb(result);
}
addhandle(10,20,(result)=>{
    console.log(result); //30
})