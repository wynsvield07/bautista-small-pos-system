// MENU (OBJECT)

var menu = {

    burger: 60,

    fries: 50,

    fishball: 20,

    kikiam: 25

};

var total = 0;

// ADD ORDER

function addOrder() {

    var item = document.getElementById("item").value;

    var qty = document.getElementById("qty").value;

    qty = parseInt(qty);

    if (isNaN(qty) || qty <= 0) {

        alert("Enter valid quantity");

        return;

    }

    var price = menu[item];

    var subtotal = price * qty;

    total += subtotal;

    // DISPLAY ORDER

    var list = document.getElementById("orderList");

    var li = document.createElement("li");

    li.innerHTML = item + " x " + qty + " = ₱" + subtotal;

    list.appendChild(li);

    // UPDATE TOTAL

    document.getElementById("total").innerHTML = total;

}

// COMPUTE CHANGE

function computeChange() {

    var cash = document.getElementById("cash").value;

    cash = parseInt(cash);

    if (isNaN(cash) || cash <= 0) {

        alert("Enter valid cash amount");

        return;

    }

    if (cash < total) {

        alert("Insufficient cash!");

        return;

    }

    var change = cash - total;

    document.getElementById("change").innerHTML = change;

    alert("Order Paid! Change: ₱" + change);

    resetPOS();

}

// RESET SYSTEM

function resetPOS() {

    total = 0;

    document.getElementById("total").innerHTML = 0;

    document.getElementById("change").innerHTML = 0;

    document.getElementById("cash").value = "";

    document.getElementById("qty").value = 1;

    var list = document.getElementById("orderList");

    list.innerHTML = "";

}