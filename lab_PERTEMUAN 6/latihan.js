function validate(){
    var value = document.getElementById("input1").value;
    var modifier;

    if(isNaN(value)){
        modifier = " not";
    }else {
        modifier = " ";
    }

    var report = "You Entered " + value + " this is"  + modifier + " a valid number.";
    alert(report);
}

// ...existing code...
function check_range(){
    var value = document.getElementById('pajak').value;
    var paragraph_list = document.getElementsByTagName("p");
    var first_paragraph = paragraph_list[0];
    var displayText = "";
    var displayStyle = "block";

    var num = parseFloat(value);
    if (isNaN(num)) {
        displayText = "Masukkan angka yang valid.";
    } else if (num > 80) {
        displayText = "Warning: nilai lebih dari 80.";
    } else { // num <= 80 -> hitung pajak 11%
        var tax = num * 0.11;
        displayText = "Pajak 11% dari " + num + " = " + tax.toFixed(2);
    }

    first_paragraph.style.display = displayStyle;
    first_paragraph.textContent = displayText;
}