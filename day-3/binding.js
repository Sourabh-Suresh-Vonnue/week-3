// 4 types of binding
console.log('4 types of binding');

// 1) default binding
console.log('  1) default binding');

const color1 = 'Red';
function f1() {
  console.log(`Colour is ${color1}`); // Colour is Red
}
f1();

// 2) implict binding
console.log('  2) implict binding');

const user = {
  name: 'John',
  say(age, location) {
    console.log(`name is ${this.name}. \t age = ${age}, location = ${location}`);
  },
};

user.say(28, 'us'); // name is John.    age = 28, location = us

// 3) explict binding
console.log('  3) explict binding');

const nameObj = {
  name: 'George',
};
// call
user.say.call(nameObj, 25, 'uk'); // name is George.          age = 25, location = uk
// apply
user.say.apply(nameObj, [27, 'eu']); // name is George.          age = 27, location = eu
// bind
let sayGeorge = user.say.bind(nameObj, 30, 'in');
sayGeorge(); // name is George.          age = 30, location = in

// 4) new (constructor)
console.log('  4) new (constructor)');

class Shape {
  constructor(noOfShapes) {
    this.noOfShapes = noOfShapes;
  }
}

const square = new Shape(4);
console.log(square.noOfShapes); // 4

// this-loss
console.log('\nthis-loss');

class Vehicle {
  constructor(type) {
    this.type = type;
  }
  printType() {
    console.log(`type is ${this.type}`);
  }
}

car = new Vehicle('Car');
try {
  let methodVar = car.printType;
  methodVar(); // error
} catch (e) {
  console.log(e.message); // Cannot read properties of undefined (reading 'type')
}

// fix
console.log('fix');

// fix 1)
console.log('  fix 1)');
class VehicleFix1 {
  constructor(type) {
    this.type = type;
  }
  printType = () => {
    console.log(`type is ${this.type}`);
  };
}

carFix1 = new VehicleFix1('Car');
let methodVarFix1 = carFix1.printType;
methodVarFix1(); // type is Car

// fix 2)
console.log('  fix 2)');
class VehicleFix2 {
  constructor(type) {
    this.type = type;
    this.printType = this.printType.bind(this);
  }
  printType() {
    console.log(`type is ${this.type}`);
  }
}

carFix2 = new VehicleFix2('Car');
let methodVarFix2 = carFix2.printType;
methodVarFix2(); // type is Car

// fix 3)
console.log('  fix 3)');
class VehicleFix3 {
  constructor(type) {
    this.type = type;
  }
  printType() {
    console.log(`type is ${this.type}`);
  }
}

carFix3 = new VehicleFix3('Car');
let methodVarFix3 = carFix3.printType();
methodVarFix3; // type is Car

// fix 4)
console.log('  fix 4)');
class VehicleFix4 {
  constructor(type) {
    this.type = type;
  }
  printType() {
    console.log(`type is ${this.type}`);
  }
}

carFix4 = new VehicleFix3('Car');
let methodVarFix4 = () => carFix4.printType();
methodVarFix4(); // type is Car

console.log('\nbindAll(obj)');
function bindAll(obj) {
  for (let key in obj) {
    if (typeof obj[key] == 'function') {
      obj[key] = obj[key].bind(obj);
    }
  }
}

person = {
  firstName: 'John',
  lastName: 'K',
  age: 50,

  printFirstName: function () {
    console.log(`first name is ${this.firstName}`);
  },
  printLastName: function () {
    console.log(`last name is ${this.lastName}`);
  },
  printAge: function () {
    console.log(`age is ${this.age}`);
  },
};

bindAll(person);
person.printFirstName();

console.log('arrow class fields fix');
class VehicleArrowClassFieldFix {
  constructor(type) {
    this.type = type;
  }
  printType = () => {
    console.log(`type is ${this.type}`);
  };
}

carArrowClassFieldFix = new VehicleArrowClassFieldFix('Car');
setTimeout(carArrowClassFieldFix.printType, 1000);
