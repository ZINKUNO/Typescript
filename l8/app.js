console.log("Generic");
const boy = {
    name: "Arpit",
    age: 12,
};
// const people :Array<string>=["arpit","aman","naman"]
const people = [{ name: "Vivek", age: 12 }];
// const fruits : Array<string> =["Banana"];
// fruits.push("Mango");
// fruits.push("Grapes");
// console.log(fruits);
//exapmpel2
// function merge(obja:object ,objb:object){
//generics 
function merge(obja, objb, objc) {
    return Object.assign(Object.assign(Object.assign({}, obja), objb), objc);
}
const result = merge({ name: "arpit" }, { role: "swe" }, { id: "2" });
console.log(result);
//2 Generics contraints
// if t ke aage extends na likha ho to koi bhi vakue aa sekti ha 
function createObject(key, value, isactive) {
    return { key, value, isactive };
}
const object = createObject({ name: "age" }, 25, true);
console.log(object);
const numberbox = { value: 200 };
const numberstring = { value: "arpit" };
console.log(numberbox);
console.log(numberstring);
export {};
//# sourceMappingURL=app.js.map