// 1. Находим элементы (в Python это было бы похоже на создание переменных-объектов)
const btn = document.querySelector('#action-btn');
const title = document.querySelector('#main-title');

// 2. Добавляем "слушатель событий"
btn.addEventListener('click', () => {
    // 3. Меняем текст
    title.textContent = "Прикинь! Тут тоже самое! 🎉";
    
    // 4. Меняем стиль прямо из JS
    title.style.color = "blue";
    
    // 5. Выводим сообщение в консоль браузера (F12)
    console.log("ну смог,наверное!");
});