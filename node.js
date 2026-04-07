// WhatsApp Order Button
document.getElementById("whatsappBtn").addEventListener("click", function () {
    const phone = "916205992617"; // Baithak Cafe WhatsApp number
    const message = "Hello Baithak Cafe, I want to place an order ☕";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
});

// ================= ADD TO CART =================
let cart = [];
let total = 0;

function addToCart(itemName, price) {
    cart.push({ name: itemName, price: price });
    total += price;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${item.name} - ₹${item.price}
            <button onclick="removeItem(${index})">❌</button>`;
        cartItems.appendChild(li);
    });

    totalPrice.innerText = total;
}

function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

function orderOnWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello Baithak Cafe ☕%0A%0A";
    message += "🧾 *My Order:*%0A";

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - ₹${item.price}%0A`;
    });

    message += `%0A💰 *Total Amount:* ₹${total}%0A`;
    message += `%0APlease confirm my order. धन्यवाद 🙏`;

    const phone = "916205992617"; // Baithak Cafe WhatsApp number
    const url = `https://wa.me/${phone}?text=${message}`;

    window.open(url, "_blank");
}