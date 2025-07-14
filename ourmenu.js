console.log("Hey from ourmenu.js");

let foodItems = [];
fetchFoodItems();

async function fetchFoodItems() {

    try {
        const response = await fetch("foodItems.json");
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }


        foodItems = await response.json();
        console.log(foodItems);
        populateMenu(foodItems);

    } catch (error) {
        console.error("Error fetching food items:", error);
    }

}

function populateMenu(foodItems) {

    const categories = {
        'bestSellers': [],
        'trending': [],
        'starter': [],
        'beverages': [],
        'main-course': [],
    }

    foodItems.forEach(item => {

        // is this item a best seller?
        if (item.best_seller === "yes") {
            categories['bestSellers'].push(item);
        }

        // is this item trending?
        if (item.trending === "yes") {
            categories['trending'].push(item);
        }


        // put it in approperiate category
        let cat = item.category.toLowerCase().replace(" ", "-");

        // main course  -> main-course

        categories[cat].push(item);

    });

    for (const category in categories) {
        const categoryContainer = document.getElementById(category);
        console.log(categoryContainer);


        const innerHTML = categories[category].map(item => createMenuItem(item)).join("");
        console.log(typeof (innerHTML));

        categoryContainer.querySelector(".ourmenu-items").innerHTML = innerHTML;
    }

    console.log(categories);
}

function createMenuItem(item) {

    const html = `          
    <div class="ourmenu-card">
            <img
              src="${item.imageurl}"
              alt="${item.title}"
            />
            <div class="menu-card-content">
              <h4>${item.title}</h4>
              <p>${item.description}</p>
              <span
                >Price: <strike class="strike-price">$${item.actual_price}</strike> $${item.selling_price}</span
              </span>
            </div>
            <div onClick="addtoCart('${item.id}' , '${item.selling_price}' , '${item.title}' , '${item.imageurl}')" class="add-to-cart-btn">
              <button class="cta-button">Add to Cart</button>
            </div>
    </div>`;

    return html;

}


function addtoCart(itemId, itemPrice, itemTitle, itemImageUrl) {
    // console.log("Item added to cart:", itemId, itemPrice, itemTitle, itemImageUrl);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const itemIndex = cart.findIndex(item => item.id === itemId);

    if(itemIndex > -1){
        console.log(cart[itemIndex]);
        cart[itemIndex].quantity += 1;
    }else{
        cart.push({
            id: itemId,
            price: itemPrice,
            title: itemTitle,
            imageUrl: itemImageUrl,
            quantity: 1
        });
    }
localStorage.setItem("cart", JSON.stringify(cart));

}

// add event listeners to all add to cart buttons

// 1. title
// 2. price
// 3. id
// 4. imageurl





// Search functionality

function searchItems(query) {

    const searchContainer = document.getElementById("search-items").querySelector(".ourmenu-items");
    searchContainer.innerHTML = ""; // Clear previous search results
    if (query.length < 2) return;


    console.log(foodItems);
    const filteredItems = foodItems.filter(
        item => item.title.toLowerCase().includes(query.toLowerCase())
    );

    if (filteredItems.length === 0) {
        searchContainer.innerHTML = "<p>No items found</p>";
    } else {
        const searchHTML = filteredItems.map(item => createMenuItem(item)).join("");
        searchContainer.innerHTML = searchHTML;
    }
}


let searchTimeout = null;
document.querySelector(".search-input").addEventListener("input", (event) => {
    const query = event.target.value;
    // searchItems(query);
    console.log("Search query:", query);

    if (query) {
        if (searchTimeout) clearTimeout(searchTimeout);

        searchTimeout = setTimeout(() => {
            searchItems(query);
        }, 1000);
    }
})