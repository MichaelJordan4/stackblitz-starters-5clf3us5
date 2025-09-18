document.addEventListener("DOMContentLoaded", () => {

  var subscribeButton = document.getElementById("subscribe-button");
  subscribeButton.addEventListener("click", () => {
    showMessage("Thank you for subscribing.");
  });
  
 
  var cart = JSON.parse(sessionStorage.getItem("cart")) || [];
  
  function addToCart(item) {
    cart.push(item);
    sessionStorage.setItem("cart", JSON.stringify(cart));
    showMessage("Item added to the cart: " + item);
  }
  
   var addCartButton = document.querySelectorAll(".add-to-cart-button");
  addCartButton.forEach((button) => {
    button.addEventListener("click", () => {
        var item = button.getAttribute("item");
        addToCart(item);
    })
  });
  
  var viewCartButton = document.getElementById("view-cart-button");
  var cartModal = document.getElementById("cart-modal");
  viewCartButton.addEventListener("click", () => {
      if (cart && cart.length > 0) {
        openCartModal();
        displayCartItems();
      } else {
        showMessage("No items in cart.");
      }
    });
  
    function openCartModal() {
      cartModal.style.display = "block";
    }
  
    function displayCartItems() {
      var cartList = document.getElementById("cart-items");
      cartList.innerHTML = "";
  
      if (cart && cart.length > 0) {
        for (var i = 0; i < cart.length; i++)
        {
          var listItem = document.createElement("li");
          listItem.textContent = cart[i];
          cartList.appendChild(listItem);
        }
      }
    }
  
  var closeCartButton = document.getElementById("close-cart-modal");
  closeCartButton.addEventListener("click", () => {
    closeCartModal();
  });
  function closeCartModal() {
    cartModal.style.display = "none";
  }
  
  const form = document.getElementById("contact-form");
  
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitForm();
  });
  
  function submitForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const feedback = document.getElementById("feedback").value;
    const customOrder = document.getElementById("custom-order").checked;
  
    const customerInfo = {
      name: name,
      email: email,
      phone: phone,
      feedback: feedback,
      customOrder: customOrder,
    };
  
      var storedFormData = JSON.parse(localStorage.getItem("customerInfo")) || [];
      
      storedFormData.push(customerInfo);
  
    localStorage.setItem(name, JSON.stringify(customerInfo));
  
    const who = JSON.parse(localStorage.getItem(name));
    showMessage("Thank you for your message, " + who.name + "!");
  };
    
  
  displayCartItems();
  
    
  
  function showMessage(message) {
    alert(message);
  };
  
  });