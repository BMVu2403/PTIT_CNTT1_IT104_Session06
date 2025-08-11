"use strict";
//  Lớp Student 
class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
}
//  Mảng chứa tất cả học sinh (ngoài lớp học) 
let allStudents = [];
//  Lớp Classroom 
class Classroom {
    constructor() {
        this.students = [];
    }
    // In danh sách học sinh trong lớp
    showStudents() {
        console.log("Danh sách học sinh trong lớp:");
        this.students.forEach(s => {
            console.log(`- ID: ${s.getId()}, Name: ${s.getName()}`);
        });
    }
    // Thêm học sinh trực tiếp vào lớp
    addStudent(student) {
        this.students.push(student);
    }
    // Lọc học sinh theo ID trong lớp
    filterStudent(id) {
        return this.students.filter(s => s.getId() === id);
    }
    // Thêm học sinh từ mảng allStudents vào lớp, rồi xóa khỏi allStudents
    addStudentInClass(studentId) {
        const index = allStudents.findIndex(s => s.getId() === studentId);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1); // Xóa khỏi allStudents
        }
    }
}
//  Khởi tạo 6 học sinh và thêm vào allStudents 
allStudents.push(new Student(1, "An"), new Student(2, "Bình"), new Student(3, "Chi"), new Student(4, "Dũng"), new Student(5, "Hà"), new Student(6, "Khánh"));
//  Tạo 2 lớp học 
const classA = new Classroom();
const classB = new Classroom();
// Thêm 3 học sinh đầu vào classA
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
// Thêm 3 học sinh còn lại vào classB
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
//  Kiểm tra 
console.log(" Lớp A:");
classA.showStudents();
console.log("\n Lớp B:");
classB.showStudents();
console.log("\n allStudents còn lại ngoài lớp:", allStudents.length);
