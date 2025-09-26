// Get elements
const customerName = document.getElementById("customer-name");
const phone = document.getElementById("phone");
const sacks = document.getElementById("sacks");
const weight = document.getElementById("weight");
const date = document.getElementById("date");
const time = document.getElementById("time");
const address = document.getElementById("address");
const notes = document.getElementById("notes");
const form = document.getElementById("order-form");
const ordersList = document.getElementById("orders-list");
const review = document.getElementById("review");


// Load orders
function loadOrders() {
  fetch("http://localhost:3000/orders")
    .then(res => res.json())
    .then(orders => {
      ordersList.innerHTML = "";
      orders.map(order => {
        ordersList.appendChild(createOrderListItem(order));
      });
    })
    .catch(err => {
      alert("Could not load orders. Check server.");
      console.error(err);
    });
}

// Display order in form
function displayOrder(order) {
  customerName.value = order.customerName;
  phone.value = order.phone;
  sacks.value = order.sacks;
  weight.value = order.weight;
  date.value = order.deliveryDate;
  time.value = order.deliveryTime;
  address.value = order.address;
  notes.value = order.notes || "";
}

// Create order list item with delete
function createOrderListItem(order) {
  const li = document.createElement("li");
  li.textContent = `${order.customerName} - ${order.sacks} sacks`;

  // Click to show details
  li.addEventListener("click", () => displayOrder(order));

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", e => {
    e.stopPropagation();
    fetch(`http://localhost:3000/orders/${order.id}`, { method: "DELETE" })
      .then(() => li.remove())
      .catch(err => {
        alert("Could not delete order. Check server.");
        console.error(err);
      });
  });

  li.appendChild(deleteBtn);
  return li;
}

// Submit form
form.addEventListener("submit", e => {
  e.preventDefault();

  const newOrder = {
    customerName: customerName.value,
    phone: phone.value,
    sacks: Number(sacks.value),
    weight: weight.value,
    deliveryDate: date.value,
    deliveryTime: time.value,
    address: address.value,
    notes: notes.value,
    review: "Great quality ginger!" 
  };
//sends a new order from frontend to backend.
  fetch("http://localhost:3000/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newOrder)
  })
    .then(res => res.json())
    .then(order => {
      ordersList.appendChild(createOrderListItem(order));
      form.reset();
    })
    .catch(err => {
      alert("Could not submit order. Check server.");
      console.error(err);
    });
});

// Initial load
loadOrders();
