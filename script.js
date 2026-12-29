//* 1.  Variables and Scope

// 1. var
var canteenName = "RGUKT";
var canteenName = "campus canteen";

console.log("Canteen Name: ", canteenName);

// 2. let
let quantity = 2;
console.log("Initial Quantity: ", quantity);

quantity = 3;
console.log("Updated quantity: ", quantity);

// 3. const
const price = 90;
console.log("price: ", price);

//---Scope

// 1. global scope
const globalCanteenName = " Rgukt";
function displayGlobalScope() {
  console.log("Global Scope: ", globalCanteenName);
}

displayGlobalScope();

// 2. function scope
function demonstrateFunctionScope() {
  let Amount = 120;
  console.log("Function Scope: ", Amount);
}
demonstrateFunctionScope();
// console.log(Amount) //!ReferenceError

// 3. Block Scope
if (true) {
  let discount = 10;
  const gst = 5;
  console.log("Block Scope - discount:", discount);
  console.log("block scope - gst: ", gst);
}

// 4. lexical scope
function demonstrateLexicalScope() {
  let cartTotal = 130;
  function displayTotal() {
    console.log("Lexical Scope: ", cartTotal);
  }
  displayTotal();
}
demonstrateLexicalScope();

// Buttons
const scopeBtn = document.getElementById("scopeBtn");
const scopeOutput = document.getElementById("scopeOutput");

scopeBtn.addEventListener("click", function () {
  // execute the scope demonstration
  displayGlobalScope();
  demonstrateFunctionScope();
  demonstrateLexicalScope();

  // display result
  scopeOutput.innerHTML = `
    <h3>Variable Demostration</h3>
    <p>Canteen Name: ${canteenName}</p>
    <p>Quantity: ${quantity}</p>
    <p>Price: ₹${price}</p>

    <h3>Scope Demostration:</h3>
    <p>Global Scope: ${globalCanteenName}</p>
    <p>Function Scope: ₹120</p>
    <p>Block Scope: Discount 10%, Gst 5%</p>
    <p>Lexical Scope: Cart Total ₹130</p>
    `;
});

//* -- Functions

// 1. function declaration
function calculateTotal(price, quantity) {
  let total = price * quantity;
  return total;
}

// calling the function
let billAmount = calculateTotal(80, 2);
console.log("total bill: ", billAmount);

// -- function with parameter without parameter with return value without return
// function calculateTotal(price, quantity) {
//   return price * quantity;
// }

function welcome() {
  console.log("Welcome to RGUKT Canteen");
}

function getTotal() {
  return 160;
}

function showOrderMessage() {
  console.log("Order placed successfully");
}

const declarationBtn = document.getElementById("declarationBtn");
const declarationOutput = document.getElementById("declarationOutput");

declarationBtn.addEventListener("click", function () {
  let result = calculateTotal(80, 2);
  declarationOutput.innerHTML = `
    <p>Food Item: Veg Fried Rice</p>
    <p>Price: ₹80</p>
    <p>Quantity: 2</p>
    <strong>Total: ${result}</strong>
    `;

  console.log("Function Declaration: ", result);
});

// 2. function expression
const calculateGST = function (amount) {
  let gst = amount * 0.05;
  return gst;
};

let gstAmount = calculateGST(500);
console.log("GST amount: ", gstAmount);

const expressionBtn = document.getElementById("expressionBtn");
const expressionOutput = document.getElementById("expressionOutput");

expressionBtn.addEventListener("click", function () {
  let gst = calculateGST(500);
  expressionOutput.innerHTML = `
    <p>Bill Amount: ₹500</p>
    <p>GST Rate: 5%</p>
    <strong>GST Amount: ${gst}</strong>
    `;

  console.log("Function EXpression: ", gst);
});

// 3. arrow function
const calculateDiscount = (amount) => {
  return amount * 0.1;
};

let discountAmount = calculateDiscount(500);

console.log("Discount: ", discountAmount);

const arrowBtn = document.getElementById("arrowBtn");
const arrowOutput = document.getElementById("arrowOutput");

arrowBtn.addEventListener("click", function () {
  let discount = calculateDiscount(500);

  arrowOutput.innerHTML = `
        <p>Bill Amount: ₹500</p>
        <p>Discount Rate 10%</p>
        <strong>Discount Amount: ${discount}</strong>
        `;

  console.log("Arrow Function: ", discount);
});

// 4. anonymous function
const anonymousBtn = document.getElementById("anonymousBtn");
const anonymousOutput = document.getElementById("anonymousOutput");

anonymousBtn.addEventListener("click", function () {
  anonymousOutput.innerHTML = `
    <p>Welcome to Rgukt Canteen!</p>
    <strong>Anonymous function executed successfully.</strong>
    `;

  console.log("Anonymous Function: Button Clicked");
});

// 5. IIFE
(function () {
  console.log("Campus Canteen Application Initialized");

  const iifeOutput = document.getElementById("iifeOutput");

  if (iifeOutput) {
    iifeOutput.textContent = "Canteen application initialized successfully!";
  }
})();

const iifeBtn = document.getElementById("iifeBtn");

iifeBtn.addEventListener("click", function () {
  // An IIFE inside the click callback
  (function () {
    const message = "Canteen initialized again!";

    document.getElementById("iifeOutput").textContent = message;

    console.log("IIFE:", message);
  })();
});

// function based on parameters
function addNumbers(a, b) {
  return a + b;
}

function welcomeStudent() {
  return "Welcome to RGUKT Canteen!";
}

function calculateSquare(number) {
  return number * number;
}

function displayOrderMessage() {
  console.log("Your order is placed successfully!");
}

const parameterBtn = document.getElementById("parameterBtn");

const parameterOutput = document.getElementById("parameterOutput");

parameterBtn.addEventListener("click", function () {
  let sum = addNumbers(10, 20);

  let message = welcomeStudent();

  let square = calculateSquare(5);

  displayOrderMessage();

  parameterOutput.innerHTML = `
        <p>With Parameters: 10 + 20 = ${sum}</p>

        <p>Without Parameters: ${message}</p>

        <p>With Return Value: 5 × 5 = ${square}</p>

        <p>Without Return Value:
        Check the browser console.</p>
    `;

  console.log("With Parameters:", sum);

  console.log("Without Parameters:", message);

  console.log("With Return Value:", square);
});

//*--- Events
const mouseFoodCard = document.getElementById("mouseFoodCard");
const mouseOutput = document.getElementById("mouseOutput");

// click
mouseFoodCard.addEventListener("click", function () {
  mouseOutput.textContent = "Food card clicked!";
});

// double click
mouseFoodCard.addEventListener("dblclick", function () {
  mouseOutput.textContent = "Veg Fried Rice - Price: 80/-";
});

// mouse over
mouseFoodCard.addEventListener("mouseover", function () {
  mouseFoodCard.style.backgroundColor = "lightYellow";
  mouseOutput.textContent = "Mouse entered the food card.";
});

// mouse out
mouseFoodCard.addEventListener("mouseout", function () {
  mouseFoodCard.style.backgroundColor = "";
  mouseOutput.textContent = " Mouse Left the food card.";
});

// mouse down
mouseFoodCard.addEventListener("mousedown", function () {
  mouseOutput.textContent = "MOuse button pressed!!";
});

// mouse up
mouseFoodCard.addEventListener("mouseup", function () {
  mouseOutput.textContent = "Mouse button released!";
});

// mouse move
mouseFoodCard.addEventListener("mousemove", function (event) {
  mouseOutput.textContent = `Mouse position: X = ${event.offsetX}, Y = ${event.offsetY}`;
});
// test btn
const testMouseBtn = document.getElementById("testMouseBtn");
testMouseBtn.addEventListener("click", function () {
  mouseOutput.textContent =
    "Try click, double-click, hover and mover the food card.";
});

//--- keyboard events
const foodSearch = document.getElementById("foodSearch");

const keyboardOutput = document.getElementById("keyboardOutput");

// keydown
foodSearch.addEventListener("keydown", function (event) {
  keyboardOutput.textContent = `Key pressed: ${event.key}`;
});

// keyup
foodSearch.addEventListener("keyup", function (event) {
  keyboardOutput.textContent = `Key released: ${event.key}`;

  console.log("Search text:", foodSearch.value);
});
// test
const testKeyboardBtn = document.getElementById("testKeyboardBtn");

testKeyboardBtn.addEventListener("click", function () {
  keyboardOutput.textContent =
    "Click inside the search box and press any keyboard key.";
});

// ----- Form Events
const orderForm = document.getElementById("orderForm");

const customerName = document.getElementById("customerName");

const foodQuantityInput = document.getElementById("foodQuantityInput");

const foodCategory = document.getElementById("foodCategory");

const formOutput = document.getElementById("formOutput");

// input event
customerName.addEventListener("input", function () {
  formOutput.textContent = `Customer name: ${customerName.value}`;
});

// change event
foodCategory.addEventListener("change", function () {
  formOutput.textContent = `Selected category: ${foodCategory.value}`;
});

// focus event
customerName.addEventListener("focus", function () {
  customerName.style.backgroundColor = "lightyellow";

  formOutput.textContent = "Customer name field is active.";
});

// blur event
customerName.addEventListener("blur", function () {
  customerName.style.backgroundColor = "white";

  if (customerName.value.trim() === "") {
    formOutput.textContent = "Please enter your name.";
  } else {
    formOutput.textContent = "Customer name entered successfully.";
  }
});

// submit event
orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = customerName.value.trim();
  const quantity = Number(foodQuantityInput.value);
  const category = foodCategory.value;

  formOutput.innerHTML = `
        <h4>Test Order Details</h4>
        <p>Customer: ${name}</p>
        <p>Quantity: ${quantity}</p>
        <p>Category: ${category}</p>
        <strong>Order submitted successfully!</strong>
    `;

  console.log("Form submitted successfully.");
});

// test
const testFormBtn = document.getElementById("testFormBtn");

testFormBtn.addEventListener("click", function () {
  formOutput.textContent =
    "Try typing, changing the category, focusing, blurring and submitting the form.";
});

// ----- window events
document.addEventListener("DOMContentLoaded", function () {
  console.log("HTML document is ready.");

  document.getElementById("pageOutput").textContent =
    "HTML document loaded successfully.";
});

// load
window.addEventListener("load", function () {
  console.log("All page resources have loaded.");
});

// resize
window.addEventListener("resize", function () {
  document.getElementById("pageOutput").textContent =
    `Window width: ${window.innerWidth}px,
         Window height: ${window.innerHeight}px`;
});

// scroll
window.addEventListener("scroll", function () {
  document.getElementById("scrollOutput").textContent =
    `Scroll position: ${window.scrollY}px`;
});

// test
const testWindowBtn = document.getElementById("testWindowBtn");

testWindowBtn.addEventListener("click", function () {
  document.getElementById("pageOutput").textContent =
    "Resize your browser or scroll the page to test window events.";
});

//* ---- Event Handling
// inline
function showInlineMessage() {
  alert("Welcome to RGUKT Canteen!");
}

// dom event prop
const domEventBtn = document.getElementById("domEventBtn");
const eventHandlingOutput = document.getElementById("eventHandlingOutput");

domEventBtn.onclick = function () {
  eventHandlingOutput.textContent =
    "Order button clicked using DOM event property!";
};

// addEventListener
const listenerDemoBtn = document.getElementById("listenerDemoBtn");

function showListenerMessage() {
  eventHandlingOutput.textContent = "Event listener is working!";
}

listenerDemoBtn.addEventListener("click", showListenerMessage);

// removeEventListener
const removeListenerBtn = document.getElementById("removeListenerBtn");

removeListenerBtn.addEventListener("click", function () {
  listenerDemoBtn.removeEventListener("click", showListenerMessage);

  eventHandlingOutput.textContent = "Event listener has been removed!";
});

// programmatically trigger click()
const cartEventBtn = document.getElementById("cartEventBtn");
const autoAddBtn = document.getElementById("autoAddBtn");

cartEventBtn.addEventListener("click", function () {
  eventHandlingOutput.textContent = "Food item added to cart!";
});

autoAddBtn.addEventListener("click", function () {
  cartEventBtn.click();
});

// dispatch event
const triggerEventBtn = document.getElementById("triggerEventBtn");

// Listen for the itemAdded event
cartEventBtn.addEventListener("itemAdded", function () {
  eventHandlingOutput.textContent = "Cart updated using dispatchEvent()!";
});

// Trigger the event
triggerEventBtn.addEventListener("click", function () {
  const itemEvent = new Event("itemAdded");

  cartEventBtn.dispatchEvent(itemEvent);
});

// custom Event
const customEventBtn = document.getElementById("customEventBtn");

// Listen for the custom event
document.addEventListener("orderPlaced", function (event) {
  eventHandlingOutput.textContent = `Order ID: ${event.detail.orderId} | Status: ${event.detail.status}`;
});

// Generate the custom event
customEventBtn.addEventListener("click", function () {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: {
      orderId: 101,
      status: "Success",
    },
  });

  document.dispatchEvent(orderEvent);
});

//* ----------popup boxes

const alertBtn = document.getElementById("alertBtn");
const confirmBtn = document.getElementById("confirmBtn");
const promptBtn = document.getElementById("promptBtn");
const popupOutput = document.getElementById("popupOutput");

// alert
alertBtn.addEventListener("click", function () {
  alert("Welcome to RGUKT Campus Canteen!");
  popupOutput.textContent = "Welcome message displayed.";
});

// confirm box
confirmBtn.addEventListener("click", function () {
  let result = confirm("Are you sure you want to place your order?");

  if (result) {
    popupOutput.textContent = "Your order has been confirmed!";
    alert("Order confirmed successfully!");
  } else {
    popupOutput.textContent = "You cancelled the order.";
  }
});

// prompt box
promptBtn.addEventListener("click", function () {
  let customerName = prompt("Please enter your name:");

  if (customerName === null) {
    popupOutput.textContent = "You cancelled the name entry.";
  } else if (customerName.trim() === "") {
    popupOutput.textContent = "Please enter a valid name.";
  } else {
    popupOutput.textContent = "Welcome, " + customerName + "!";
    alert("Welcome to RGUKT Canteen, " + customerName + "!");
  }
});

//* --- shopping cart

const addToCartButtons = document.querySelectorAll(".add-to-cart");

const cartItems = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");
const gstElement = document.getElementById("gst");
const discountElement = document.getElementById("discount");
const grandTotalElement = document.getElementById("grandTotal");

const placeOrderBtn = document.getElementById("placeOrderBtn");
const orderOutput = document.getElementById("orderOutput");

// empty cart
let cart = [];

// add to cart
addToCartButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const foodName = button.dataset.name;
    const foodPrice = Number(button.dataset.price);

    // whether already exist
    const existingItem = cart.find(function (item) {
      return item.name === foodName;
    });

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        name: foodName,
        price: foodPrice,
        quantity: 1,
      });
    }

    displayCart();
  });
});

// display cart
function displayCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<p> Your cart is empty.</p>";
  }

  cart.forEach(function (item, index) {
    const itemSubtotal = item.price * item.quantity;

    const cartItem = document.createElement("div");

    cartItem.className = "cart-item";

    cartItem.innerHTML = `
         <div>
                <strong>${item.name}</strong>
                <p>₹ ${item.price} × ${item.quantity}
                = ₹${itemSubtotal}</p>
            </div>

            <div class="cart-actions">

                <button class="decrease-btn"
                    data-index="${index}">−</button>

                <span>${item.quantity}</span>

                <button class="increase-btn"
                    data-index="${index}">+</button>

                <button class="remove-item"
                    data-index="${index}">Remove</button>

            </div>`;

    cartItems.appendChild(cartItem);
  });

  calculateBill();
}

// increase, decrese and remove quantity
cartItems.addEventListener("click", function (event) {
  const index = Number(event.target.dataset.index);

  if (event.target.classList.contains("increase-btn")) {
    cart[index].quantity++;
  } else if (event.target.classList.contains("decrease-btn")) {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  } else if (event.target.classList.contains("remove-item")) {
    cart.splice(index, 1);
  }

  displayCart();
});

// subtotal calculation
function calculateSubtotal() {
  let subtotal = 0;

  cart.forEach(function (item) {
    subtotal += item.price * item.quantity;
  });

  return subtotal;
}

// gst
function calculateCartGST(subtotal) {
  return subtotal * 0.05;
}

// discount
const calculateDiscountt = (subtotal) => {
  return subtotal >= 500 ? subtotal * 0.1 : 0;
};

function calculateBill() {
  const subtotal = calculateSubtotal();

  const gst = calculateCartGST(subtotal);

  const discount = calculateDiscountt(subtotal);

  const grandTotal = subtotal + gst - discount;

  subtotalElement.textContent = subtotal.toFixed(2);

  gstElement.textContent = gst.toFixed(2);

  discountElement.textContent = discount.toFixed(2);

  grandTotalElement.textContent = grandTotal.toFixed(2);
}

// place order
placeOrderBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add food items.");

    return;
  }

  const confirmOrder = confirm("Are you sure you want to place this order?");

  if (!confirmOrder) {
    orderOutput.textContent = "Order cancelled.";

    return;
  }

  const customerName = prompt("Enter your name:");

  if (customerName === null || customerName.trim() === "") {
    alert("Please enter a valid name. Order not placed.");

    return;
  }

  const finalAmount = grandTotalElement.textContent;

  alert(
    "Thank you, " +
      customerName.trim() +
      "! Your order has been placed successfully.",
  );

  orderOutput.textContent =
    "Thank you, " +
    customerName.trim() +
    "! Your final bill is ₹" +
    finalAmount;

  cart = [];

  displayCart();
});

//* typewriter.js
const typewriter = new Typewriter("#typewriter", {
  loop: true,
  delay: 75,
  deleteSpeed: 45,
});

typewriter
  .typeString("Campus Canteen")
  .pauseFor(2000)
  .deleteAll()
  .typeString("Fresh Food")
  .pause(2000)
  .deleteAll()
  .typeString("Quick Orders")
  .pauseFor(2000)
  .deleteAll()
  .typeString("Happy Moments")
  .pauseFor(2000)
  .deleteAll()
  .start();

//* gsap

// Check reduced motion preference
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!reduceMotion) {
  // Header animation
  gsap.from("header", {
    y: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // Home heading animation
  gsap.from("#home h1", {
    y: 40,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: "power3.out",
  });

  // Home paragraph animation
  gsap.from("#home p", {
    y: 25,
    opacity: 0,
    duration: 0.8,
    delay: 0.7,
    // stagger: 0.2,
  });

  // Home button animation
  gsap.from("#home a", {
    y: 15,
    // opacity:0,
    duration: 0.8,
    delay: 1,
    // stagger: 0.2,
  });

  // Scroll reveal animation
  const animatedElements = document.querySelectorAll(
    ".concept-box, .event-card, .event-box, .popup-card, .food-item",
  );

  gsap.set(animatedElements, {
    opacity: 0,
    // scale:0.7,
    y: 40,
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gsap.to(entry.target, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          });

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  animatedElements.forEach((element) => {
    observer.observe(element);
  });

  // Button hover animation
  document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("mouseenter", () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.2,
        ease: "power1.out",
      });
    });

    button.addEventListener("mouseleave", () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.2,
        ease: "power1.out",
      });
    });
  });
}

//* vanilla tilt
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
  max: 12,
  speed: 400,
  glare: true,
  "max-glare": 0.2,
  scale: 1.03,
  perspective: 1000,
});
