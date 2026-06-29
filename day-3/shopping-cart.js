class Observer {
  constructor() {
    this.observer = [];
  }
  addObserver(fn) {
    this.observer.push(fn);
  }
  notifyObservers(cart) {
    this.observer.forEach((observer) => observer(cart.items, cart.getTotal()));
  }
}

class Cart {
  constructor(items) {
    this.items = items ? items : [];
    listener.notifyObservers(this);
  }
  addItem(item) {
    item.quantity = 1;
    const presentItemIndex = this.items.findIndex((presentItem) => presentItem.id == item.id);
    let newItems = this.items.map((item) => {
      return { ...item };
    });
    if (presentItemIndex > -1) {
      newItems[presentItemIndex].quantity += 1;
    } else {
      newItems.push(item);
    }
    let newCart = new Cart(newItems);

    stack.push(this);
    return newCart;
  }
  removeItem(id) {
    let newItems = this.items.filter((item) => item.id != id);
    let newCart = new Cart(newItems);
    stack.push(this);
    return newCart;
  }
  updateQuantity(id, qty) {
    if (qty <= 0) return this.removeItem(id);
    let newItems = this.items.map((item) => {
      if (item.id == id) return { ...item, quantity: qty };
      return { ...item };
    });
    let newCart = new Cart(newItems);
    stack.push(this);
    return newCart;
  }
  applyCoupon(id, rate) {
    let newItems = this.items.map((item) => {
      if (item.id == id) {
        let currPrice = item.price;
        return { ...item, price: (currPrice *= (100 - rate) / 100) };
      }
      return { ...item };
    });
    let newCart = new Cart(newItems);
    stack.push(this);
    return newCart;
  }
  getTotal() {
    let total = this.items.reduce((acc, item) => (acc += item.price * item.quantity), 0);
    return total;
  }
  addObserver(fn) {
    this.observer.push(fn);
  }
  notifyObservers(cart) {
    this.observer.forEach((observer) => observer(cart.items, cart.getTotal()));
  }
}

// observer object
let listener = new Observer();

function logItems(items, totalPrice) {
  console.log(`number of products = ${items.length}`);
  console.log(`total price = ${totalPrice}`);
}
listener.addObserver(logItems);

// DOM
const products = document.getElementById('products');
const cartDOM = document.getElementById('cart');

function renderCart(items, totalPrice) {
  cartDOM.replaceChildren();
  items.forEach((item) => {
    let newListItem = document.createElement('li');
    for (const key of Object.keys(item)) {
      newListItem.setAttribute(`data-${key}`, item[key]);
    }
    newListItem.innerHTML = `<span class="name">${item.name}</span>
              <span class="price">${item.price}</span>
              <span class="quantity">${item.quantity}</span>
              <span class="update-qty">
                Update Quantity
                <input type="number" name="update-qty" min='0' />
                <button type="button">Update</button>
              </span>
              <button class='remove' type="button">Remove</button>`;
    cartDOM.appendChild(newListItem);
  });
  let totalPriceSpan = document.getElementById('total-price');
  totalPriceSpan.textContent = `Total Price: ${totalPrice}`;

  localStorage.setItem('cartItems', JSON.stringify(items));
}
listener.addObserver(renderCart);

// let cart = new Cart();
// console.log(cart);

// let item1 = { id: 101, name: 'apple', price: 20 };
// let item2 = { id: 102, name: 'banana', price: 15 };
// let item3 = { id: 103, name: 'cherry', price: 50 };

// // console.log('\n');
// let cart2 = cart.addItem(item1);
// // console.log(cart);
// console.log(cart2);

// cart2.addObserver(logItems);

// console.log('\n');
// let cart3 = cart2.addItem(item2);
// // console.log(cart);
// // console.log(cart2);
// // console.log(cart3);

// // console.log('\ncart 2, before: ', cart2);
// // cart3.items[0].price = 100;
// // console.log('cart 2, after: ', cart2);

// // console.log('\n');
// let cart4 = cart3.removeItem(101);
// // console.log(cart);
// // console.log(cart2);
// // console.log(cart3);
// // console.log(cart4);

// // console.log('\n');
// let cart5 = cart4.updateQuantity(102, 5);
// // console.log(cart4);
// // console.log(cart5);

// let cart6 = cart5.addItem(item3);

// // console.log('\n');
// let cart7 = cart6.applyCoupon(102, 10);
// // console.log(cart6);
// console.log(cart7);

// console.log(cart7.getTotal());

let localCartItems = JSON.parse(localStorage.getItem('cartItems'));
let cartObj = new Cart(localCartItems);

function addItemToCart(event) {
  const isBtn = event.target.tagName == 'BUTTON';
  if (!isBtn) return;
  const item = event.target.closest('li');

  cartObj = cartObj.addItem({
    id: item.dataset.id,
    name: item.dataset.name,
    price: item.dataset.price,
  });
}
products.addEventListener('click', addItemToCart);

function removeItemToCart(event) {
  const isBtn = event.target.tagName == 'BUTTON';
  if (!isBtn) return;
  if (event.target.classList.contains('remove')) {
    const item = event.target.closest('li');
    cartObj = cartObj.removeItem(item.dataset.id);
    return;
  }
  const span = event.target.closest('span');
  if (span.classList.contains('update-qty')) {
    const item = event.target.closest('li');
    const qty = Number(span.querySelector('input').value);
    cartObj = cartObj.updateQuantity(item.dataset.id, qty);
  }
}
cartDOM.addEventListener('click', removeItemToCart);

function applyCouponToCart(event) {
  cartObj = cartObj.applyCoupon(102, 10);
}
const applyCouponBtn = document.querySelector('.apply-coupon');
applyCouponBtn.addEventListener('click', applyCouponToCart);

let stack = [];

function undoCart() {
  if (stack.length == 0) return;
  const prevCart = stack.pop();
  cartObj = prevCart;
  renderCart(prevCart.items, prevCart.getTotal());
}
const undoBtn = document.querySelector('#undo');
undoBtn.addEventListener('click', undoCart);
