// flatMap()
console.log('flatMap()');

const orders = [
  {
    orderId: 101,
    items: [{ name: 'apple' }, { name: 'banana' }],
  },
  {
    orderId: 102,
    items: [{ name: 'mango' }],
  },
];

const flatOrderItems = orders.flatMap((order) => {
  return order.items.map((item) => ({ orderId: order.orderId, ...item }));
});

console.log(flatOrderItems);
/*
[
  { orderId: 101, name: 'apple' },
  { orderId: 101, name: 'banana' },
  { orderId: 102, name: 'mango' }
]
*/

// findLast() and findLastIndex()
console.log('\nfindLast() and findLastIndex()');

let logs = [
  {
    id: 101,
    time: '10:00',
    status: 'success',
    message: 'Connected successfully.',
  },
  {
    id: 102,
    time: '10:30',
    status: 'error',
    message: 'Invalid name.',
  },
  {
    id: 103,
    time: '11:00',
    status: 'wait',
    message: 'waiting for responce...',
  },
  {
    id: 104,
    time: '11:30',
    status: 'error',
    message: 'Do not have access',
  },
];

let recentError = logs.findLast((log) => log.status === 'error');
console.log('Recent error is, ', recentError);
/*
Recent error is,  {
  id: 104,
  time: '11:30',
  status: 'error',
  message: 'Do not have access'
}
*/
let recentErrorIndex = logs.findLastIndex((log) => log.status === 'error');
console.log('Recent error index is, ', recentErrorIndex); // Recent error index is,  3

// chunk(arr, size)
console.log('\nchunk(arr, size)');

function chunk(arr, size) {
  let res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
}

let arr1 = [10, 20, 30, 40, 50, 60, 70, 80];
arr1Chunk = chunk(arr1, 3);
console.log(arr1Chunk); // [ [ 10, 20, 30 ], [ 40, 50, 60 ], [ 70, 80 ] ]

// zip(...arrays)
console.log('\nzip(...arrays)');

function zip(...arrays) {
  const minLength = Math.min(...arrays.map((array) => array.length));
  let res = Array.from({ length: minLength }, (_, index) => 0);
  //   let res = Array.from({ length: minLength }, (_, index) => {
  //     return arrays.map((array) => array[index]);
  //   });
  //   return res.flat();
  arrays.forEach((array, arrNo) => {
    for (let i = 0, insertAt = arrNo; i < minLength; i++, insertAt += minLength) {
      res[insertAt] = array[i];
    }
  });
  return res;
}

let arr2 = [1, 2, 3];
let arr3 = ['a', 'b', 'c'];
let arr4 = ['x', 'y', 'z'];

let zipArr2Arr3Arr4 = zip(arr2, arr3, arr4);
console.log(zipArr2Arr3Arr4); // [1, 'a', 'x', 2, 'b', 'y', 3, 'c', 'z']

// groupBy(arr, keyFn)
console.log('\ngroupBy(arr, keyFn)');
function groupBy(arr, keyFn) {
  return arr.reduce((acc, ele) => {
    const key = keyFn(ele);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(ele);
    return acc;
  }, {});
}

let arr5 = [1, 2, 3, 4, 5, 6, 7];
let result = groupBy(arr5, (num) => (num % 2 == 0 ? 'even' : 'odd'));
console.log(result); // { odd: [ 1, 3, 5, 7 ], even: [ 2, 4, 6 ] }
let arr6 = ['apple', 'banana', 'cherry', 'mango'];
let result2 = groupBy(arr6, (str) => str.length); // { '5': [ 'apple', 'mango' ], '6': [ 'banana', 'cherry' ] }
console.log(result2);

// monthly calendar array
console.log('\nmonths');

let months = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(2026, i, 1);
  return {
    month: date.toLocaleString('en-us', { month: 'long' }),
    noOfDays: new Date(2026, i + 1, 0).getDate(),
    startWeekDay: date.toLocaleString('en-us', { weekday: 'long' }),
  };
});
console.log(months);
/*
[
  { month: 'January', noOfDays: 31, startWeekDay: 'Thursday' },
  { month: 'February', noOfDays: 28, startWeekDay: 'Sunday' },
  { month: 'March', noOfDays: 31, startWeekDay: 'Sunday' },
  { month: 'April', noOfDays: 30, startWeekDay: 'Wednesday' },
  { month: 'May', noOfDays: 31, startWeekDay: 'Friday' },
  { month: 'June', noOfDays: 30, startWeekDay: 'Monday' },
  { month: 'July', noOfDays: 31, startWeekDay: 'Wednesday' },
  { month: 'August', noOfDays: 31, startWeekDay: 'Saturday' },
  { month: 'September', noOfDays: 30, startWeekDay: 'Tuesday' },
  { month: 'October', noOfDays: 31, startWeekDay: 'Thursday' },
  { month: 'November', noOfDays: 30, startWeekDay: 'Sunday' },
  { month: 'December', noOfDays: 31, startWeekDay: 'Tuesday' }
]
*/
