let name = document.getElementById("name");
let age = document.getElementById("age");
let email = document.getElementById("email");
let message = document.getElementById("message");
let inputs = document.querySelectorAll("input, textarea");

let form = document.getElementById("contact-form");
let button = document.getElementById("button");

let sideBar = document.getElementById("side-bar");

function sendForm() {
    let allowForm = true;

    // Проверяем, все ли поля заполнены
    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].value.trim() === "") {
            allowForm = false;
            break;
        }
    }

    if (!allowForm) {
        // Если какое-то поле не заполнено, выводим alert
        alert("Пожалуйста, заполните все поля формы");
        return;
    }

    // Проверяем email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        alert("Пожалуйста, введите корректный email адрес");
        return;
    }

    // Проверяем возраст
    if (age.value < 1 || age.value > 99 || isNaN(age.value)) {
        alert("Пожалуйста, введите корректный возраст (от 1 до 99)");
        return;
    }

    // Создаем сообщение об успешной отправке
    const successMessage = document.createElement("div");
    successMessage.innerHTML = `
        <div style="text-align: center; padding: 40px; background: #f8f9fa; border-radius: 15px; border: 2px solid #ff7b00;">
            <h2 style="color: #ff7b00; margin-bottom: 20px;">✅ Сообщение отправлено!</h2>
            <p style="color: #666; margin-bottom: 20px;">Спасибо за ваше сообщение, ${name.value}! Я свяжусь с вами в ближайшее время.</p>
            <p style="color: #888; font-size: 14px;">Проверьте ваш email: ${email.value}</p>
        </div>
    `;

    // Заменяем форму на сообщение об успехе
    form.innerHTML = "";
    form.appendChild(successMessage);

    // Скрываем кнопку отправки формы
    button.style.display = "none";

    // Создаем данные формы для отправки (если в будущем добавите бэкенд)
    const formData = {
        name: name.value,
        age: age.value,
        email: email.value,
        message: message.value,
        timestamp: new Date().toISOString()
    };

    // Здесь можно добавить отправку данных на сервер
    console.log("Форма отправлена:", formData);

    // Очищаем все поля формы (на случай если пользователь захочет отправить еще раз)
    setTimeout(() => {
        successMessage.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <button onclick="resetForm()" style="
                    background: #ff7b00;
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    font-size: 16px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: 0.3s;
                ">Отправить еще одно сообщение</button>
            </div>
        `;
    }, 5000);
}

function resetForm() {
    // Восстанавливаем форму
    form.innerHTML = `
        <label for="name">Ваше имя</label>
        <input
            id="name"
            class="input"
            name="name"
            type="text"
            placeholder="Введите ваше имя"
            required
        />

        <label for="age">Ваш возраст</label>
        <input
            id="age"
            name="age"
            type="number"
            placeholder="Введите ваш возраст"
            min="1"
            max="99"
            required
        />

        <label for="email">Ваш e-mail</label>
        <input
            id="email"
            name="email"
            type="email"
            placeholder="example@mail.ru"
            required
        />

        <label for="message">Ваше сообщение</label>
        <textarea
            id="message"
            name="message"
            placeholder="Напишите ваше сообщение..."
            rows="5"
            required
        ></textarea>
    `;

    // Показываем кнопку
    button.style.display = "block";

    // Перепривязываем переменные к новым элементам
    name = document.getElementById("name");
    age = document.getElementById("age");
    email = document.getElementById("email");
    message = document.getElementById("message");
    inputs = document.querySelectorAll("input, textarea");
}

function openSideBar() {
    sideBar.style.right = "0";
}

function closeSideBar() {
    sideBar.style.right = "-200px";
}

// Закрываем sidebar при клике вне его
document.addEventListener('click', (event) => {
    if (!sideBar.contains(event.target) &&
        !document.querySelector('.menu-icon').contains(event.target) &&
        sideBar.style.right === "0px") {
        closeSideBar();
    }
});

// Закрываем sidebar при нажатии Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sideBar.style.right === "0px") {
        closeSideBar();
    }
});