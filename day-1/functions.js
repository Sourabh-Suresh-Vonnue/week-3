// function declaration
function greet(name, greeting = "Hello") {
  console.log(`${greeting}, ${name}`);
}
greet("John"); // Hello, John

// function expression
const greet2 = function (name, greeting = "Hello") {
  console.log(`${greeting}, ${name}`);
};
greet2("Abhi", "Hii"); // Hii, Abhi

// arrow function
const greet3 = (name, greeting = "Hello") => {
  console.log(`${greeting}, ${name}`);
};
greet3("George"); // Hello, George

// object method
const person = {
  name: "Dev",

  greet4(greeting = "Hello") {
    console.log(`${greeting}, ${this.name}`);
  },
};
person.greet4(); // Hello, Dev

// Calculator object
console.log("\nCalculator");

const calc = {
  num1: 0,
  num2: 0,
  add: function (num1 = this.num1, num2 = this.num2) {
    return num1 + num2;
  },
  subtract: function (num1 = this.num1, num2 = this.num2) {
    return num1 - num2;
  },
  multiply: function (num1 = this.num1, num2 = this.num2) {
    return num1 * num2;
  },
  divide: function (num1 = this.num1, num2 = this.num2) {
    if (num2 === 0) {
      return "Can't divide by zero";
    }
    return num1 / num2;
  },
};

calc.num1 = 5;
calc.num2 = 3;
console.log(calc.add()); // 8
console.log(calc.subtract()); // 2
console.log(calc.multiply()); // 15
console.log(calc.divide()); // 1.6666666666666667
console.log(calc.divide(10, 0)); // "Can't divide by zero"

// Factory returning function
console.log("\nFactory returning function");

function createMultiplier(factor) {
  return (num) => {
    return num * factor;
  };
}
console.log(createMultiplier(3)(7)); // 21
console.log(createMultiplier(3)(7) === 21); // true

// arguments object
console.log("\narguments object");

function f1() {
  console.log(arguments[0]); // first argument
  console.log(arguments.length); // length of arguments (no. of arguments)
}
f1("HTML", "CSS", "JS"); // HTML    3

// rest parameters
console.log("\nrest parametes");

function f2(...arr) {
  console.log(arr); // complete array arr
  console.log(arr[0]); // first element of array arr
}
f2("HTML", "CSS", "JS"); // [ 'HTML', 'CSS', 'JS' ]     HTML

// arrow functions don't have arguments object of their own
console.log("\narrow functions don't have arguments object of their own");

const f3 = () => {
  console.log(arguments[0]);
  console.log(arguments.length);
};
f3("HTML", "CSS", "JS");

// but arrow functions can use rest parameter
console.log("\nbut arrow functions can use rest parameter");

const f4 = (...arr) => {
  console.log(arr[0]);
  console.log(arr.length);
};
f4("HTML", "CSS", "JS");
