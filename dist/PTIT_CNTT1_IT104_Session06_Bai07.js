"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() { return this.id; }
    getName() { return this.name; }
    setId(v) { this.id = v; }
    setName(v) { this.name = v; }
}
class Classroom {
    constructor(className, students = []) {
        this.className = className;
        this.students = students;
    }
    showStudents() {
        console.log(`== ${this.className} ==`);
        if (this.students.length === 0)
            return console.log("(empty)");
        this.students.forEach((s, i) => console.log(`${i + 1}. ${s.getId()} - ${s.getName()}`));
    }
    addStudent(s) {
        if (this.students.some(x => x.getId() === s.getId()))
            return false;
        this.students.push(s);
        return true;
    }
    filterStudent(id) {
        return this.students.filter(s => s.getId() === id);
    }
    addStudentInClass(all, id) {
        const i = all.findIndex(s => s.getId() === id);
        if (i < 0)
            return false;
        return this.addStudent(all.splice(i, 1)[0]);
    }
    removeStudent(all, id) {
        const i = this.students.findIndex(s => s.getId() === id);
        if (i < 0)
            return false;
        const [rm] = this.students.splice(i, 1);
        if (!all.some(s => s.getId() === rm.getId()))
            all.push(rm);
        return true;
    }
    editStudent(id, changes) {
        const s = this.students.find(x => x.getId() === id);
        if (!s)
            return false;
        if (typeof changes.id === "number" && changes.id !== id) {
            if (this.students.some(x => x.getId() === changes.id))
                return false;
            s.setId(changes.id);
        }
        if (typeof changes.name === "string")
            s.setName(changes.name);
        return true;
    }
}
const allStudents = [
    new Student(1, "An"), new Student(2, "Bình"), new Student(3, "Chi"),
    new Student(4, "Dũng"), new Student(5, "Hà"), new Student(6, "Linh"),
];
const A = new Classroom("Class A"), B = new Classroom("Class B");
[1, 2, 3].forEach(id => A.addStudentInClass(allStudents, id));
[4, 5, 6].forEach(id => B.addStudentInClass(allStudents, id));
A.showStudents();
B.showStudents();
console.log("All left:", allStudents.length);
A.removeStudent(allStudents, 2);
A.editStudent(3, { id: 30, name: "Chi (updated)" });
console.log("\nSau khi remove & edit:");
A.showStudents();
console.log("All left:", allStudents.map(s => s.getId()));
B.addStudentInClass(allStudents, 2);
console.log("\nClass B sau khi nhận lại id=2:");
B.showStudents();
console.log("All left:", allStudents.length); // 0
