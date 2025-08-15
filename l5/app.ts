//unknown never and any type

let userInput:unknown;
// let userInput:any;
let userName:string;
userInput=5;
userName='arpit';
// userName=userInput; //error
//useName=userInput 
//unlnow and any me ye difference hota ki any konsa sa bhi input le lega and assign konsa bhi hojaega
//unknown me aapko type check karna padega
if (typeof userInput==='string'){
    userName=userInput; //valid
}
console.log(userName); //arpit


//never return type
function generateError(message:string,code:number):never{
    throw {message:message,errorCode:code};
}
generateError('An error occurred!',500);