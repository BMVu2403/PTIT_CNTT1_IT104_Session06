// Abstract class Shape
abstract class Shape {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    getName(): string {
        return this.name;
    }

    abstract getSize(): void;
}

// Lớp Rectangle kế thừa Shape
class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }

    getSize(): void {
        console.log(`Width: ${this.width}, Height: ${this.height}`);
    }
}

// Test
const rect = new Rectangle("Rectangle A", 10, 5);
console.log("Name:", rect.getName());
rect.getSize();
