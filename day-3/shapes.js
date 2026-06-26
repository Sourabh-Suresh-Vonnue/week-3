class Shape {
  constructor(name, colour) {
    this.name = name;
    this.colour = colour;
  }
  describe() {
    return `The shape has name ${this.name} and colour ${this.colour}`;
  }
  static compare(a, b) {
    return a.area() > b.area() ? a : b;
  }
}

class Circle extends Shape {
  constructor(name, colour, radius) {
    super(name, colour);
    this.radius = radius;
  }
  area() {
    return Math.PI * (this.radius * this.radius);
  }
  perimeter() {
    return 2 * Math.PI * this.radius;
  }
  describe() {
    return `${super.describe()} with radius ${this.radius}`;
  }
}

class Rectangle extends Shape {
  constructor(name, colour, w, h) {
    super(name, colour);
    this.w = w;
    this.h = h;
  }
  area() {
    return this.w * this.h;
  }
  perimeter() {
    return 2 * (this.w + this.h);
  }
  describe() {
    return `${super.describe()} with width ${this.w} and height ${this.h}`;
  }
}

class Triangle extends Shape {
  constructor(name, colour, base, height) {
    super(name, colour);
    this.base = base;
    this.height = height;
  }
  area() {
    return 0.5 * this.base * this.height;
  }
  describe() {
    return `${super.describe()} with width ${this.w} and height ${this.h}`;
  }
}

let c1 = new Circle('circle1', 'blue', 20);
let c2 = new Circle('circle2', 'green', 50);
console.log(c1.area()); // 7853.981633974483
console.log(c2.area()); // 1256.6370614359173
console.log(`largest area circle: ${Circle.compare(c1, c2).describe()}`); // largest area circle: The shape has name circle1 and colour blue with radius 50

let r1 = new Rectangle('rectangle1', 'red', 3, 5);
console.log(r1.perimeter()); // 16

let t1 = new Triangle('triangle1', 'red', 3, 5);
console.log(r1.area()); // 15

class ShapeCollection {
  shapes = [];
  add(shape) {
    this.shapes.push(shape);
  }
  removeById(id) {
    this.shapes.splice(id, 1);
  }
  getByType(type) {
    if (typeof type != 'function') return [];
    return this.shapes.filter((shape) => shape instanceof type);
  }
  sortByArea() {
    this.shapes.sort((a, b) => a.area() - b.area());
  }
  getTotalArea() {
    return this.shapes.reduce((acc, shape) => {
      return acc + shape.area();
    }, 0);
  }
}

sc1 = new ShapeCollection();
sc1.add(c1);
sc1.add(c2);
sc1.add(r1);

console.log(sc1.shapes);
/*
[
  Circle { name: 'circle1', colour: 'blue', radius: 20 },
  Circle { name: 'circle2', colour: 'green', radius: 50 },
  Rectangle { name: 'rectangle1', colour: 'red', w: 3, h: 5 }
]
*/

console.log(sc1.getByType(Circle));
/*
[
  Circle { name: 'circle1', colour: 'blue', radius: 20 },
  Circle { name: 'circle2', colour: 'green', radius: 50 }
]
*/

sc1.sortByArea();
console.log(sc1.shapes);
/*
[
  Rectangle { name: 'rectangle1', colour: 'red', w: 3, h: 5 },
  Circle { name: 'circle1', colour: 'blue', radius: 20 },
  Circle { name: 'circle2', colour: 'green', radius: 50 }
]
*/

console.log('total area: ', sc1.getTotalArea()); // total area:  9125.6186954104

console.log(t1 instanceof Triangle); // true
console.log(Object.getPrototypeOf(t1) === Triangle.prototype); // true
console.log(t1.constructor.name); // Triangle

console.log(t1 instanceof Shape); // true
console.log(Object.getPrototypeOf(t1)); // Shape {}
console.log(Triangle.prototype); // Shape {}
