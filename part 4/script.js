document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("purchaseForm");
  const addressInput = document.getElementById("address");
  const methodSelect = document.getElementById("method");
  const paymentRadios = document.querySelectorAll("input[name='payment']");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    if (!addressInput.value.trim()) {
      setInvalid(addressInput);
      valid = false;
    } else {
      setValid(addressInput);
    }

    if (!methodSelect.value) {
      setInvalid(methodSelect);
      valid = false;
    } else {
      setValid(methodSelect);
    }

    const selectedPayment = document.querySelector("input[name='payment']:checked");
    if (!selectedPayment) {
      paymentRadios.forEach(r => r.classList.add("invalid"));
      valid = false;
    } else {
      paymentRadios.forEach(r => r.classList.remove("invalid"));
    }

    if (!valid) return;

    const address = addressInput.value.trim();
    const method = methodSelect.value;
    const payment = selectedPayment.value;

    const confirmOrder = confirm(
      `Please confirm your order:\n\nAddress: ${address}\nPayment method: ${method}\nPayment: ${payment}`
    );

    if (!confirmOrder) {
      alert("Order cancelled.");
      return;
    }

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const newOrder = {
      address,
      method,
      payment,
      total: 120, 
      date: new Date().toLocaleString()
    };
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    alert("Order successfully placed!");
    form.reset();
    [addressInput, methodSelect].forEach(el => el.classList.remove("valid"));
  });

  function setInvalid(element) {
    element.classList.add("invalid");
    element.classList.remove("valid");
    element.nextElementSibling.style.display = "block";
  }

  function setValid(element) {
    element.classList.remove("invalid");
    element.classList.add("valid");
    element.nextElementSibling.style.display = "none";
  }
});
