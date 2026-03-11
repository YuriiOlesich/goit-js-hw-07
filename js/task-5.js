// Функція для генерації випадкового кольору (надана у завданні)
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

// 1. Знаходимо необхідні елементи
const body = document.querySelector('body');
const colorSpan = document.querySelector('.color');
const changeColorBtn = document.querySelector('.change-color');

// 2. Додаємо слухача події 'click' на кнопку
changeColorBtn.addEventListener('click', () => {
  // Генеруємо новий колір
  const newColor = getRandomHexColor();

  // 3. Змінюємо фон body через інлайн-стиль
  body.style.backgroundColor = newColor;

  // 4. Виводимо значення кольору в текстовий контент span
  colorSpan.textContent = newColor;
});
