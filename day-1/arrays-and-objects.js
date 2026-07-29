let employees = [
  {
    name: "John",
    dept: "Engineering",
    salary: 50000,
    yearsExp: 3,
  },
  {
    name: "George",
    dept: "Science",
    salary: 80000,
    yearsExp: 8,
  },
  {
    name: "Devi",
    dept: "Engineering",
    salary: 85000,
    yearsExp: 5,
  },
  {
    name: "Dev",
    dept: "Engineering",
    salary: 75000,
    yearsExp: 3,
  },
  {
    name: "Ravi",
    dept: "Engineering",
    salary: 12000,
    yearsExp: 1,
  },
  {
    name: "Maya",
    dept: "Science",
    salary: 100000,
    yearsExp: 10,
  },
  {
    name: "Aysha",
    dept: "Engineering",
    salary: 70000,
    yearsExp: 2,
  },
  {
    name: "Abhi",
    dept: "Engineering",
    salary: 15000,
    yearsExp: 3,
  },
  {
    name: "Appu",
    dept: "Engineering",
    salary: 150000,
    yearsExp: 10,
  },
  {
    name: "John A",
    dept: "Art",
    salary: 80000,
    yearsExp: 4,
  },
  {
    name: "Raj",
    dept: "Art",
    salary: 30000,
    yearsExp: 1,
  },
  {
    name: "Don",
    dept: "Engineering",
    salary: 10000,
    yearsExp: 5,
  },
  {
    name: "Sree",
    dept: "Engineering",
    salary: 950000,
    yearsExp: 7,
  },
  {
    name: "Mera A",
    dept: "Art",
    salary: 60000,
    yearsExp: 2,
  },
  {
    name: "Raj R A",
    dept: "Art",
    salary: 80000,
    yearsExp: 5,
  },
  {
    name: "Dove",
    dept: "Engineering",
    salary: 10000,
    yearsExp: 0,
  },
  {
    name: "Nandana",
    dept: "Science",
    salary: 120000,
    yearsExp: 9,
  },
  {
    name: "Nandana A",
    dept: "Art",
    salary: 60000,
    yearsExp: 2,
  },
  {
    name: "Rohn",
    dept: "Art",
    salary: 80000,
    yearsExp: 5,
  },
  {
    name: "Harry",
    dept: "Engineering",
    salary: 120000,
    yearsExp: 12,
  },
];

console.log("No. of employess: ", employees.length); // No. of employess:  20

console.log(
  "Name and Salary of employees in Engineering dept with salary > 70000 in descending order of salary: ",
);
let chainAns = employees
  .filter((emp) => emp.dept == "Engineering" && emp.salary > 70000)
  .map((emp) => {
    return { name: emp.name, salary: emp.salary };
  })
  .sort((emp1, emp2) => emp2.salary - emp1.salary);
console.log(chainAns);
/* output
[
  { name: 'Sree', salary: 950000 },
  { name: 'Appu', salary: 150000 },
  { name: 'Harry', salary: 120000 },
  { name: 'Devi', salary: 85000 },
  { name: 'Dev', salary: 75000 }
]
*/

// Destructure a nested config object
console.log("\nDestructure a nested config object");

let config = {
  onSave: true,
  defFormatter: "esbenp.prettier-vscode",
  server: {
    port: "5000",
    host: "localhost",
  },
};

const {
  onSave,
  defFormatter,
  server: { port, host },
} = config;
console.log(onSave); // true
console.log(defFormatter); // "esbenp.prettier-vscode"
console.log(port); // "5000"
console.log(host); // "localhost"

// Merging two objects with spread
console.log("\nMerging two objects with spread");

let obj1 = { name: "John", age: "20" };
let obj2 = { job: "Developer", salary: "380000" };
let megrgeObj = { ...obj1, ...obj2 };
console.log(megrgeObj); // { name: 'John', age: '20', job: 'Developer', salary: '380000' }
console.log("entries: ", Object.entries(megrgeObj));
/*
 entries:  [
   [ 'name', 'John' ],
   [ 'age', '20' ],
   [ 'obj2', { job: 'Developer', salary: '380000' } ]
 ]
*/
console.log("keys: ", Object.keys(megrgeObj)); // keys:  [ 'name', 'age', 'obj2' ]
console.log("values: ", Object.values(megrgeObj)); // values:  [ 'John', '20', { job: 'Developer', salary: '380000' } ]

// Deep Clone Object
console.log("\nDeep Clone Object");

function deepClone(obj) {
  if (obj == null || typeof obj != "object") {
    return obj;
  }
  if (Array.isArray(obj)) {
    const arr = [];
    for (const ele of obj) {
      arr.push(deepClone(ele));
    }
    return arr;
  }
  const clone = {};
  for (key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }
  return clone;
}

let original = { a: 1, b: 2, c: 3 };
let clone = deepClone(original);
console.log(clone); // { a: 1, b: 2, c: 3 }
