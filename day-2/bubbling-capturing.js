// Bubbling and Capturing
const outerDiv = document.getElementById('outer-div');
const middleDiv = document.getElementById('middle-div');
const innerDiv = document.getElementById('inner-div');

function bubbling(event) {
  console.log('Bubbling:\n', 'Target: ', event.target, '\nCurrent: ', this);
}
function capturing(event) {
  console.log('Capturing:\n', 'Target: ', event.target, '\nCurrent: ', this);
}

outerDiv.addEventListener('click', bubbling);
middleDiv.addEventListener('click', bubbling);
innerDiv.addEventListener('click', bubbling);
outerDiv.addEventListener('click', capturing, { capture: true });
middleDiv.addEventListener('click', capturing, { capture: true });
innerDiv.addEventListener('click', capturing, { capture: true });

// stopProgation()
const parentDiv = document.getElementById('parent-div');
const childDiv = document.getElementById('child-div');

parentDiv.addEventListener('click', function (event) {
  console.log('\nTarget: ', event.target, '\nCurrent: ', this);
});
childDiv.addEventListener('click', function (event) {
  console.log('\nTarget: ', event.target, '\nCurrent: ', this);
  event.stopPropagation();
});

// stopImmediatePropagation()
const randomDiv = document.getElementById('random-div');
randomDiv.addEventListener('click', function (event) {
  console.log('\nHi, 1st event listner');
  event.stopImmediatePropagation();
});
randomDiv.addEventListener('click', function (event) {
  console.log('\nHi, 2nd event listner');
});

// preventDefault()
const form = document.querySelector('form');
form.addEventListener('submit', function (event) {
  event.preventDefault();
  console.log('\npage reload prevented.');
});

const anchor = document.querySelector('a');
anchor.addEventListener('click', function (event) {
  event.preventDefault();
  console.log('\nlink navigation prevented.');
});
