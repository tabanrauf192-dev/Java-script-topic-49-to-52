
// q1
function showAlert() {
    alert("This is an alert message!");
}



// q2
function showMsg() {
    alert("Thanks for purchasing a phone from us");
}


// q3
function delRow(btn) {
    var row = btn.parentNode.parentNode; // Pehle cell phir row tak pahuche
    row.parentNode.removeChild(row);     // Row ko delete kar diya
}


// q4
function changeImg() {
    document.getElementById("myImg").src = "pic2.jpg";
}

function resetImg() {
    document.getElementById("myImg").src = "pic1.jpg";
}



// q5
var count = 0;
function update(val) {
    count = count + val;
    document.getElementById("countValue").innerHTML = count;
}