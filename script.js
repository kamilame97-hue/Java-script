document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Анимация появления карточек при скролле
    const cards = document.querySelectorAll('.flower-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));

    // 2. Логика фильтрации
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Убираем активный класс у всех и даем нажатой
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            cards.forEach(card => {
                if (category === 'all' || card.classList.contains(category)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});
// --- POMODORO ТАЙМЕР ---
let timeLeft = 25 * 60;
let timerId = null;
const timerDisplay = document.getElementById('timer');
const advice = document.getElementById('timerAdvice');

function updateTimer() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerDisplay.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

document.getElementById('startBtn').addEventListener('click', () => {
    if (timerId) {
        clearInterval(timerId);
        timerId = null;
        document.getElementById('startBtn').textContent = 'Старт';
    } else {
        document.getElementById('startBtn').textContent = 'Пауза';
        advice.textContent = "Сконцентрируйтесь на цветах...";
        timerId = setInterval(() => {
            timeLeft--;
            updateTimer();
            if (timeLeft <= 0) {
                clearInterval(timerId);
                alert("Время отдыха! Полюбуйтесь пионами.");
            }
        }, 1000);
    }
});

document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 25 * 60;
    updateTimer();
    document.getElementById('startBtn').textContent = 'Старт';
    advice.textContent = "Готовы поработать?";
});

// --- КАЛЬКУЛЯТОР ПРОДУКТИВНОСТИ ---
document.getElementById('calcBtn').addEventListener('click', () => {
    const tasks = parseFloat(document.getElementById('tasksDone').value) || 0;
    const hours = parseFloat(document.getElementById('hoursSpent').value) || 1;
    
    // Формула: (задачи / часы) * коэффициент
    const score = Math.round((tasks / hours) * 10);
    const resultDisplay = document.getElementById('calcResult');
    
    resultDisplay.textContent = `Твой индекс: ${score}`;

    // Работа с категориями (2 категории)
    const lowBadge = document.getElementById('cat-low');
    const highBadge = document.getElementById('cat-high');

    lowBadge.classList.remove('active');
    highBadge.classList.remove('active');

    if (score < 5) {
        lowBadge.classList.add('active');
        resultDisplay.style.color = "#e63946";
    } else {
        highBadge.classList.add('active');
        resultDisplay.style.color = "#2a9d8f";
    }
});
// Добавь это внутрь document.addEventListener('DOMContentLoaded', () => { ... })

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы

    // Получаем данные (имитация отправки)
    const name = document.getElementById('userName').value;

    // Показываем сообщение об успехе
    formStatus.style.color = "#2a9d8f";
    formStatus.textContent = `Спасибо, ${name}! Ваше сообщение отправлено.`;

    // Очищаем форму через 2 секунды
    setTimeout(() => {
        contactForm.reset();
        formStatus.textContent = "";
    }, 3000);
});
// Добавь это в общий блок document.addEventListener('DOMContentLoaded', ...)

const coffeeSelect = document.getElementById('coffeeSelect');
const flowerSelect = document.getElementById('flowerSelect');
const totalSumDisplay = document.getElementById('totalSum');
const cardText = document.getElementById('cardText');
const charsDisplay = document.getElementById('chars');
const orderBtn = document.getElementById('orderBtn');

// Функция расчета суммы
function calculateTotal() {
    const coffeePrice = parseInt(coffeeSelect.value);
    const flowerPrice = parseInt(flowerSelect.value);
    const total = coffeePrice + flowerPrice;
    
    totalSumDisplay.textContent = total.toLocaleString('ru-RU');
}

// Слушатели изменений
coffeeSelect.addEventListener('change', calculateTotal);
flowerSelect.addEventListener('change', calculateTotal);

// Счетчик символов для открытки
cardText.addEventListener('input', () => {
    const remaining = 150 - cardText.value.length;
    charsDisplay.textContent = remaining;
    if (remaining < 20) {
        charsDisplay.style.color = "red";
    } else {
        charsDisplay.style.color = "#999";
    }
});

// Обработка заказа
orderBtn.addEventListener('click', () => {
    const total = totalSumDisplay.textContent;
    if (total === "0") {
        alert("Пожалуйста, выберите хотя бы один товар.");
    } else {
        alert(`Заказ принят! Сумма к оплате: ${total} ₸. Наш менеджер свяжется с вами.`);
        // Сброс полей
        cardText.value = "";
        coffeeSelect.value = "0";
        flowerSelect.value = "0";
        calculateTotal();
    }
});
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Анимация появления букв заголовка
    const title = document.querySelector('.main-title');
    const text = title.textContent;
    title.textContent = '';
    text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.opacity = '0';
        span.style.transition = 'opacity 0.3s';
        title.appendChild(span);
        setTimeout(() => span.style.opacity = '1', i * 100);
    });

    // 2. Pomodoro Таймер
    let timeLeft = 25 * 60;
    let timerId = null;
    const timerDisplay = document.getElementById('timer');
    
    document.getElementById('startBtn').onclick = () => {
        if (timerId) { clearInterval(timerId); timerId = null; }
        else {
            timerId = setInterval(() => {
                timeLeft--;
                const mins = Math.floor(timeLeft / 60);
                const secs = timeLeft % 60;
                timerDisplay.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
                if (timeLeft <= 0) clearInterval(timerId);
            }, 1000);
        }
    };
    document.getElementById('resetBtn').onclick = () => {
        clearInterval(timerId); timerId = null; timeLeft = 25 * 60; timerDisplay.textContent = "25:00";
    };

    // 3. Калькулятор продуктивности
    document.getElementById('calcBtn').onclick = () => {
        const tasks = +document.getElementById('tasksDone').value || 0;
        const hours = +document.getElementById('hoursSpent').value || 1;
        const score = Math.round((tasks / hours) * 10);
        document.getElementById('calcResult').textContent = `Индекс: ${score}`;
        document.getElementById('cat-low').classList.toggle('active', score < 5);
        document.getElementById('cat-high').classList.toggle('active', score >= 5);
    };

    // 4. Расчет заказа (Кофе + Цветы)
    const calcOrder = () => {
        const total = +document.getElementById('coffeeSelect').value + +document.getElementById('flowerSelect').value;
        document.getElementById('totalSum').textContent = total.toLocaleString();
    };
    document.getElementById('coffeeSelect').onchange = calcOrder;
    document.getElementById('flowerSelect').onchange = calcOrder;

    // 5. Счетчик символов и заказ
    document.getElementById('cardText').oninput = function() {
        document.getElementById('chars').textContent = 150 - this.value.length;
    };

    document.getElementById('orderBtn').onclick = () => {
        alert("Заказ оформлен! Мы скоро свяжемся с вами.");
    };

    // 6. Форма контактов
    document.getElementById('contactForm').onsubmit = (e) => {
        e.preventDefault();
        document.getElementById('formStatus').textContent = "Сообщение отправлено!";
    };
});