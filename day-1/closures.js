function createCounter() {
  let count = 0;

  function increment() {
    count++;
  }
  function decrement() {
    count--;
  }
  function getCount() {
    return count;
  }
  function reset() {
    count = 0;
  }

  return { increment, decrement, getCount, reset };
}

let c = createCounter();
c.increment();
c.increment();
c.increment();
console.log(c.getCount()); // 3
c.decrement();
console.log(c.getCount()); // 2
c.reset();
console.log(c.getCount()); // 0
console.log(c.count); // undefined

// memoization
console.log("\nmemoization");
function memoize(fn) {
  const cache = new Map();

  return function (args) {
    if (cache.has(args)) {
      return cache.get(args);
    }
    const ans = fn(args);
    cache.set(args, ans);
    return ans;
  };
}

function slowFib(n) {
  if (n <= 2) {
    return 1;
  }
  return slowFib(n - 1) + slowFib(n - 2);
}

const memFib = memoize(slowFib);

console.log("First call (slower)");
console.time("first call");
console.log(memFib(43));
console.timeEnd("first call");  // ~ first call: 2.113s

console.log("Second call (faster)");
console.time("second call");
console.log(memFib(43));
console.timeEnd("second call"); // ~ second call: 0.076ms

// once
console.log("\nonce");
function once(fn) {
  let called = false;
  let ans = null;

  return function (...args) {
    if (!called) {
      ans = fn(args);
      called = true;
      return ans;
    }
    return ans;
  };
}
function double(...n) {
  return 2 * n[0];
}

const onceDouble = once(double);
console.log(onceDouble(5));
console.log(onceDouble(7));

// Fn call Rate Limiter
console.log("\nFn call Rate Limiter");

let now = Date.now();
now2 = Date.now();

function createRateLimier(fn, maxCalls, windowMs) {
  let calls = [];

  return function (...args) {
    const now = Date.now();

    calls = calls.filter((callTime) => {
      return now - callTime < windowMs;
    });

    if (calls.length < maxCalls) {
      calls.push(now);
      return fn.apply(this, args);
    }

    throw new Error("max calls reached in the timeframe");
  };
}
function triple(...args) {
  return 3 * args[0];
}

const limitedTriple = createRateLimier(triple, 3, 1000);
console.log(limitedTriple(1));
console.log(limitedTriple(2));
console.log(limitedTriple(3));

try {
  console.log(limitedTriple(4)); // will throw an error.
} catch (e) {
  console.error(e);
}
