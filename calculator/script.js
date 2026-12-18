let buttons = document.querySelectorAll('.buttons button');
let display = document.getElementById('display');
let firstnumber = "";
let secondnumber = "";
let operator = "";

buttons.forEach(button => {
    button.addEventListener('click', () => {
        let value = button.innerText;
        if(value === 'C') {
            firstnumber = "";
            secondnumber = "";
            display.value = "";
        } else if (value === 'DEL') {
            display.value = display.value.slice(0, -1);
        } else if (['+', '-', '*', '/'].includes(value)) {
            if (firstnumber === "") return;
            operator = value;
            secondnumber = '';
        } else if (value === '=') {

            if (firstnumber === '' || secondnumber === '' || operator === '') return;

            let a = Number(firstnumber);
            let b = Number(secondnumber);
            let result;
            if (operator === '+') {
                result = a + b;
            }
            else if (operator === '-') {
                result = a - b;
            }
            else if (operator === '*') {
                result = a * b;
            }
            else if (operator === '/') {
                result = b === 0 ? 'Error' : a / b;
            }
            else if (operator === '%') {
                result = a % b;
            }
            else if (operator === '') {
                firstnumber += value;
                display.value = firstnumber;
            }
            else {
                secondnumber += value;
                display.value = secondnumber;
            }
        }
        display.value = result;
        firstnumber = String(result);
        secondnumber = '';
        operator = '';
    });
});
