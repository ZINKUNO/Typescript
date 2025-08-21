// class Department {
//     name: string;//properties
//     constructor(n: string) {
//         this.name = n; 
//     }
//     describe() {
//         console.log("Department", this.name);
//     }//Methods
// }

// const accounting = new Department("Arpit");//create an object of class Department
// accounting.describe();

// const accountCopy = {
//     name: "dummy",//passing a different name
//     describe: accounting.describe // same name as in class
// }

// accountCopy.describe();

//Access Modifier//private public access modifier
// export class Department {
//     name: string="Patel";//properties//by default is public
//     private employees: string[] = [];//initialize employees as an empty array
//     constructor(n: string) {
//         this.name = n;  
//     }
//     describe(this:Department) {
//         console.log("Department", this.name);
//     }//Methods
//     addemployee(employee: string) {
//         this.employees.push(employee);
//     }
//     printEmployeeinfo(){
//         console.log("nUMBER OF EMP",this.employees.length);
//         console.log("Employees:", this.employees);
//     }
// }

// const accounting = new Department("Arpit");//create an object of class Department
// accounting.describe();//calling methods
// accounting.addemployee("Arpit Patel");
// const accountCopy = new Department("dummy");
// accountCopy.describe();
// accounting.addemployee("Arpit");
// accounting.addemployee("Aman");
// accounting.printEmployeeinfo();

// // accounting.employees[2] = "Suman";
// // accounting.printEmployeeinfo();//not a good practice to access private properties directly


//readonly
// export class Department {
//     public name:string;
//     // name: string="Patel";//properties//by default is public
//     private employees: string[] = [];//initialize employees as an empty array
//     private readonly id : string; 
//     constructor(n: string) {
//         this.name = n;
//         this.id="d1"; //only once you can initialize
//         this.employees=[];
//     }
//     describe(this:Department) {
//         console.log("Department", this.name);
//     }//Methods
//     addemployee(employee: string) {
//         this.employees.push(employee);
//     }
//     printEmployeeinfo(){
//         console.log("nUMBER OF EMP",this.employees.length);
//         console.log("Employees:", this.employees);
//     }
// }

// const accounting = new Department("Arpit");//create an object of class Department
// accounting.describe();//calling methods
// accounting.addemployee("Arpit Patel");
// const accountCopy = new Department("dummy");
// accountCopy.describe();
// accounting.addemployee("Arpit");
// accounting.addemployee("Aman");
// accounting.printEmployeeinfo();

// accounting.employees[2] = "Suman";
// accounting.printEmployeeinfo();//not a good practice to access private properties directly


//inheritance

// export class Department {
//     public name:string;
//     // name: string="Patel";//properties//by default is public
//     private employees: string[] = [];//initialize employees as an empty array
//     private readonly id : string; 
//     constructor(id:string,n: string) {
//         this.name = n;
//         this.id=id; //only once you can initialize
//         this.employees=[];
//     }
//     describe(this:Department) {
//         console.log("Department", this.name);
//     }//Methods
//     addemployee(employee: string) {
//         this.employees.push(employee);
//     }
//     printEmployeeinfo(){
//         console.log("nUMBER OF EMP",this.employees.length);
//         console.log("Employees:", this.employees);
//     }
// }

// class AccountingDepartment extends Department {//inheritance 
//     // reports:string[]=[];
//     constructor(id :string, private reports:string[]){
//         super(id,"Accounting");
//     }
//     addReports(text:string){
//         this.reports.push(text);
//     }
//     printReports(){
//         console.log(this.reports);
//     }
// }
// const accDep=new AccountingDepartment("d1",[]);
// accDep.addReports("Bugs");
// accDep.describe();
// accDep.printEmployeeinfo(); 
// const accDep=new AccountingDepartment("d1",[]);
// accDep.describe();

// const accounting = new Department("Arpit");//create an object of class Department
// accounting.describe();//calling methods
// accounting.addemployee("Arpit Patel");
// const accountCopy = new Department("dummy");
// accountCopy.describe();
// accounting.addemployee("Arpit");
// accounting.addemployee("Aman");
// accounting.printEmployeeinfo();


//Inhertitence
//! override properties & protected  access modifier 
export class Department {
    public name:string;
    // name: string="Patel";//properties//by default is public
    protected employees: string[] = [];//initialize employees as an empty array
    private readonly id : string; 
    constructor(id:string,n: string) {
        this.name = n;
        this.id=id; //only once you can initialize
        this.employees=[];
    }
    describe(this:Department) {
        console.log("Department", this.name);
    }//Methods
    addemployee(employee: string) {
        this.employees.push(employee);
    }
    printEmployeeinfo(){
        console.log("nUMBER OF EMP",this.employees.length);
        console.log("Employees:", this.employees);
    }
}

class AccountingDepartment extends Department {//inheritance 
    // reports:string[]=[];
    constructor(id :string, private reports:string[]){
        super(id,"Accounting");
    }
    addReports(text:string){
        this.reports.push(text);
    }
    printReports(){
        console.log(this.reports);
    }
    addemployee(employee: string): void {
        if ( employee==="patel"){
            return;
        }
        this.employees.push(employee);//by using protected we can access the 
    }
    get getReports(){
        if (this.reports.length>0){
            return this.reports;
        }
        throw new Error("Report not found")
    }
    set setReports(value:string){
        if (!value){
            throw new Error("Please pass valid value")
        }
        this.reports.push(value);
    }
}
const accDep=new AccountingDepartment("d1",[]);
accDep.addReports("Bugs");
accDep.describe();

accDep.printEmployeeinfo(); 
accDep.addemployee("patel");

//setter and getter 
console.log("getter ->",accDep.getReports);//getter 
accDep.setReports="";
//setter method
accDep.setReports="code review error";
console.log("getter->",accDep.getReports);

//salary
export class Department2{
    public name:string;
    // name: string="Patel";//properties//by default is public
    protected employees: string[] = [];//initialize employees as an empty array
    private readonly id : string; 
    constructor(id:string,n: string) {
        this.name = n;
        this.id=id; //only once you can initialize
        this.employees=[];
    }
    describe(this:Department) {
        console.log("Department", this.name);
    }//Methods
    addemployee(employee: string) {
        this.employees.push(employee);
    }
    printEmployeeinfo(){
        console.log("nUMBER OF EMP",this.employees.length);
        console.log("Employees:", this.employees);
    }

    static getSalary(){
        return {salary:500000}
    }

}

const salary =Department2.getSalary();//without creating object by its class name 
console.log(salary);

// abstract classes 
//declare but not initilazie
abstract class Department3{
    name:string;
    protected employess:string[]=[];
    protected readonly id:string;
    constructor(id:string,n:string){ 
        this.id =id;
        this.name=n;
    }
    abstract describe(this:Department3):void;
    abstract displayName():void;
}
class Subclass extends Department3{
    constructor(id :string,private reports :string[]){
        super(id ,"Accounting");
    }
    describe(this: Department3): void {
        console.log("Departement",this.id);
    }
    displayName(): void {
        console.log(this.name);
    }
}
const subclass=new Subclass("D1",[]);
subclass.describe();
