const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const firstName = document.getElementById("firstName").value.trim();
    // const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
        if(!firstName || !email || !password) {
        return showMessage ("Заполните все поля", "red");
    }
    if(password.length < 6){
        return showMessage("Пароль слишком маленький", "red");

    }
    if (!validateEmail(email)) {
    return showMessage("Введите корректный email", "red");
}

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some(users => users.email === email)) {
        return showMessage("Уже зарегистрирован")
    }
    const newUser = {
        id: Date.now(),
        firstName,
        email,
        password
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    form.reset();

    showMessage("Регистрация прошла успешно. Перенаправление...", "green");
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);

})

function showMessage(text, color){
    message.textContent = text;
    message.style.color = color;
}

function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}