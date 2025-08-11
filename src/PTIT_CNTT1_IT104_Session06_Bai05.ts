// Interface định nghĩa các hành động thay đổi tốc độ
interface ChangeSpeed {
  speedUp(amount?: number): void;   // Tăng tốc độ
  slowDown(amount?: number): void;  // Giảm tốc độ
  stop(): void;                     // Dừng (về 0)
}

// Lớp Vehicle implements ChangeSpeed
class Vehicle implements ChangeSpeed {
  private speed: number;

  constructor(initialSpeed: number = 0) {
    this.speed = Math.max(0, initialSpeed);
  }

  // Getter tiện kiểm tra trạng thái
  getSpeed(): number {
    return this.speed;
  }

  // Tăng tốc (mặc định +10 nếu không truyền tham số)
  speedUp(amount: number = 10): void {
    if (amount < 0) return; // bỏ qua giá trị không hợp lệ
    this.speed += amount;
    console.log(`→ speedUp(+${amount}) | speed = ${this.speed}`);
  }

  // Giảm tốc (mặc định -10 nếu không truyền tham số), không âm
  slowDown(amount: number = 10): void {
    if (amount < 0) return;
    this.speed = Math.max(0, this.speed - amount);
    console.log(`→ slowDown(-${amount}) | speed = ${this.speed}`);
  }

  // Dừng phương tiện (về 0)
  stop(): void {
    this.speed = 0;
    console.log(`→ stop() | speed = ${this.speed}`);
  }
}

// --- Demo ---
const car = new Vehicle(20);
console.log(`Khởi tạo | speed = ${car.getSpeed()}`);

car.speedUp();        // +10 mặc định -> 30
car.speedUp(15);      // +15 -> 45
car.slowDown();       // -10 mặc định -> 35
car.slowDown(40);     // -40 nhưng không âm -> 0
car.speedUp(5);       // +5 -> 5
car.stop();           // -> 0
