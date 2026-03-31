// q1

function displayData() {
    var name = document.getElementById("userName").value;
    var email = document.getElementById("userEmail").value;
    var display = document.getElementById("displayArea");

    display.innerHTML = "<h3>Form Data:</h3><p>Name: " + name + "</p><p>Email: " + email + "</p>";
}

// q2
function toggleDetails() {
    var moreText = document.getElementById("moreText");
    var btn = document.getElementById("readMoreBtn");

    if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        btn.innerHTML = "Read less";
    } else {
        moreText.style.display = "none";
        btn.innerHTML = "Read more";
    }
}

// q3
function add() {
    var name = document.getElementById("sName").value;
    var cls = document.getElementById("sClass").value;
    var table = document.getElementById("myTable");

    var row = table.insertRow(); // Nayi row banayi

    // Row ke andar cells (columns) mein data daala
    row.innerHTML = "<td>" + name + "</td>" +
        "<td>" + cls + "</td>" +
        "<td><button onclick='del(this)'>Delete</button> " +
        "<button onclick='edit(this)'>Edit</button></td>";
}

function del(btn) {
    var r = btn.parentNode.parentNode; // Button se row tak pahuche
    r.parentNode.removeChild(r); // Row delete kar di
}

function edit(btn) {
    var r = btn.parentNode.parentNode;
    // Table se data utha kar wapas inputs mein daal diya
    document.getElementById("sName").value = r.cells[0].innerHTML;
    document.getElementById("sClass").value = r.cells[1].innerHTML;

    r.parentNode.removeChild(r); // Purani row delete kar di taake "Update" ho sake
}