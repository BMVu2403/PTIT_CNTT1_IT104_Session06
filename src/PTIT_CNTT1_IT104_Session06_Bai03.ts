export{};

abstract class Shape {
  // Thuộc tính & method thường: có sẵn triển khai, dùng chung
  constructor(protected name: string) {}
  getName(): string {                 // method thường
    return this.name;
  }

  // Abstract method: không có thân, bắt buộc lớp con cài đặt
  abstract area(): number;
  abstract perimeter(): number;
}

class Rectangle extends Shape {
  constructor(name: string, private w: number, private h: number) {
    super(name);
  }
  area(): number { return this.w * this.h; }                 // bắt buộc
  perimeter(): number { return 2 * (this.w + this.h); }      // bắt buộc
}

const rect = new Rectangle("Rect A", 10, 5);
console.log(rect.getName(), rect.area(), rect.perimeter());
