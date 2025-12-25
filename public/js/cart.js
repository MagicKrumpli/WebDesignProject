"use strict";

let basket = JSON.parse(localStorage.getItem("data")) || [];
let products = [];

fetch("/js/products.json")
  .then(response => response.json())
  .then(data => {
    products = data;
    displayProductInCart();
  })
  .catch(error => console.error("Ошибка загрузки JSON:", error));


calculateAmountInCart();


function calculateAmountInCart() {
  const amountInCart = document.getElementById("cart-amount");
  let totalAmountOfItems = basket.map((item) => item.quantity).reduce((acc, curr) => acc + curr, 0);
  amountInCart.innerText = totalAmountOfItems;
};

function displayProductInCart() {
  const containerRow = document.getElementById('cart-products-row');
  containerRow.innerHTML = '';
  if (basket.length > 0) {
    basket.forEach(item => {
      let id = item.id;
      let quantity = item.quantity;

      let inCartProduct = products.find(pr => pr.id == id);

      containerRow.innerHTML +=
        `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
          <div class="card h-100">
            <img src="${inCartProduct.image_url}" class="card-img-top" alt="${inCartProduct.name}">
            <div class="card-body d-flex flex-column justify-content-between">
              <h5 class="card-title">${inCartProduct.name}</h5>
              <p class="card-text">${inCartProduct.description}</p>
              <div class="row">
                <div class="col">Price: &euro;${(Math.round(inCartProduct.price * 100) / 100).toFixed(2)}</div>
                <div class="col mt-auto" id="cart-item-quantity-${inCartProduct.id}">Quantity: ${quantity}</div>
              </div>
              <div class="btn-group">
                <button class="btn btn-danger" onclick="reduceFromCart(${inCartProduct.id})">-1</button>
                <button class="btn btn-success" onclick="addToCart(${inCartProduct.id})">+1</button>
                <button class="btn btn-outline-dark" onclick="removeFromCart(${inCartProduct.id})"><img src="images/icons/cart-bin.png" alt="shopping" style="width: 50px; height: auto;"></button>
              </div>
          </div>
        </div>
      `
    });

    TotalAmount();
  } else {
    containerRow.innerHTML += '<h3>No items in the cart</h3>'
  }
}

function addToCart(prodId) {
  let itemInCart = basket.find((item) => item.id === prodId);

  if (itemInCart === undefined) {
    basket.push({
      id: prodId,
      quantity: 1,
    });
  } else {
    itemInCart.quantity++;
  }

  localStorage.setItem("data", JSON.stringify(basket));

  console.log(basket);

  updateItemQuanitity(prodId);
  calculateAmountInCart();
  TotalAmount();
}

function reduceFromCart(prodId) {
  let itemInCart = basket.find((item) => item.id === prodId);

  if (itemInCart === undefined) return;
  else if (itemInCart.quantity <= 1) return
  else {
    itemInCart.quantity--;
  }

  updateItemQuanitity(prodId);

  console.log(basket);
  localStorage.setItem("data", JSON.stringify(basket));

  calculateAmountInCart();
  TotalAmount();
}

function removeFromCart(prodId) {

  basket = basket.filter(item => item.id !== prodId);

  localStorage.setItem("data", JSON.stringify(basket));

  displayProductInCart();
  calculateAmountInCart();
  TotalAmount();
}

function TotalAmount() {
  if (basket.length > 0) {
    const cartTotalCostElem = document.getElementById('cart-total-cost');
    cartTotalCostElem.innerHTML = '';
    let totalCost = 0;
    basket.forEach(item => {
      let id = item.id;
      let quantity = item.quantity;

      let inCartProduct = products.find(pr => pr.id == id);
      totalCost += inCartProduct.price * quantity;
    })
    cartTotalCostElem.innerHTML += `
      Total Cost: <b>&euro;${(Math.round(totalCost * 100) / 100).toFixed(2)}</b>
    `
    const cartCheckoutRow = document.getElementById('cart-to-checkout');
    cartCheckoutRow.hidden = false;
  }
  else return;
};

function updateItemQuanitity(itemId) {
  const cartItemQuantityElem = document.getElementById(`cart-item-quantity-${itemId}`);
  let item = basket.find(item => item.id == itemId)
  cartItemQuantityElem.innerHTML = `Quantity: ${item.quantity}`
};





