export{};

class Student {
  private id: number;
  private name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  getId(): number { return this.id; }
  getName(): string { return this.name; }
  setId(newId: number): void { this.id = newId; }
  setName(newName: string): void { this.name = newName; }
}

// Mảng chứa tất cả học sinh ngoài lớp
let allStudents: Student[] = [];

class Classroom {
  private students: Student[] = [];

  // In danh sách học sinh trong lớp
  showStudents(): void {
    console.log("Danh sách học sinh trong lớp:");
    if (this.students.length === 0) {
      console.log("(trống)");
      return;
    }
    this.students.forEach(s => {
      console.log(`- ID: ${s.getId()}, Name: ${s.getName()}`);
    });
  }

  // Thêm học sinh trực tiếp vào lớp
  addStudent(student: Student): void {
    this.students.push(student);
  }

  // Lọc học sinh theo ID trong lớp
  filterStudent(id: number): Student[] {
    return this.students.filter(s => s.getId() === id);
  }

  // Thêm học sinh từ allStudents vào lớp và xóa khỏi allStudents
  addStudentInClass(studentId: number): void {
    const index = allStudents.findIndex(s => s.getId() === studentId);
    if (index !== -1) {
      this.students.push(allStudents[index]);
      allStudents.splice(index, 1);
    }
  }

  // Xóa học sinh khỏi lớp và thêm lại vào allStudents
  removeStudent(studentId: number): void {
    const idx = this.students.findIndex(s => s.getId() === studentId);
    if (idx !== -1) {
      const removed = this.students.splice(idx, 1)[0];
      allStudents.push(removed);
      console.log(`Đã xóa ID ${studentId} khỏi lớp và đưa lại vào allStudents.`);
    } else {
      console.log(`Không tìm thấy ID ${studentId} trong lớp.`);
    }
  }

  // Sửa thông tin học sinh trong lớp
  editStudent(studentId: number, newName?: string, newId?: number): void {
    const s = this.students.find(st => st.getId() === studentId);
    if (!s) {
      console.log(`Không tìm thấy ID ${studentId} trong lớp để sửa.`);
      return;
    }
    if (typeof newName === "string") s.setName(newName);
    if (typeof newId === "number") s.setId(newId);
    console.log(`Đã cập nhật học sinh ID ${studentId}.`);
  }
}

// Khởi tạo 6 học sinh và thêm vào allStudents
allStudents.push(
  new Student(1, "An"),
  new Student(2, "Bình"),
  new Student(3, "Chi"),
  new Student(4, "Dũng"),
  new Student(5, "Hà"),
  new Student(6, "Khánh")
);

// Tạo 2 lớp học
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

console.log("Ban đầu");
console.log("Lớp A:"); classA.showStudents();
console.log("Lớp B:"); classB.showStudents();
console.log("allStudents ngoài lớp:", allStudents.length);

// Xóa học sinh ID 2 khỏi lớp A
classA.removeStudent(2);

// Sửa thông tin học sinh ID 5 trong lớp B
classB.editStudent(5, "Hà Nguyễn", 50);

// Thêm lại học sinh ID 2 vào lớp B
classB.addStudentInClass(2);

console.log("\nSau khi thao tác");
console.log("Lớp A:"); classA.showStudents();
console.log("Lớp B:"); classB.showStudents();
console.log("allStudents ngoài lớp:", allStudents.length);
