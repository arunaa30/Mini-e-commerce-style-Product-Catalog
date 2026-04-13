let products = [];
let filtered = [];
let currentPage = 1;
const perPage = 4;

// FETCH DATA
fetch("./products.json")
    .then(res => {
        if (!res.ok) {
            throw new Error("Failed to load JSON");
        }
        return res.json();
    })
    .then(data => {
        console.log("Loaded products:", data); // DEBUG
        products = data;
        filtered = [...products];
        displayProducts();
        setupPagination();
    })
    .catch(err => {
        console.error("ERROR:", err);
        document.getElementById("products").innerHTML =
            "<p style='color:red;text-align:center;'>Failed to load products</p>";
    });

// DISPLAY PRODUCTS
function displayProducts() {
    const start = (currentPage - 1) * perPage;
    const paginated = filtered.slice(start, start + perPage);

    let html = "";

    if (paginated.length === 0) {
        html = "<p>No products found</p>";
    } else {
        paginated.forEach(p => {
            html += `
            <div class="card">
                <img src="${p.image}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>`;
        });
    }

    document.getElementById("products").innerHTML = html;
}

// PAGINATION
function setupPagination() {
    let pages = Math.ceil(filtered.length / perPage);
    let buttons = "";

    for (let i = 1; i <= pages; i++) {
        buttons += `<button onclick="changePage(${i})">${i}</button>`;
    }

    document.getElementById("pagination").innerHTML = buttons;
}

function changePage(page) {
    currentPage = page;
    displayProducts();
}

// SEARCH
document.getElementById("search").addEventListener("input", e => {
    let value = e.target.value.toLowerCase();

    filtered = products.filter(p =>
        p.name.toLowerCase().includes(value)
    );

    currentPage = 1;
    displayProducts();
    setupPagination();
});

// CATEGORY FILTER
document.getElementById("category").addEventListener("change", e => {
    let cat = e.target.value;

    filtered = cat === "all"
        ? [...products]
        : products.filter(p => p.category === cat);

    currentPage = 1;
    displayProducts();
    setupPagination();
});

// SORTING
document.getElementById("sort").addEventListener("change", e => {
    let val = e.target.value;

    if (val === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (val === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts();
});

// ADD TO CART
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = products.find(p => p.id === id);
    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item added to cart!");
}