"use strict";
// Abstract class Job
class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
// Lớp ParttimeJob kế thừa Job
class ParttimeJob extends Job {
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
// Lớp FulltimeJob kế thừa Job
class FulltimeJob extends Job {
    constructor(type) {
        super(type);
    }
    calculateSalary() {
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
