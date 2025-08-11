// Abstract class Job
abstract class Job {
    protected type: string;

    constructor(type: string) {
        this.type = type;
    }

    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    abstract calculateSalary(): number;
}

// Lớp ParttimeJob kế thừa Job
class ParttimeJob extends Job {
    private workingHour: number;

    constructor(type: string, workingHour: number) {
        super(type);
        this.workingHour = workingHour;
    }

    calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

// Lớp FulltimeJob kế thừa Job
class FulltimeJob extends Job {
    constructor(type: string) {
        super(type);
    }

    calculateSalary(): number {
        return 10000000;
    }
}

// Khởi tạo đối tượng
const parttime = new ParttimeJob("Part-time", 80);
const fulltime = new FulltimeJob("Full-time");

// In thông tin
parttime.printType();
console.log(`Lương: ${parttime.calculateSalary().toLocaleString()} VND`);

fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);
