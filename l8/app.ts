console.log("Generic");
//generics intro
 type person={
    name:string;
    age:number;
 }
 const boy:person={
    name:"Arpit",
    age :12,
 }
// const people :Array<string>=["arpit","aman","naman"]

 const people :Array<person>=[{name:"Vivek",age:12}]
// const fruits : Array<string> =["Banana"];
// fruits.push("Mango");
// fruits.push("Grapes");
// console.log(fruits);


//exapmpel2
// function merge(obja:object ,objb:object){
//generics 
function merge<t,u,q>(obja:t,objb:u,objc:q){
   return {...obja,...objb,...objc};
}
const result=merge({name:"arpit"},{role:"swe"},{id:"2"})
console.log(result)

//2 Generics contraints
// if t ke aage extends na likha ho to koi bhi vakue aa sekti ha 
function createObject<t ,u extends number ,v extends boolean>(key:t,value:u,isactive:v):
{
   key:t,value:u,isactive:v}{
      return{ key ,value,isactive}
}
const object =createObject({name:"age"},25,true);
console.log(object);

//3.generics interface 
interface box<t>{
   value:t;
}
const numberbox:box<number>={value:200};
const numberstring:box<string>={value:"arpit"}
console.log(numberbox);
console.log(numberstring);

//Generics default
interface user<t =string>{
   data:t;
   status:number;
}