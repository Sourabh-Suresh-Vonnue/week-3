// event loop code snippet in functions
// calling a function at a time
function f1() {
  console.log('1');
  setTimeout(() => console.log('2'), 0);
  Promise.resolve().then(() => console.log('3'));
  queueMicrotask(() => console.log('4'));
}
// f1(); // 1 3 4 2

function f2() {
  setTimeout(() => console.log('2'), 0);
  console.log('1');
  Promise.resolve().then(() => console.log('3'));
  queueMicrotask(() => console.log('4'));
}
// f2(); // 1 3 4 2

function f3() {
  setTimeout(() => console.log('2'), 0);
  Promise.resolve().then(() => console.log('3'));
  queueMicrotask(() => console.log('4'));
  console.log('1');
}
// f3(); // 1 3 4 2

function f4() {
  console.log('1');
  setTimeout(() => console.log('2'), 0);
  Promise.resolve().then(setTimeout(() => console.log('3'), 0));
  queueMicrotask(() => console.log('4'));
}
// f4(); // 1 4 2 3

function f5() {
  console.log('1');
  Promise.resolve().then(setTimeout(() => console.log('3'), 0));
  setTimeout(() => console.log('2'), 0);
  queueMicrotask(() => console.log('4'));
}
// f5(); // 1 4 2 3

function f6() {
  setTimeout(() => console.log('2'), 0);
  queueMicrotask(() => setTimeout(() => console.log('4'), 0));
  Promise.resolve().then(() => console.log('3'));
  console.log('1');
}
// f6(); // 1 3 2 4

function f7() {
  setTimeout(() => console.log('1'), 0);
  setTimeout(() => console.log('2'), 0);
  queueMicrotask(() => setTimeout(() => console.log('4'), 0));
  Promise.resolve().then(() => console.log('3'));
}
// f7(); // 3 1 2 4

function f8() {
  setTimeout(() => console.log('1'), 0);
  setTimeout(() => queueMicrotask(() => console.log('2')));
  queueMicrotask(() => console.log('3'));
  Promise.resolve().then(() => console.log('4'));
}
// f8(); // 3 4 1 2

function f9() {
  setTimeout(() => setTimeout(() => console.log('1'), 0));
  setTimeout(() => queueMicrotask(() => console.log('2')));
  queueMicrotask(() => console.log('3'));
  Promise.resolve().then(() => console.log('4'));
}
// f9(); // 3 4 2 1

function f10() {
  console.log('1');
  setTimeout(() => console.log('2'), 0);
  Promise.resolve().then(() => console.log('3')); // here console.log is put into microqueue.
  queueMicrotask(() => console.log('4'));
  console.log('5');
}
// f10(); // 1 5 3 4 2

function f11() {
  console.log('1');
  setTimeout(() => console.log('2'), 0);
  Promise.resolve().then(console.log('3')); // here console.log is directly called.
  queueMicrotask(() => console.log('4'));
  console.log('5');
}
// f11(); // 1 3 5 4 2
