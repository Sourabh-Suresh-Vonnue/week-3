class ValidationError extends Error {
  constructor(message, statusCode = 400, fieldName) {
    super(message);
    this.name = 'Validation Error';
    this.statusCode = statusCode;
    this.fieldName = fieldName;
  }
}

function test() {
  throw new ValidationError('Invalide email', 400, 'email');
}
try {
  test();
} catch (e) {
  console.log(e.message, e.statusCode, e.fieldName);
}

// 2.
function parseUserInput(input) {
  if (!input) {
    throw new TypeError('Input missing');
  }
  if (input < 0 || input > 200) {
    throw new RangeError('Input out of range limit');
  }
  if (input % 7 != 0) {
    throw new ValidationError('Not divisable by 7', 403, 'number');
  }
}

// 3.
try {
  parseUserInput(13);
} catch (e) {
  if (e instanceof TypeError) {
    console.log(e.message);
  } else if (e instanceof RangeError) {
    console.log(e.message);
  } else if (e instanceof ValidationError) {
    console.log(e.message);
  } else {
    throw e;
  }
}

// 4.
window.onerror = function (message, url, line, col, err) {
  //   alert(`${message} at line ${line}, col ${col}, of ${url}, ${err.statusCode}`);
  let overlay = document.getElementById('error-overlay');
  overlay.querySelector('p').textContent = `${err} of ${url}`;
  overlay.style.display = 'block';
};

window.addEventListener('unhandledrejection', function (event) {
  event.preventDefault();
  console.log(event.reason);
  let overlay = document.getElementById('error-overlay');
  overlay.querySelector('p').textContent = `${event.reason}`;
  overlay.style.display = 'block';
});

// Promise.reject('Promise error');
