"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    // Thuộc tính & method thường: có sẵn triển khai, dùng chung
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, w, h) {
        super(name);
        this.w = w;
        this.h = h;
    }
    area() { return this.w * this.h; } // bắt buộc
    perimeter() { return 2 * (this.w + this.h); } // bắt buộc
}
const rect = new Rectangle("Rect A", 10, 5);
console.log(rect.getName(), rect.area(), rect.perimeter());
