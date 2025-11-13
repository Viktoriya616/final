document.addEventListener("DOMContentLoaded", () => {
  const ordersList = document.getElementById("ordersList");
  const clearAllBtn = document.getElementById("clearAll");
  const searchInput = document.getElementById("searchInput");

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  function renderOrders(filter = "") {
    ordersList.innerHTML = "";

    const filteredOrders = orders.filter(order => {
      const text = `
        ${order.address}
        ${order.method}
        ${order.payment}
        ${order.total}
        ${order.date}
      `.toLowerCase();
      return text.includes(filter.toLowerCase());
    });

    if (filteredOrders.length === 0) {
      ordersList.innerHTML = "<p style='font-size:1.2rem;'>No matching orders.</p>";
      return;
    }

    filteredOrders.forEach((order, index) => {
      const div = document.createElement("div");
      div.className = "order-card";
      div.style.transition = "opacity 0.5s, transform 0.5s";
      div.innerHTML = `
        <div class="order-details">
          <span><strong>Order #${index + 1}</strong></span>
          <span><strong>Address:</strong> ${order.address}</span>
          <span><strong>Payment method:</strong> ${order.method}</span>
          <span><strong>Payment:</strong> ${order.payment}</span>
          <span><strong>Total:</strong> $${order.total}</span>
          <span><strong>Date:</strong> ${order.date}</span>
        </div>
        <button class="remove-btn" data-index="${index}">Remove</button>
      `;
      ordersList.appendChild(div);
    });

    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;

        if (!confirm("Are you sure you want to remove this order?")) return;

        const card = e.target.closest(".order-card");
        card.style.opacity = 0;
        card.style.transform = "translateX(100px)";
        setTimeout(() => {
          orders.splice(index, 1);
          localStorage.setItem("orders", JSON.stringify(orders));
          renderOrders(searchInput.value);
        }, 500);
      });
    });
  }

  searchInput.addEventListener("input", (e) => {
    renderOrders(e.target.value);
  });

  clearAllBtn.addEventListener("click", () => {
    if (!confirm("Are you sure you want to remove all orders?")) return;

    const allCards = document.querySelectorAll(".order-card");
    allCards.forEach(card => {
      card.style.opacity = 0;
      card.style.transform = "translateX(100px)";
    });

    setTimeout(() => {
      orders = [];
      localStorage.setItem("orders", JSON.stringify(orders));
      renderOrders(searchInput.value);
    }, 500);
  });

  renderOrders();
});
