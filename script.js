document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login");

  // sa log in page
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const name = document.getElementById("name").value.trim();
      const password = document.getElementById("password").value.trim();
      const id = document.getElementById("id").value.trim();
      const message = document.getElementById("message");

      if (name === "" || password === "" || id === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
      }

      // storage ng user credentials
      localStorage.setItem("name", name);
      localStorage.setItem("password", password);
      localStorage.setItem("id", id);

      // Para di direct agad sa main page
      message.textContent = "Redirecting to main page...";
      message.style.color = "green";

      // delay
      setTimeout(() => {
        window.location.href = "main.html";
      }, 1500);
    });
  }

  // sa main page
  const userNameEl = document.getElementById("userName");
  const userIdEl = document.getElementById("userId");

  if (userNameEl && userIdEl) {
    const name = localStorage.getItem("name");
    const id = localStorage.getItem("id");

    // ulit pag walang input na data
    if (!name || !id) {
      window.location.href = "index.html";
      return;
    }

    userNameEl.textContent = name;
    userIdEl.textContent = "ID: " + id;
  }
});

// Log out
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}

// eto yung sa cart and receipt
let cartItems = [];

// Add item to cart
function addItem(name, price) {
  const existingItem = cartItems.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartItems.push({ name, price, quantity: 1 });
  }
  updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
  const cartList = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  cartList.innerHTML = "";

  let total = 0;

  cartItems.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const li = document.createElement("li");
    li.innerHTML = `
      <span><strong>${item.name}</strong> - ₱${item.price} x </span>
      <input type="number" min="1" value="${item.quantity}" class="qty-input" onchange="changeQuantity(${index}, this.value)">
      <span> = ₱${itemTotal}</span>
      <button class="delete-btn" onclick="removeItem(${index})">❌</button>
    `;
    cartList.appendChild(li);
  });

  cartTotal.textContent = "Total: ₱" + total;
}

// para ma change yung dami
function changeQuantity(index, newQty) {
  newQty = parseInt(newQty);
  if (isNaN(newQty) || newQty < 1) newQty = 1;
  cartItems[index].quantity = newQty;
  updateCartDisplay();
}

// Remove item
function removeItem(index) {
  cartItems.splice(index, 1);
  updateCartDisplay();
}

// Place order tapos receipt
function placeOrder() {
  if (cartItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const modal = document.getElementById("receiptModal");
  const receipt = document.getElementById("receiptDetails");

  let total = 0;
  let receiptHTML = "<ul style='list-style:none; padding:0;'>";

  cartItems.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    receiptHTML += `<li>${item.name} - ₱${item.price} x ${item.quantity} = ₱${itemTotal}</li>`;
  });

  receiptHTML += `</ul><p><strong>Total:</strong> ₱${total}</p>`;
  receipt.innerHTML = receiptHTML;

  modal.style.display = "flex";

  // pag place order, clear na yung cart
  cartItems = [];
  updateCartDisplay();
}

// Close receipt
function closeReceipt() {
  document.getElementById("receiptModal").style.display = "none";
}
