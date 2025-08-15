export declare class Department {
    name: string;
    protected employees: string[];
    private readonly id;
    constructor(id: string, n: string);
    describe(this: Department): void;
    addemployee(employee: string): void;
    printEmployeeinfo(): void;
}
export declare class Department2 {
    name: string;
    protected employees: string[];
    private readonly id;
    constructor(id: string, n: string);
    describe(this: Department): void;
    addemployee(employee: string): void;
    printEmployeeinfo(): void;
    static getSalary(): {
        salary: number;
    };
}
//# sourceMappingURL=classes.d.ts.map