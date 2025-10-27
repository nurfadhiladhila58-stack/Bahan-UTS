function validate() {
    var value = document.getElementById('input1').value;
    var modifier;

    if(isNaN(value)) {
        modifier = "not";
    } else {
        modifier = "";
    }

    var report = "You entered '" + value + "': this is" + modifier + "a valid number";

    alert(report);
}

function check_range()
{
    var value = document.getElementById('price').value;
    var paragraph_list = document.getElementsByTagName("p");
    var first_paragraph = paragraph_list[0];
    var display;

    if(value >= 80) {
        display = 'block';
    }
    else {
        display = 'none';
    }
    
    first_paragraph.style.display = display;
}