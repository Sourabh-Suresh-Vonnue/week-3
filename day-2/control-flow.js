// 1. gradeToLetter
console.log('gradeToLetter');

function gradeToLetter(score) {
  if (score >= 90) return 'A';
  else if (score >= 80) return 'B';
  else if (score >= 70) return 'C';
  else if (score >= 60) return 'D';
  else if (score >= 50) return 'E';
  else console.log('F');
}

function gradeToLetter2(score) {
  switch (true) {
    case score >= 90:
      return 'A';
      break;
    case score >= 80:
      return 'B';
      break;
    case score >= 70:
      return 'C';
      break;
    case score >= 60:
      return 'D';
      break;
    case score >= 50:
      return 'E';
      break;

    default:
      return 'F';
      break;
  }
}

function gradeToLetter3(score) {
  let grade =
    score >= 90
      ? 'A'
      : score >= 80
        ? 'B'
        : score >= 70
          ? 'C'
          : score >= 60
            ? 'D'
            : score >= 50
              ? 'E'
              : 'F';
  return grade;
}

let grades = {};
for (i = 0; i <= 49; i++) grades[i] = 'F';
for (i = 50; i <= 59; i++) grades[i] = 'E';
for (i = 60; i <= 69; i++) grades[i] = 'D';
for (i = 70; i <= 79; i++) grades[i] = 'C';
for (i = 80; i <= 89; i++) grades[i] = 'B';
for (i = 90; i <= 100; i++) grades[i] = 'A';
function gradeToLetter4(score) {
  return grades[score];
}

// console.log(gradeToLetter(95));
// console.log(gradeToLetter2(95));
// console.log(gradeToLetter3(95));
// console.log(gradeToLetter4(95));

console.log('Benchmark 1M calls\n');

console.time('gradeToLetter if/else');
for (let i = 0; i < 1000000; i++) {
  gradeToLetter(80);
}
console.timeEnd('gradeToLetter if/else'); // gradeToLetter if/else: 1.532ms

console.time('gradeToLetter switch');
for (let i = 0; i < 1000000; i++) {
  gradeToLetter2(80);
}
console.timeEnd('gradeToLetter switch'); // gradeToLetter switch: 1.749ms

console.time('gradeToLetter ternary chain');
for (let i = 0; i < 1000000; i++) {
  gradeToLetter3(80);
}
console.timeEnd('gradeToLetter ternary chain'); // gradeToLetter ternary chain: 1.606ms

console.time('gradeToLetter lookup object');
for (let i = 0; i < 1000000; i++) {
  gradeToLetter4(80);
}
console.timeEnd('gradeToLetter lookup object'); // gradeToLetter lookup object: 1.676ms

// 2. process Queue loop
console.log('\nprocess Queue loops');

function processQueue(items) {
  while (items.length > 0) {
    const item = items.shift();
    console.log(`${item} processed`);
  }
}

function processQueue2(items) {
  do {
    const item = items.shift();
    console.log(`${item} processed`);
  } while (items.length > 0);
}

function processQueue3(items) {
  for (const item of items) {
    const item = items.shift();
    console.log(`${item} processed`);
  }
}

function processQueue4(items) {
  items.map((item) => {
    console.log(`${item} processed`);
  });
}

items = ['item 1', 'item 2', 'item 3'];

console.log('\nusing while: ');
processQueue([...items]);

console.log('\nusing do-while: ');
processQueue2([...items]);

console.log('\nusing for...of: ');
processQueue3([...items]);

console.log('\nusing map: ');
processQueue4([...items]);

// 3. validate user
function validateUser(user) {
  // double not (!!) ensures that return value is boolean
  return !!(user && user.email && user.email.includes('@') && user.role === 'admin');
}

// 4. refactor
console.log('\ngradeToLetter Refactored');
function gradeToLetterRefactored(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  if (score >= 50) return 'E';
  console.log('F');
}

console.log(gradeToLetterRefactored(85));
