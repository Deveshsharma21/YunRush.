var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const bar = document.querySelector('.bar');
const mobileMenu = document.querySelector('.mobile-menu');
const closeIcon = document.querySelector('.fa-bars');

bar.addEventListener('click', ()=>mobileMenu.classList.toggle('mobile-menu-active'));
//bar.addEventListener('click', ()=>closeIcon.classList.toggle('fa-xmark'));

let productList = [];
let cartProduct = [];


const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;
  document.querySelectorAll('.item').forEach(item => {

    const quantity = parseInt(item.querySelector('.quantity-value').textContent);
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
    
    totalPrice += price;
    totalQuantity += quantity;
  });

   cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
   cartValue.textContent = totalQuantity;
}


const showData = () => {
  productList.forEach(product => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');
    orderCard.innerHTML = `<div class="card-img">
     <img src="${product.image}">
     </div>
     <h4>${product.name}</h4>
     <h4 class="price">${product.price}</h4>
     <a href="#" class="btn cart-btn">Add to Cart</a>`;

    cardList.appendChild(orderCard)

    const cartBtn = orderCard.querySelector('.cart-btn');
    cartBtn.addEventListener('click', (event) => {
      event.preventDefault();
      addToCart(product);
    });

  });
};

const addToCart = (product) => {

  const existingproduct = cartProduct.find(item => item.id === product.id)
  if (existingproduct) {
    alert('Item already exists!');
    return;
  }

  cartProduct.push(product);


  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  let quantity = 1;

  let price = parseFloat(product.price.replace('$', ''));

  cartItem.innerHTML = `
  <div class="item-image">
  <img src="${product.image}">
  </div>
  <div class="detail">
  <h4>${product.name}</h4>
  <h4 class="item-total">${product.price}</h4>
  </div>
  <div class="flex">
  <a href="#" class="quantity-btn minus">
  <i class="fa-solid fa-minus"></i>
  </a>
  <h4 class="quantity-value">${quantity}</h4>
  <a href="#" class="quantity-btn plus">
  <i class="fa-solid fa-plus"></i>
  </a>
  </div>`

  cartList.appendChild(cartItem);

  updateTotals();

  const quantityValue = cartItem.querySelector('.quantity-value');
  const minusBtn = cartItem.querySelector('.minus');
  const itemPrice = cartItem.querySelector('.item-total');
  const plusBtn = cartItem.querySelector('.plus');



  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemPrice.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemPrice.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    }
    else {
      cartItem.classList.add('item-slide-out');
      setTimeout(() => {

        cartItem.remove();
        cartProduct = cartProduct.filter(item => item.id !== product.id);
        updateTotals()
      }, 300);
    };
  });

};

cartIcon.addEventListener('click', () => {
  cartTab.classList.add('cart-tab-active');
});

closeBtn.addEventListener('click', () => {
  cartTab.classList.remove('cart-tab-active');
});

function appData() {
  fetch('products.json').then(response => response.json()).then
    (data => {
      productList = data;
      console.log(productList);
      showData();
    })
};

appData();
