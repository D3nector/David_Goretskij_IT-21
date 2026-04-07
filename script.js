document.addEventListener('DOMContentLoaded', () => {
    const totalDisplay = document.getElementById('total-count');
    const tableBody = document.querySelector('#history-table tbody');
    const resetBtn = document.getElementById('reset-btn');

    //Отримуємо дані з localStorage (якщо порожньо - створюємо пустий масив)///
    let visitHistory = JSON.parse(localStorage.getItem('visitHistory')) || [];

    ///Фіксуємо новий візит при завантаженні сторінки//
    const now = new Date();
    const currentVisit = {
        timestamp: now.toLocaleString('uk-UA')
    };

    visitHistory.push(currentVisit);
    
    //Зберігаємо оновлений масив назад у localStorage//
    localStorage.setItem('visitHistory', JSON.stringify(visitHistory));

    //Функція для оновлення інтерфейсу/
    function updateUI() {
        totalDisplay.textContent = visitHistory.length;

        tableBody.innerHTML = '';

        visitHistory.slice().reverse().forEach((visit, index) => {
            const row = `<tr>
                <td>${visitHistory.length - index}</td>
                <td>${visit.timestamp}</td>
            </tr>`;
            tableBody.insertAdjacentHTML('beforeend', row);
        });
    }

    //Логіка кнопки скидання//
    resetBtn.addEventListener('click', () => {
        if (confirm('Ви впевнені, що хочете видалити всю історію?')) {
            localStorage.removeItem('visitHistory');
            visitHistory = [];
            updateUI();
        }
    });

    ///Початковий виклик для відображення даних//
    updateUI();
});