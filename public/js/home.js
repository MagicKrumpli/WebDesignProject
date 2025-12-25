"use strict";

let basket = JSON.parse(localStorage.getItem("data")) || [];
let products = [];

fetch("/js/products.json")
  .then(response => response.json())
  .then(data => {
    products = data;
    displayPopularProducts();
  })
  .catch(error => console.error("Error JSON:", error));



function displayPopularProducts() {
  const containerRow = document.getElementById('popular-products-row');
  containerRow.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    let product = products[i];
    containerRow.innerHTML +=
      `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
          <div class="card h-100">
            <img src="${product.image_url}" class="card-img-top" alt="${product.name}">
            <div class="card-body d-flex flex-column justify-content-between">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text">${product.description}</p>
              <div class="row">
                <div class="col">Price: &euro;${(Math.round(product.price * 100) / 100).toFixed(2)}</div>
                <div class="col"><button class="btn btn-success mt-auto" onclick="addToCart(${product.id})">Add to Cart</button></div>
              </div>
            </div>
          </div>
        </div>
      `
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
  calculateAmountInCart();
}

function calculateAmountInCart() {
  const amountInCart = document.getElementById("cart-amount");
  let totalAmountOfItems = basket.map((item) => item.quantity).reduce((acc, curr) => acc + curr, 0);
  amountInCart.innerText = totalAmountOfItems;
};

calculateAmountInCart();