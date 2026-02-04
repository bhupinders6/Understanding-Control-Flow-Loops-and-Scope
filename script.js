document.addEventListener("DOMContentLoaded", function () {

function showMessage(text) {
    const container = document.getElementById("output");
    const message = document.createElement("p");
    message.textContent=text;
    container.appendChild(message);
}

let number = 5;
    
if (number > 0) {
    showMessage("The number is positive");
}else if (number < 0){
    showMessage("The number is negative");
}else {
    showMessage("The number is zero");
}

let dayCode= 4;

switch (dayCode) {
    case 1:
        showMessage("Sunday");
        break;
    case 2:
        showMessage("Monday");
        break;
    case 3:
        showMessage("Tuesday");
        break;
    case 4:
        showMessage("Wednesday");
        break;
    case 5:
        showMessage("Thursday");
        break;
    case 6:
        showMessage("Friday");
        break;
    case 7:
        showMessage("Saturday");
        break;
    default:
        showMessage("Invalid day number.")
}

for (let i =1; i <= 5; i++){
    showMessage("For loop number: " + i)
}

let counter=1;
while (counter <=5){
    showMessage("While loop number: " + counter);
    counter++;
}

let repeat =1;
do{
    showMessage("Do...while loop number: " + repeat);
    repeat ++;
} while (repeat <=5);

for(let num= 1; num<=5; num++){
    if (num === 3) {
        break;
    }
    showMessage("Break loop value:" +num);
}

for (let num = 1; num <= 5; num++) {
    if (num === 3) {
        continue;
    }
    showMessage("Continue loop value: "+num);
}

let globalText= "This is a global variable.";

function scopeTest() {
    let localText = "This is a local variable";
    showMessage(globalText);
    showMessage(localText);
}

scopeTest();
showMessage(globalText);

try {
    showMessage(localText);
} catch(error) {
    showMessage("Error: Cannot access localText outside the function!");
}

});
