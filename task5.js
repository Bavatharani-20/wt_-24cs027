// Task 5: JavaScript program to calculate supermarket bill with conditional discount
// Demonstrates: Variables & Data Types, Literals, Operators, Statements, Functions

const DISCOUNT_THRESHOLD = 2000; // Literal: numeric constant
const DISCOUNT_RATE = 0.10;      // Literal: 10% discount

function generateBill() {
  // --- Variables & Data Types: array of product objects ---
  const productIds = [1, 2, 3];
  let products = []; // Array to hold {qty, price, amount} objects

  // --- Iteration statement: for loop to read each product's data ---
  for (let i = 0; i < productIds.length; i++) {
    let qty = Number(document.getElementById("q" + productIds[i]).value);
    let price = Number(document.getElementById("p" + productIds[i]).value);

    // Selection statement: basic validation
    if (qty < 0 || price < 0 || isNaN(qty) || isNaN(price)) {
      alert("Please enter valid quantity and price for all products.");
      return;
    }

    let amount = calculateAmount(qty, price); // Function call
    products.push({ id: productIds[i], qty: qty, price: price, amount: amount });
  }

  const subTotal = getSubTotal(products);          // Function call
  const discount = getDiscount(subTotal);           // Function call (Selection inside)
  const finalAmount = subTotal - discount;           // Arithmetic operator

  displayBill(products, subTotal, discount, finalAmount);
}

// User-defined function: quantity * unit price
function calculateAmount(qty, price) {
  return qty * price; // Multiplication operator
}

// User-defined function: sums amounts using iteration (for-of loop)
function getSubTotal(products) {
  let total = 0;
  for (let p of products) {
    total += p.amount; // Compound assignment operator
  }
  return total;
}

// User-defined function: applies 10% discount if subtotal exceeds ₹2000
function getDiscount(subTotal) {
  if (subTotal > DISCOUNT_THRESHOLD) {   // Selection statement (if)
    return subTotal * DISCOUNT_RATE;
  } else {
    return 0;
  }
}

// User-defined function: renders the bill summary in the DOM
function displayBill(products, subTotal, discount, finalAmount) {
  const billDiv = document.getElementById("bill");
  billDiv.style.display = "block";

  let itemsHtml = "";
  // Iteration statement: for-of to build item rows
  for (let p of products) {
    itemsHtml += "<p>Product " + p.id + ": Qty " + p.qty +
                 " x ₹" + p.price + " = ₹" + p.amount + "</p>";
  }

  billDiv.innerHTML =
    itemsHtml +
    "<hr>" +
    "<p><strong>Sub Total:</strong> ₹" + subTotal + "</p>" +
    "<p><strong>Discount:</strong> ₹" + discount.toFixed(2) + "</p>" +
    "<p><strong>Final Payable Amount:</strong> ₹" + finalAmount.toFixed(2) + "</p>";
}
