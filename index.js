const checkboxToggle = document.getElementById('switch');
const mainContainer = document.getElementsByClassName('main')[0];

checkboxToggle.addEventListener('change', () => {
    if (checkboxToggle.checked) {
        mainContainer.classList.remove('black');
        mainContainer.classList.add('light');
    } else {
        mainContainer.classList.remove('light');
        mainContainer.classList.add('black');
    }
});







const screen = document.getElementById('input');

function appendValue(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = '';
}

function deleteLast() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        if (screen.value !== '') {
            const result = eval(screen.value);
            screen.value = Number.isFinite(result) ? result : 'Error';
        }
    } catch {
        screen.value = 'Error';
    }
}