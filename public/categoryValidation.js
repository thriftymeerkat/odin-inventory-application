const nameElement = document.querySelector('#name');

function validateName(e) {
    const input = e.target.value;

    if (input === "") {
        nameElement.classList.add('invalid');
    } else {
        nameElement.classList.remove('invalid');
    }
}

nameElement.addEventListener('input', validateName)