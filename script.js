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
console.log("price: ", price)

//---Scope

// 1. global scope
const globalCanteenName = " Rgukt"
function displayGlobalScope() {
    console.log("Global Scope: ", globalCanteenName)
}

displayGlobalScope();

// 2. function scope
function calculateBill() {
    let Amount = 120;
    console.log("Function Scope: ", Amount)
}
calculateBill();
// console.log(Amount) //!ReferenceError

// 3. Block Scope
if (true) {
    let discount = 10;
    const gst = 5
    console.log("Block Scope - discount:", discount)
    console.log("block scope - gst: ", gst)
}

// 4. lexical scope
function cart() {
    let cartTotal = 130;
    function displayTotal() {
        console.log("Lexical Scope: ",cartTotal)
    }
    displayTotal()
}
cart();

// Buttons 
const scopeBtn = document.getElementById("scopeBtn")
const scopeOutput = document.getElementById("scopeOutput")

scopeBtn.addEventListener("click", function () {
    // execute the scope demonstration
    displayGlobalScope()
    calculateBill()
    cart()

    // display result
    scopeOutput.innerHTML = `
    <h3>Variable Demostration</h3>
    <p>Canteen Name: ${canteenName}</p>
    <p>Quantity: ${quantity}</p>
    <p>Price: ${price}</p>

    <h3>Scope Demostration:</h3>
    <p>Global Scope: ${globalCanteenName}</p>
    <p>Function Scope: 120</p>
    <p>Block Scope: Discount 10, Gst 5</p>
    <p>Lexical Scope: Cart Total 130</p>
    `;
});
