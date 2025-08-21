// console.log("type guard!!");
// //type guard 
// type combine =string | number;
// type numeric =number | boolean;
// type Universal=combine & numeric ;
// function add(a: combine,b:combine){
//     ///add typeguard
//     if (typeof a=== "string" || typeof b=== "string"){
//         return a.toString()+b.toString();
//     }
//     return a+b;
// }
// console.log(add(10,"20"));
// //2.
// type admin={
//     name:string;
//     privilages:string[]
// }
// type employees={
//     name:string;
//     startdate:Date;
// }
// type eleveatedemployee= admin & employees;
// type unknownemployee=admin | employees;
// const emp1: eleveatedemployee={
//     name:"patel mernstack",
//     privilages:['create-server'],
//     startdate: new Date(),
// }
// function printemployeesinfo(emp:unknownemployee){
//     console.log("Name:",emp.name);
//     // console.log("Privilages",emp.privilages);give error not able to find from ehich its comes from like from admin or employees
//     // start adding typeguard 
//     //use in keyword that build in js
//    if ('privilages' in emp){
//     console.log (emp.privilages);
//    }
//    if ('startDate' in emp){
//     console.log(emp.startDate);
//    }
// }
// printemployeesinfo(emp1);
// printemployeesinfo({name:"aman",startdate:new Date()});
// //type guard in class 
// class car{
//     drive(){
//         console.log("driving a car....");
//     }
// }
// class truck{
//     drive(){
//         console.log("driving a truck");
//     }
//     loadcargo(amount :number){
//         console.log("Loading cargo....",amount);
//     }
// }
// type vehicle=car|truck;
// const v1=new car();
// const v2 =new truck();
// function usevehicle(vehicle:vehicle){
//     vehicle.drive();
//     // vehicle.loadcargo(500);//error
//     if ('loadcargo' in vehicle){
//         vehicle.loadcargo(500);
//     }
//     //also use this
//     if (vehicle instanceof truck){
//         vehicle.loadcargo(500);
//     }
// } 
// usevehicle(v1);
// usevehicle(v2);
//type casting and type insertion
// const userinput=<HTMLInputElement>document.getElementById("user-input")!;//i am its type is not noull so we uses !
const userinput = document.getElementById("user-input"); //i am its type is not noull so we uses !
userinput.value = "Hi i am arpit singh";
export {};
//# sourceMappingURL=app.js.map