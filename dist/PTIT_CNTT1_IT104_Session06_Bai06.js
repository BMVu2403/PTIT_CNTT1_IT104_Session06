"use strict";
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() { return this.id; }
    getName() { return this.name; }
    toString() { return `${this.id} - ${this.name}`; }
}
class Classroom {
    constructor(className) {
        this.className = className;
        this.students = [];
    }
    showStudents() {
        console.log(`== ${this.className} ==`);
        if (!this.students.length)
            return console.log("(no students)");
        this.students.forEach((s, i) => console.log(`${i + 1}. ${s.toString()}`));
    }
    addStudent(student) {
        if (this.students.some(s => s.getId() === student.getId()))
            return false;
        this.students.push(student);
        return true;
    }
    filterStudent(id) {
        return this.students.filter(s => s.getId() === id);
    }
    addStudentInClass(allStudents, id) {
        const i = allStudents.findIndex(s => s.getId() === id);
        if (i < 0)
            return false;
        return this.addStudent(allStudents.splice(i, 1)[0]);
    }
}
const allStudents = [
    new Student(1, "An"), new Student(2, "Bình"), new Student(3, "Chi"),
    new Student(4, "Dũng"), new Student(5, "Hà"), new Student(6, "Linh"),
];
const classA = new Classroom("Class A");
const classB = new Classroom("Class B");
[1, 2, 3].forEach(id => classA.addStudentInClass(allStudents, id));
[4, 5, 6].forEach(id => classB.addStudentInClass(allStudents, id));
classA.showStudents();
classB.showStudents();
console.log("Filter id=2 in Class A:", classA.filterStudent(2).map(s => s.toString()));
console.log("All students left:", allStudents.length);
