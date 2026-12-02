// five Promises
new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('1');
    reject('2'); // ignored
    reject('3'); // ignored
    resolve('4'); // ignored
  }, 0);
}).then(
  (result) => console.log(result), // 1
  (error) => console.log(error)
);

new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('1');
    resolve('2'); // ignored
    reject('3'); // ignored
    resolve('4'); // ignored
  }, 0);
}).then(
  (result) => console.log(result),
  (error) => console.log(error) // 1
);

new Promise((resolve, reject) => {
  let num = 6;
  setTimeout(() => {
    if (num % 2 == 0) return resolve('even');
    else return reject('odd');
  });
}).then((result) => console.log(result)); // even

new Promise((resolve, reject) => {
  let num = 5;
  setTimeout(() => {
    if (num % 2 == 0) return resolve('even');
    else return reject('odd');
  });
}).catch((err) => console.log(err)); // odd

function f1(num) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (num > 10) return resolve('success');
      else return reject('error');
    });
  });
}
f1(5)
  .then((value) => console.log(value))
  .catch((err) => console.log(err)); // error
f1(25)
  .then((value) => console.log(value)) // success
  .catch((err) => console.log(err));

// Promise chaining
console.log('\nPromise chaining');

function getUser() {
  return new Promise((resolve, reject) => {
    resolve({ name: 'John', id: 101, age: 40 });
  });
}
function getOrders(userId) {
  return new Promise((resolve, reject) => {
    if (!userId) reject(new Error('user id does not exits.'));
    let userOrders = [{ userId: 101, orderIds: [201, 202] }];
    const orderIds = userOrders.find((userOrder) => userOrder.userId == userId).orderIds;
    resolve(orderIds[0]);
  });
}
function getOrderDetails(orderId) {
  return new Promise((resolve, reject) => {
    let orders = [{ orderId: 201, products: ['Laptop', 'mouse'], totalPrice: 70000 }];
    const orderDetails = orders.find((order) => order.orderId == orderId);
    resolve(orderDetails);
  });
}

getUser()
  .then((user) => getOrders(user.id))
  .then((orderId) => getOrderDetails(orderId))
  .then((orderDetails) => console.log('Order details', orderDetails)) // Order details { orderId: 201, products: [ 'Laptop', 'mouse' ], totalPrice: 70000 }
  .catch((error) => console.log(error.message));

// Promise.all
console.log('Promise.all');
console.time('Promise.all');
Promise.all([
  new Promise((resolve) => setTimeout(() => resolve(1), 2000)),
  new Promise((resolve) => setTimeout(() => resolve(2), 5000)),
  new Promise((resolve) => setTimeout(() => resolve(3), 3000)),
]).then((result) => {
  console.timeEnd('Promise.all'); // Promise.all: 5.002s
  console.log(result); // [1, 2, 3]
});

// Promise.allSettled
console.log('Promise.allSettled');
Promise.allSettled([
  new Promise((resolve, reject) => setTimeout(() => resolve(1), 2000)),
  new Promise((resolve, reject) => setTimeout(() => reject(2), 1000)),
]).then((result) => console.log(result));
/*
[
  { status: 'fulfilled', value: 1 },
  { status: 'rejected', reason: 2 }
]
*/

// Promise.race
console.log('Promise.race');
Promise.race([
  new Promise((resolve, reject) => setTimeout(() => reject(1), 3000)),
  new Promise((resolve) => setTimeout(() => resolve(2), 2000)),
  new Promise((resolve) => setTimeout(() => resolve(3), 5000)),
]).then(console.log); // 2
