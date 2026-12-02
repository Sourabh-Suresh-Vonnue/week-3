// Impure function
console.log('Impure function');

function updateUserImpure(users, id, changes) {
  const user = users.find((user) => user.id === id);
  Object.assign(user, changes);
}

usersObj = [
  {
    id: 101,
    name: 'John',
    dept: 'Engg',
  },
  {
    id: 102,
    name: 'George',
    dept: 'Sci',
  },
];

console.log('Original, before: ', usersObj);
/*
Original, before:  [
  { id: 101, name: 'John', dept: 'Engg' },
  { id: 102, name: 'George', dept: 'Sci' }
]
*/
updateUserImpure(usersObj, 102, { dept: 'Engg' });
console.log('Original, after: ', usersObj);
/*
Original, after:  [
  { id: 101, name: 'John', dept: 'Engg' },
  { id: 102, name: 'George', dept: 'Engg' }
]
*/
console.log('\t Original object-array changed.'); // Original object-array changed.

// Pure function
console.log('\nPure function');
function updateUserPure(users, id, changes) {
  let newUsers = users.map((user) => {
    if (user.id === id) {
      return { ...user, ...changes };
    } else {
      return { ...user };
    }
  });
  return newUsers;
}

usersObj2 = [
  {
    id: 101,
    name: 'John',
    dept: 'Engg',
  },
  {
    id: 102,
    name: 'George',
    dept: 'Sci',
  },
];

console.log('Original, before: ', usersObj2);
/*
Original, before:  [
  { id: 101, name: 'John', dept: 'Engg' },
  { id: 102, name: 'George', dept: 'Sci' }
]
*/
let updatedUsers = updateUserPure(usersObj2, 102, { dept: 'Engg' });
console.log('Original, after: ', usersObj2);
/*
Original, after:  [
  { id: 101, name: 'John', dept: 'Engg' },
  { id: 102, name: 'George', dept: 'Sci' }
]
*/
console.log('Updated users: ', updatedUsers);
/*
Updated users:  [
  { id: 101, name: 'John', dept: 'Engg' },
  { id: 102, name: 'George', dept: 'Engg' }
]
*/
console.log('\t Original object-array did NOT changed.'); // Original object-array did NOT changed.

// five-step pipeline
console.log('\nfive-step pipeline');

function parseCSV(csv) {
  let [header, ...rows] = csv.trim().split('\n');
  header = header.split(',').map((h) => h.trim());
  return rows.map((row) => {
    return row.split(',').reduce((acc, value, index) => {
      return { ...acc, [header[index]]: value };
    }, {});
  });
}

function validateRows(rows) {
  return rows.map((row) => {
    let isValid = true;
    if ((row.rainfall && isNaN(row.rainfall)) || row.rainfall.trim() == '') {
      isValid = false;
    }
    if ((row?.flood ?? '').trim() === '') {
      isValid = false;
    }
    return { ...row, isValid: isValid };
  });
}

function transformRows(rows) {
  return rows.map((row) => {
    return { ...row, startDate: new Date(row.startDate), endDate: new Date(row.endDate) };
  });
}

function filterInvalid(rows) {
  return rows.filter((row) => row.isValid);
}

function formatOutput(rows) {
  if (rows.length == 0) return {};
  let keys = ['rainfall', 'duration', 'floodProneArea', 'flood'];
  let res = Object.fromEntries(keys.map((key) => [key, []]));
  const milliSecPerDay = 1000 * 60 * 60 * 24;
  rows.forEach((row) => {
    res['rainfall'].push(row.rainfall);
    res['duration'].push((row.endDate - row.startDate) / milliSecPerDay);
    res['floodProneArea'].push(row.floodProneArea);
    res['flood'].push(row.flood);
  });
  return res;
}

let csv = `rainfall, startDate, endDate, floodProneArea, flood
10, 2021-07-12, 2021-07-13, yes,  
50, 2021-08-01, 2021-08-05, yes, 1
37, 2021-09-21, 2021-09-23, no, 0
37ms, 2021-09-21, 2021-09-23, no, 0`;

console.log('Input: \n', csv);

// let r1 = parseCSV(csv);
// console.log(r1);
// // console.log(csv);
// let r2 = validateRows(r1);
// console.log(r2);
// // console.log(r1);
// let r3 = transformRows(r2);
// console.log(r3);
// // console.log(r2);
// let r4 = filterInvalid(r3);
// console.log(r4);
// // console.log(r3);
// let r5 = formatOutput(r4);
// console.log(r5);
// // console.log(r4);

let pipeline =
  (...functions) =>
  (initialValue) =>
    functions.reduce((newValue, fn) => fn(newValue), initialValue);

pipelineCSV = pipeline(parseCSV, validateRows, transformRows, filterInvalid, formatOutput);
let output = pipelineCSV(csv);
console.log('Output\n', output);
/*
Output
 {
  rainfall: [ '50', '37' ],
  duration: [ 4, 2 ],
  floodProneArea: [ ' yes', ' no' ],
  flood: [ ' 1', ' 0' ]
}
*/

// deepFreeze(obj)
console.log('\ndeepFreeze(obj)');

let trianglObj = {
  noOfSides: 3,
  color: 'blue',
  angles: [30, 60, 90],
};

function deepFreeze(obj) {
  for (const key in obj) {
    if (typeof obj[key] === 'object') {
      deepFreeze(obj[key]);
    }
  }
  Object.freeze(obj);
}

// console.log(typeof trianglObj, typeof trianglObj.angles);
deepFreeze(trianglObj);

trianglObj.noOfSides = 5;
trianglObj.angles[0] = 1000;
console.log(trianglObj); // { noOfSides: 3, color: 'blue', angles: [ 30, 60, 90 ] }
console.log("can't change value of the object. It got frozen"); // can't change value of the object. It got frozen
