const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', (event) => {
  // 1. Для оптимізації коду та уникнення перезавантаження сторінки при сабміті форми.
  event.preventDefault();

  // 2.  Отримання доступу до елементів форми через властивість elements
  const { email, password } = event.currentTarget.elements;

  // 3. Значення полів форми, очищене від пробілів по краях
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  // 4. Перевірити, що всі поля форми заповнені. Якщо ні, вивести alert з попередженням і не виконувати подальші дії
  if (emailValue === "" || passwordValue === "") {
    return alert('All form fields must be filled in');
  }

  // 5. Створення об'єкта з даними 
  const formData = {
    email: emailValue,
    password: passwordValue,
  };

  // 6. Вивід у консоль та очищення форми
  console.log(formData);
  event.currentTarget.reset();
});