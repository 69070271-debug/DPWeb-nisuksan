const form = document.getElementById('calcForm');
const leftInput = document.getElementById('leftInput');
const rightInput = document.getElementById('rightInput');
const operatorSelect = document.getElementById('operator');

function isPositiveInteger(value) {
    return /^\d+$/.test(value.trim());
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const leftRaw = leftInput.value;
    const rightRaw = rightInput.value;
    const op = operatorSelect.value;

    if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
        alert('Error :(');
        console.log('Error :(');
        return;
    }

    const left = parseInt(leftRaw, 10);
    const right = parseInt(rightRaw, 10);

    if ((op === '/' || op === '%') && right === 0) {
        alert("It's over 9000!");
        console.log("It's over 9000!");
        return;
    }

    let result;
    switch (op) {
        case '+':
            result = left + right;
            break;
        case '-':
            result = left - right;
            break;
        case '*':
            result = left * right;
            break;
        case '/':
            result = left / right;
            break;
        case '%':
            result = left % right;
            break;
    }

    alert(result);
    console.log(result);
});

setInterval(() => {
    alert('Please, use me...');
}, 30000);
