// ================= MENU OBJECT =================
// key = item value (used internally)
// value = price
var menu = {
    slime: 70,
    pyro: 90,
    cryo: 60,
    electro: 80
};

// ================= ITEM NAME MAPPING =================
// used to display full names in the order list
var itemNames = {
    slime: "Slime Milk Tea",
    pyro: "Pyro Burger",
    cryo: "Cryo Fries",
    electro: "Electro Takoyaki"
};

// ================= TOTAL VARIABLE =================
// stores total amount of all orders
var total = 0;


// ================= ADD ORDER FUNCTION =================
// adds selected item to the order list
function addOrder() {

    // get selected item
    var item = document.getElementById("item").value;

    // get quantity input
    var qty = document.getElementById("qty").value;
    qty = parseInt(qty);

    // validate quantity
    if (isNaN(qty) || qty <= 0) {
        alert("Enter valid quantity");
        return;
    }

    // get price from menu object
    var price = menu[item];

    // compute subtotal
    var subtotal = price * qty;

    // add to total
    total = total + subtotal;

    // display order
    var list = document.getElementById("orderList");
    var li = document.createElement("li");

    // show full item name
    li.innerHTML = itemNames[item] + " x " + qty + " = ₱" + subtotal;

    list.appendChild(li);

    // update total display
    document.getElementById("total").innerHTML = total;
}


// ================= COMPUTE CHANGE FUNCTION =================
// calculates change after payment
function computeChange() {

    // get cash input
    var cash = document.getElementById("cash").value;
    cash = parseInt(cash);

    // validate cash
    if (isNaN(cash) || cash <= 0) {
        alert("Enter valid cash amount");
        return;
    }

    // check if cash is enough
    if (cash < total) {
        alert("Insufficient cash!");
        return;
    }

    // compute change
    var change = cash - total;

    // display change
    document.getElementById("change").innerHTML = change;

    alert("Order Paid! Change: ₱" + change);

    // reset system
    resetPOS();
}


// ================= RESET FUNCTION =================
// clears all data after transaction
function resetPOS() {

    total = 0;

    document.getElementById("total").innerHTML = 0;
    document.getElementById("change").innerHTML = 0;
    document.getElementById("cash").value = "";
    document.getElementById("qty").value = 1;

    var list = document.getElementById("orderList");
    list.innerHTML = "";
}