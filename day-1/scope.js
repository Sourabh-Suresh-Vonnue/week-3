// no initialization or assigment
var v0;
console.log(v0); // undefined
let l0;
console.log(l0); // undefined
// const c0;   // Error. SyntaxError: Missing initializer in const declaration
// console.log(c0);

// Assigment
var v1 = 1;
let l1 = 2;
const c1 = 3;

console.log(v1); // 1
console.log(l1); // 2
console.log(c1); // 3

// re-assigment
v1 = 4;
console.log(v1); // 4
l1 = 5;
console.log(l1); // 5
// c1 = 6;  // will cause an error. TypeError: Assignment to constant variable.

// scope
{
  var v2 = 11;
  let l2 = 12;
  const c2 = 13;

  console.log(v2); // 11
  console.log(l2); // 12
  console.log(c2); // 13
}

console.log(v2); // 11
// console.log(l2); // Error. ReferenceError: l2 is not defined
// console.log(c2); // Error. ReferenceError: c2 is not defined

// hoisting and temporal dead zone
console.log(v3); // undefined
// console.log(l3); // Error. ReferenceError: Cannot access 'l3' before initialization. Temporal dead zone
// console.log(c3); // Error. ReferenceError: Cannot access 'c3' before initialization

var v3 = 21;
let l3 = 22;
const c3 = 23;

console.log("nested functions");
let o1 = 1;
function f1() {
  let o2 = 2;

  function f2() {
    let o3 = 3;

    function f3() {
      console.log(o3);
      console.log(o2);
      console.log(o1);
    }

    f3();
  }

  f2();
}

f1();

console.log("var-in-loop bug");
for (var i = 0; i < 3; i++) {
  setTimeout(function f4() {
    console.log(i);
  }, 1000);
} // 3 3 3

setTimeout(() => {
  console.log("fixed with let");
}, 1000);

for (let i = 0; i < 3; i++) {
  setTimeout(function f4() {
    console.log(i);
  }, 1000);
} // 0 1 2
