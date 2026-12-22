const nameElement = document.querySelector('#name');
const priceElement = document.querySelector('#price');

function validateName(e) {
    const input = e.target.value;

    if (input === "") {
        nameElement.classList.add('invalid');
    } else {
        nameElement.classList.remove('invalid');
    }
}

function validatePrice(e) {
    let input = e.target.value;

    // Allow numbers and decimal points only
    input = input.replace(/[^\d.]/g, '');

    // Allow only one decimal point
    const parts = input.split('.');
    input = parts[0];

    if (parts.length > 1) {
        input += '.' + parts.slice(1).join('').substring(0, 2);
    }

    e.target.value = input;
}

nameElement.addEventListener('input', validateName)
priceElement.addEventListener('input', validatePrice);
