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

// chaining
// getUser()    // fn call
//   .then((user) => getOrders(user.id))
//   .then((orderId) => getOrderDetails(orderId))
//   .then((orderDetails) => console.log('Order details', orderDetails)) // Order details { orderId: 201, products: [ 'Laptop', 'mouse' ], totalPrice: 70000 }
//   .catch((error) => console.log(error.message));

// async/await
async function asyncGetUserOrderDetails() {
  try {
    let user = await getUser();
    let orderId = await getOrders(user.id);
    let orderDetails = await getOrderDetails(orderId);
    console.log(orderDetails); // { orderId: 201, products: [ 'Laptop', 'mouse' ], totalPrice: 70000 }
  } catch (e) {
    console.log(e.message);
  }
}

// asyncGetUserOrderDetails();    // fn call

// loadDashboard
async function loadDashboard(userId) {
  let results;
  try {
    results = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users?id=${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/todos?userId=${userId}`),
    ]);
  } catch (error) {
    console.log('error while fetch in parallel');
    throw error;
  }

  let firstPostId;
  try {
    let posts = await results[1].json();
    firstPostId = posts[0].id;
  } catch (error) {
    console.log('error while parsing posts response into json');
    throw error;
  }

  try {
    let firstPostCommentsResponce = await fetch(
      `https://jsonplaceholder.typicode.com/comments?postId=${firstPostId}`
    );
    let firstPostComments = await firstPostCommentsResponce.json();
    console.log(firstPostComments);
  } catch (error) {
    console.log("error while fetching first post's comment");
    throw error;
  }
}
try {
  //   loadDashboard(1);    // fn call
} catch (error) {
  console.log(error.message);
}

// squential vs parallel
async function squential() {
  console.time('squential');

  await new Promise((resolve) => {
    setTimeout(() => resolve(1), 2000);
  }).then(console.log);

  await new Promise((resolve) => {
    setTimeout(() => resolve(2), 3000);
  }).then(console.log);

  console.timeEnd('squential'); // squential: 5.015s (sum of two times)
}
// squential();    // fn call

async function parallel() {
  console.time('parallel');

  let p1 = new Promise((resolve) => {
    setTimeout(() => resolve(1), 2000);
  }).then(console.log);

  let p2 = new Promise((resolve) => {
    setTimeout(() => resolve(2), 3000);
  }).then(console.log);

  await Promise.all([p1, p2]);
  console.timeEnd('parallel'); // parallel: 3.003s (maximum of two)
}
// parallel();    // fn call

async function f1() {
  let arr = [1, 2, 3];
  arr.forEach(async (ele) => {
    await new Promise((resolve) => resolve(ele)).then(console.log);
  });
  console.log('Completed');
}
// f1(); // Completed 1 2 3    // fn call

async function f2() {
  let arr = [1, 2, 3];
  for (const ele of arr) {
    await new Promise((resolve) => resolve(ele)).then(console.log);
  }
  console.log('Completed');
}
// f2(); // 1 2 3 Completed    // fn call

async function f3() {
  let arr = [1, 2, 3];
  let results = await Promise.all(arr.map(async (ele) => new Promise((resolve) => resolve(ele))));
  results.forEach((result) => console.log(result));
  console.log('Completed');
}
// f3(); // 1 2 3 Completed    // fn call
