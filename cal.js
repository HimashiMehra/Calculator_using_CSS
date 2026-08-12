let display = document.querySelector('.blue');
let buttons = document.querySelectorAll('.orange div');

let string = "";

for (let button of buttons) {
    button.addEventListener('click', function() {
        let buttonText = this.innerText;
        
        if (buttonText == 'AC') {
            string = "";
            display.innerText = "0";
        } 
        else if (buttonText == 'DEL') {
            string = string.substring(0, string.length - 1);
            
            if (string == "") {
                display.innerText = "0";
            } else {
                display.innerText = string;
            }
        } 
        else if (buttonText == '=') {
            string = String(eval(string));
            display.innerText = string;
        } 
        else {
            string = string + buttonText;
            display.innerText = string;
        }
    });
}
