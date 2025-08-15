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
var favouriteLanguage;
favouriteLanguage = "typescript";
console.log(favouriteLanguage);
var favouriteLanguage1;
favouriteLanguage1 = ["typescript", "javascript"];
// favouriteLanguage[1]="node.js";//permit only reading
var favouriteLanguage2; //loose ts powerfullness
favouriteLanguage2 = ["typescript", 12, true];
// tuple
var person = {
    name: "Patel",
    age: 21,
    skills: ["html", "css", "js"],
    product: [20, "skincare"],
    // productid:"1234" //extra property not allowed in ts
};
person.product[0] = 30; //update tuple value
// person.product[1] = 30; //error in ts, but js allow it  
var role;
(function (role) {
    role[role["admin"] = 0] = "admin";
    role[role["author"] = 1] = "author";
    role[role["reader"] = 2] = "reader";
})(role || (role = {})); //0,1,2
var person1 = {
    name: "Arpit",
    age: 12,
    skills: ["html", "css", "js"],
    product: [20, "skincare"],
    role: role.author
};
if (person1.role === role.admin) {
    console.log("Author role");
}
else if (person1.role === role.author) {
    console.log("Author role");
}
else if (person1.role === role.reader) {
    console.log("Reader role");
}
// console.log(favouriteLanguage1);
// console.log(person);
// console.log(person.firstName);
// console.log(person.lastName); //undefined for js and error in run time for ts
