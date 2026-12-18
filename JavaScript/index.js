// DOM elements
const navBtnOpen = document.getElementById("navBtnOpen");
const navBtnClose = document.getElementById("navBtnClose");
const navMenu = document.getElementById("navMenu");
const prodContainer = document.getElementById("prodContainer")

// Buttons event listeners that triggers the functions for opening and closing the nav men. 
navBtnOpen.addEventListener("click", navToggleOpen)
navBtnClose.addEventListener("click", navToggleClose)

// Functions for opening and closing the nav menu.
function navToggleOpen() {navMenu.classList.add("open")};
function navToggleClose() {navMenu.classList.remove("open")};

// Fetching the JSON product data and creates the products cards. 
async function loadJSON(file) {
    try {
        const response = await fetch(file);
        if(!response.ok){
            throw new Error ("HTTP Error " + response.status)
        }
        const products = await response.json();
        const landingPage = prodContainer.classList.contains("cardContainer")

        let productDisplay = products;

        // Displays only the popular products for the landing page
        if (landingPage){
            productDisplay = products.filter(product => product.popular === true);
        }

        productDisplay.forEach(product => {
            const cardItem = document.createElement("li");
            cardItem.classList.add("cardItem")
            cardItem.innerHTML=
            `
                <div class="cardPreview">
                    <img src="${product.prodImg}" alt="${product.alt_img}">
                    <button class="cardBtn">Add to basket <span>&#8593;</span></button>
                </div>

                <div class="cardInfo">
                    <h3>${product.prod_title}</h3>
                    <p>${product.prod_price} Kr / kg</p>
                </div>

                <p class="cardAmount">${product.prod_amount} kg</p>
            `
            prodContainer.appendChild(cardItem);
   
        });

    }   
    catch(error){
        prodContainer.innerHTML = `<li>No products to show. Reload page or comeback later</li>`;
    }
}

// Control to only load product that if the product container is present
if (document.getElementById("prodContainer")){
    loadJSON("/JSON/products.json");
}
