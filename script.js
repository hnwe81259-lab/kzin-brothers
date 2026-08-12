// Shop Now Button
const shopButton = document.querySelector(".hero button");

if(shopButton){
    shopButton.addEventListener("click", function () {
        alert("Welcome to K Zin & Brothers! Fresh products are available.");
    });
}

function showProducts(category) {

    let productList = document.getElementById("product-list");

    productList.style.display = "grid";

    productList.innerHTML = "";

    products[category].forEach(product => {

        productList.innerHTML += `
        <div class="product-card">
            <h3>${product.name}</h3>
            <p>Unit: ${product.unit}</p>
            <p>Price: ${product.price}</p>
        </div>
        `;

    });
}

const searchInput = document.getElementById("searchInput");

if(searchInput){

    const productCards = document.querySelectorAll(".product-card");

    searchInput.addEventListener("keyup", function(){

        let searchText = searchInput.value.toLowerCase();

        productCards.forEach(function(product){

            let productName = product.querySelector("h3").textContent.toLowerCase();

            if(productName.includes(searchText)){
                product.style.display = "block";
            }
            else{
                product.style.display = "none";
            }

        });

    });

}

// Add to Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productCards = document.querySelectorAll(".product-card");


productCards.forEach(card => {

    let button = document.createElement("button");

    button.innerHTML = "Add to Cart 🛒";

    button.className = "order-btn";

    card.appendChild(button);


    button.onclick = function(){

        let name = card.querySelector("h3").innerText;

        let priceText = card.querySelectorAll("p")[1].innerText;

        let price = parseInt(priceText.replace(/\D/g,''));


        let item = cart.find(p => p.name === name);


        if(item){

            item.qty += 1;

        }else{

            cart.push({

                name:name,
                price:price,
                qty:1

            });

        }


        localStorage.setItem("cart", JSON.stringify(cart));


        alert(name + " added to cart 🛒");


    };


});