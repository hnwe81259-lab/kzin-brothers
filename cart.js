let cart = JSON.parse(localStorage.getItem("cart")) || [];


let cartItems = document.getElementById("cart-items");

let total = document.getElementById("total-price");


let totalPrice = 0;


cartItems.innerHTML="";


cart.forEach(item => {


totalPrice += item.price * item.qty;


cartItems.innerHTML += `

<div class="cart-card">

<h3>${item.name}</h3>

<p>${item.price} MMK</p>

<p>
Quantity: ${item.qty}
</p>

<p>
Total: ${item.price * item.qty} MMK
</p>


</div>

`;

});


total.innerHTML = "Total: " + totalPrice + " MMK";