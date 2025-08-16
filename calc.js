let numb1;
let numb2;
let operator;
let result;
let waitingForSecondNumb = false;



function sum(numb1, numb2){
    return numb1 + numb2;
}

function substract(numb1, numb2){
    return numb1 - numb2;
}

function multiply(numb1, numb2){
    return numb1*numb2;
}
function divide(numb1, numb2){
    return numb1/numb2;
}

function operate(numb1, numb2, operator){
    switch (operator) {
        case "+":
            return sum(numb1, numb2);
        case "-":
            return substract(numb1, numb2);
        case "x":
            return multiply(numb1, numb2);
        case "/":
            return divide(numb1, numb2);
        default:
            break;
    }
}


const numbButtons = document.querySelectorAll(".numbButton");
const display = document.querySelector(".displaySection");
const ac = document.querySelector(".ac");
const operators = document.querySelectorAll(".operator");
const equal = document.querySelector(".equal");

for (let i = 0; i < numbButtons.length; i++) {
    numbButtons[i].addEventListener('click', (e) => {
        if (waitingForSecondNumb){
            display.textContent = "";
            waitingForSecondNumb = false;
        }
        display.textContent += e.target.textContent;
    })
}


for (let i = 0; i < operators.length; i++) {
    operators[i].addEventListener('click', (e) => {
        operator = e.target.textContent;
        getNumb1();
        waitingForSecondNumb = true;
    })
}

function getNumb1(){
        numb1 = parseFloat(display.textContent);
        console.log(numb1);
}

function getNumb2(){
        numb2 = parseFloat(display.textContent);
        console.log(numb2);
}


ac.addEventListener('click', () =>{
    display.textContent = "";
    
})

equal.addEventListener('click', () => {
    getNumb2();
    result = operate(numb1, numb2, operator);
    display.textContent = result;
})








