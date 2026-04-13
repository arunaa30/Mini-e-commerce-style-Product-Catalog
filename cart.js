let cart = JSON.parse(localStorage.getItem("cart")) || [];

// GROUP SAME PRODUCTS (quantity system)
function getCartWithQty() {
    let map = {};

    cart.forEach(item => {
        if (map[item.id]) {
            map[item.id].qty += 1;
        } else {
            map[item.id] = { ...item, qty: 1 };
        }
    });

    return Object.values(map);
}

function displayCart() {
    let cartItems = getCartWithQty();
    let html = "";
    let total = 0;

    if (cartItems.length === 0) {
        html = "<p style='text-align:center;'>Cart is empty</p>";
    } else {
        cartItems.forEach(item => {
            let itemTotal = item.price * item.qty;
            total += itemTotal;

            html += `
            <div class="card">
                <img src="${item.image}" style="height:120px">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.qty}</p>
                <p><b>Total: ₹${itemTotal}</b></p>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>`;
        });
    }

    document.getElementById("cart").innerHTML = html;
    document.getElementById("total").innerText = "Grand Total: ₹" + total;
}

// REMOVE ALL ITEMS OF SAME ID
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

displayCart();