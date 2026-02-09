let cartProduct = [];

// ===== Update Cart Total =====
const updateTotal = () => {
  let totalPrice = 0;

  document.querySelectorAll(".item").forEach(item => {
    const priceText = item.querySelector(".item-total").textContent; 
    const price = Number(priceText.replace("₹", ""));
    totalPrice += price;
  });

  const totalEl = document.querySelector(".cart-total");
  if (totalEl) {
    totalEl.textContent = `₹${totalPrice}`;
  }
};

// ===== Update Cart Badge Count =====
const updateCartCount = () => {
  const countEl = document.querySelector(".cart-value");
  if (countEl) {
    countEl.textContent = cartProduct.length;
  }
};

// Load products from Data.json
fetch("Data.json")
  .then(response => response.json())
  .then(products => {
    const cart_list = document.querySelector(".card-list");
    cart_list.innerHTML = "";

    products.forEach(product => {
      const order_card = document.createElement("div");
      order_card.classList.add("order-card");

      order_card.innerHTML = `
        <div class="card">
          <img src="${product.img}" alt="${product.name}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">₹${product.price}</h4>
        <a href="#" class="btn cart-btn">Add to Cart</a>
      `;
      cart_list.appendChild(order_card);

      const cartBtn = order_card.querySelector(".cart-btn");
      cartBtn.addEventListener("click", (e) => {
        e.preventDefault();
        addToCart(product);
      });
    });
  })
  .catch(err => console.error("Error loading JSON:", err));

// ===== Add to Cart =====
const addToCart = (product) => {
  
  const existingProduct = cartProduct.find(item => item.name === product.name);
  if (existingProduct) {
    console.log("item already in cart");
    return;
  }

  cartProduct.push(product);
  updateCartCount(); 

  let quantity = 1;
  let price = Number(product.price);

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");


  cartItem.innerHTML = `
    <div class="item-image">
      <img src="${product.img}" alt="">
    </div>
    <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">₹${product.price}</h4>
    </div>
    <div class="flex">
      <a href="#" class="quantity-btn minus">
        <i class="fa-solid fa-minus"></i>
      </a>
      <h4 class="quantity-value">${quantity}</h4>
      <a href="#" class="quantity-btn plus">
        <i class="fa-solid fa-plus"></i>
      </a>
    </div>
  `;

  const cartList = document.querySelector(".cart-list");
  cartList.appendChild(cartItem);

  const itemTotal = cartItem.querySelector(".item-total");
  const plusBtn = cartItem.querySelector(".plus");
  const quantityValue = cartItem.querySelector(".quantity-value");
  const minusBtn = cartItem.querySelector(".minus");

  // PLUS
  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `₹${price * quantity}`;
    updateTotal();
  });

  // MINUS
  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `₹${price * quantity}`;
      updateTotal();
    } else {
      // remove item from UI
      cartItem.remove();
      // remove from array
      cartProduct = cartProduct.filter(item => item.name !== product.name);
      updateTotal();
      updateCartCount(); 
    }
  });

  // update total after adding
  updateTotal();
};

// ===== Cart Tab Open / Close =====
const cart_tab = document.querySelector(".cart-tab");
const cart_icon = document.querySelector(".cart-icon");
const close_btn = document.querySelector(".close-btn");

cart_icon.addEventListener("click", () => {
  cart_tab.classList.add("cart-tab-active");
});

close_btn.addEventListener("click", () => {
  cart_tab.classList.remove("cart-tab-active");
});

// initialize badge on load
updateCartCount();
