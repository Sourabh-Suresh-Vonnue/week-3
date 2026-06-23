console.log(typeof null); // 'object'

console.log(typeof []); // 'object'

console.log(typeof {}); // 'object'

console.log(typeof NaN); // 'number'

console.log(typeof function () {}); // 'function'

console.log(0 == false); // true

console.log('' == false); // true

console.log(null == undefined); // true

console.log(null === undefined); // false

console.log(NaN === NaN); // false

console.log(1 + '2'); // '12'

console.log('3' - 1); // 2

console.log(true + true); // 2

console.log([] + []); // ''
// Reason - javascript converts array to string then concat them.
// String of empty array is "" and that of [1,2] is "1,2"

console.log([] + {}); // '[object Object]'
// Reason - javascript converts both array and object to string.
// array into "" and object into "[object Object]"

// typeof of one value for each primitive type plus object and function​
console.log(typeof 234); // 'number'
console.log(typeof -342); // 'number'
console.log(typeof 32.45); // 'number'

console.log(typeof 'Hello'); // 'string'

console.log(typeof true); // boolean
console.log(typeof false); // boolean

console.log(typeof undefined); // 'undefined'

console.log(typeof 2435345397972384798273n); // 'bigint'

console.log(typeof null); // 'object'

console.log(typeof Symbol('id')); // 'symbol'

console.log(typeof { name: 'John' }); // 'object'

console.log(
  typeof function () {
    return true;
  }
); // 'function'

console.log(typeof ['as', 423]); // 'object'
