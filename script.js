// Исходный массив чисел (демонстрация)
let numbers = [5, 10, 15, 20];
console.log("Исходный массив чисел:", numbers);
numbers.push(25);
console.log("Массив после добавления 25:", numbers);
console.log("Перебор элементов:");
numbers.forEach(num => console.log(num));

// Массив пользователей
let users = [
    { name: "Анна", age: 22, city: "Казань" },
    { name: "Иван", age: 20, city: "Москва" },
    { name: "Мария", age: 25, city: "Санкт-Петербург" }
];

// Элементы DOM
const userList = document.getElementById("userList");
const addBtn   = document.getElementById("addBtn");
const nameInput = document.getElementById("nameInput");
const ageInput  = document.getElementById("ageInput");
const cityInput = document.getElementById("cityInput");

// Функция отрисовки списка
function renderUsers() {
    userList.innerHTML = "";
    users.forEach(user => {
        const li = document.createElement("li");
        li.textContent = `${user.name}, ${user.age} года(лет), ${user.city}`;
        userList.appendChild(li);
    });
}

// Первичная отрисовка
renderUsers();

// Обработчик добавления
addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age  = parseInt(ageInput.value);
    const city = cityInput.value.trim();

    if (name && !isNaN(age) && age > 0 && city) {
        users.push({ name, age, city });
        renderUsers();
        
        // Очистка формы
        nameInput.value = "";
        ageInput.value  = "";
        cityInput.value = "";
    } else {
        alert("Пожалуйста, заполните все поля корректными данными");
    }
});