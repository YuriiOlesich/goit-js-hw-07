// 1. Пошук елементів за id та класом
const nameInput = document.querySelector('#name-input');
const nameOutput = document.querySelector('#name-output');

// 2. Додаю слухача події .addEventListene на 'input'
nameInput.addEventListener('input', (event) => {
  // Отримуємо значення, очищене від пробілів по краях
  const trimmedValue = event.currentTarget.value.trim();

nameOutput.textContent = trimmedValue || "Anonymous";
});