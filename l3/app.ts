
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

// let result=combine(10,20);
// console.log(result); 
// literals types
// function combine(num1:number| string,num2:number|string,conversionType:'as-number' | 'as-string'){
//     let result;
//     if (typeof num1==='number' && typeof num2=='number' || conversionType==='as-number'){
//         result= +num1+ +num2;
//     }
//     else{
//         result= num1.toString() + num2.toString();
//     }
//     return result;
// }

// let result=combine(10,20,'as-number');
// let result2=combine(10,20,"as-string");

// console.log(result); 
//types 
// type alias / surtom types
type Combinable=number| string | boolean|string;
type ConversionType='as-number' | 'as-string';
function combine(num1:Combinable,num2:number|string,conversionType:ConversionType){
    let result;
    if (typeof num1==='number' && typeof num2=='number' || conversionType==='as-number'){
        result= +num1+ +num2;
    }
    else{
        result= num1.toString() + num2.toString();
    }
    return result;
}

let result=combine(10,20,'as-number');
let result2=combine(10,20,"as-string");

console.log(result); 

type User={name:string;
    age:number;
    skills:string[]
}
const user : User={
    name:"arpit",
    age:12,
    skills:["react","node.js"]
}
function greet(user:User){
    console.log(`hi am ${user.name}`)
}
greet(user);