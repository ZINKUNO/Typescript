//object
//array
//tuple
//enum
console.log("Let learn project.....");
// const person:{firstName:string;
//       age:number;
//       skills:string[];

// }={
//       firstName:"Arpit",
//       age:12,
//       skills:["html","css","js"],
// };
let  favouriteLanguage: string;
favouriteLanguage = "typescript";
console.log(favouriteLanguage);
let favouriteLanguage1: string [];
favouriteLanguage1 = ["typescript","javascript"];
// favouriteLanguage[1]="node.js";//permit only reading

let favouriteLanguage2: any[];//loose ts powerfullness
favouriteLanguage2 = ["typescript",12,true];


// tuple
const person:{
      name:string;
      age:number;
      skills:string[];
      product:[number,string];//order should be same
}={
      name:"Patel",
      age:21,
      skills:["html","css","js"],
      product:[20,"skincare"],
      // productid:"1234" //extra property not allowed in ts
}
person.product[0] = 30; //update tuple value
// person.product[1] = 30; //error in ts, but js allow it  
enum role{admin,author,reader} //0,1,2
const person1={
      name:"Arpit",
      age:12,
      skills:["html","css","js"],
      product:[20,"skincare"],
      role:role.author
}
if (person1.role===role.admin){
      console.log("Author role");
}
else if (person1.role===role.author){
      console.log("Author role");
}
else  if (person1.role===role.reader){
      console.log("Reader role");}

// console.log(favouriteLanguage1);
// console.log(person);
// console.log(person.firstName);
// console.log(person.lastName); //undefined for js and error in run time for ts
 