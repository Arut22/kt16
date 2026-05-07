class Figure {
  getArea() {
    throw new Error("Метод getArea() должен быть реализован в наследнике");
  }
}

class Circle extends Figure {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

// Тестирование
const circle = new Circle(5);
console.log("Площадь круга:", circle.getArea().toFixed(2)); 

class Transport {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Transport {
  constructor(brand, year, doors) {
    super(brand, year);
    this.doors = doors;
  }
}

class Bike extends Transport {
  constructor(brand, year, hasPedals) {
    super(brand, year);
    this.hasPedals = hasPedals;
  }
}

// Тестирование
const car = new Car("Toyota", 2022, 4);
const bike = new Bike("Stels", 2023, true);

console.log(car); 
console.log(bike); 

class Employee {
  constructor(name, baseSalary) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  calculateSalary() {
    return this.baseSalary;
  }
}

class Manager extends Employee {
  constructor(name, baseSalary, bonus) {
    super(name, baseSalary);
    this.bonus = bonus;
  }

  calculateSalary() {
    return this.baseSalary + this.bonus;
  }
}

class Developer extends Employee {
  constructor(name, baseSalary, overtimeHours, rate) {
    super(name, baseSalary);
    this.overtimeHours = overtimeHours;
    this.rate = rate;
  }

  calculateSalary() {
    return this.baseSalary + (this.overtimeHours * this.rate);
  }
}

// Тестирование
const manager = new Manager("Анна", 50000, 10000);
const developer = new Developer("Иван", 60000, 10, 500);

console.log("Зарплата менеджера:", manager.calculateSalary()); // 60000
console.log("Зарплата разработчика:", developer.calculateSalary()); // 65000

class Animal {
  sound() {
    console.log("Животное издаёт звук");
  }
}

class Cat extends Animal {
  sound() {
    console.log("Мяу!");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Гав!");
  }
}

class Cow extends Animal {
  sound() {
    console.log("Муу!");
  }
}

// Тестирование
const cat = new Cat();
const dog = new Dog();
const cow = new Cow();

cat.sound(); 
dog.sound(); 
cow.sound(); 

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  getArea() {
    return this.width * this.height;
  }

  getPerimeter() {
    return 2 * (this.width + this.height);
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }
}

// Тестирование
const rectangle = new Rectangle(4, 5);
const square = new Square(3);

console.log("Площадь прямоугольника:", rectangle.getArea()); // 20
console.log("Периметр прямоугольника:", rectangle.getPerimeter()); // 18
console.log("Площадь квадрата:", square.getArea()); // 9
console.log("Периметр квадрата:", square.getPerimeter()); // 12


class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
  }
}

class Fiction extends Book {
  constructor(title, author, pages, genre) {
    super(title, author, pages);
    this.genre = genre;
  }
}

class NonFiction extends Book {
  constructor(title, author, pages, subject) {
    super(title, author, pages);
    this.subject = subject;
  }
}

// Тестирование
const fictionBook = new Fiction("1984", "Джордж Оруэлл", 328, "Антиутопия");
const nonFictionBook = new NonFiction("Sapiens", "Юваль Ной Харари", 443, "История");

console.log(fictionBook);
console.log(nonFictionBook);


class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getPrice() {
    return this.price;
  }
}

class DiscountedProduct extends Product {
  constructor(name, price, discountPercent) {
    super(name, price);
    this.discountPercent = discountPercent;
  }

  getPrice() {
    return this.price * (1 - this.discountPercent / 100);
  }
}

class PremiumProduct extends Product {
  constructor(name, price, premiumFee) {
    super(name, price);
    this.premiumFee = premiumFee;
  }

  getPrice() {
    return this.price + this.premiumFee;
  }
}

// Тестирование
const product = new Product("Обычный товар", 1000);
const discounted = new DiscountedProduct("Товар со скидкой", 1000, 20);
const premium = new PremiumProduct("Премиум товар", 1000, 300);

console.log("Цена обычного товара:", product.getPrice()); // 1000
console.log("Цена товара со скидкой:", discounted.getPrice()); // 800
console.log("Цена премиум товара:", premium.getPrice()); // 1300


class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
    this.grades = [];
  }

  addGrade(grade) {
    this.grades.push(grade);
  }

  getAverageGrade() {
    if (this.grades.length === 0) return 0;
    const sum = this.grades.reduce((a, b) => a + b, 0);
    return sum / this.grades.length;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
    this.students = [];
  }

  addStudent(student) {
    this.students.push(student);
  }
}

// Тестирование
const student = new Student("Мария", 20, "S123");
const teacher = new Teacher("Пётр Иванович", 45, "Математика");

student.addGrade(5);
student.addGrade(4);
student.addGrade(3);

teacher.addStudent