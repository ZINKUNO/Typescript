// //INterface
// interface Person{
//     name:string;
//     age:number;
//     greet(text:string):void
// }//not intilize 
// let user:Person;
// user={
//     name:"Arpit",
//     age:25,
//     greet(text):void {
//         console.log(`${text} ${this.name}`);
//     }
// };

interface greetable{
    name:string;///also use readonly
    greet(text:string):void;
}
// interface greetable2{
//     name:string;
//     greet(text:string):void;
// }
class person implements greetable {
    name:string;
    constructor (n:string){
        this.name=n;
    }
    greet(text:string):void{
        console.log(`${text},${this.name}`);
    }

}
const p=new person("Aman");
p.greet("Hi there");