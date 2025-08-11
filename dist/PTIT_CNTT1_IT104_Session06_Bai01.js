"use strict";
// Abstract class Shape
class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
// Lớp Rectangle kế thừa Shape
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        console.log(`Width: ${this.width}, Height: ${this.height}`);
    }
}
// Test
const rect = new Rectangle("Rectangle A", 10, 5);
console.log("Name:", rect.getName());
rect.getSize();
