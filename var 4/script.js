document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('user-form');
    const authSection = document.getElementById('auth-section');
    const profileSection = document.getElementById('profile-section');
    
    const fields = ['name', 'email', 'phone', 'password'];

    //АВТОМАТИЧНЕ ЗАВАНТАЖЕННЯ даних при старті//
    fields.forEach(field => {
        const savedValue = localStorage.getItem(field);
        if (savedValue) {
            document.getElementById(field).value = savedValue;
        }
    });

    //АВТОМАТИЧНЕ ЗБЕРЕЖЕННЯ при введенні (собитіє 'input')/
    form.addEventListener('input', (e) => {
        localStorage.setItem(e.target.id, e.target.value);
    });

    ///ПРОСТА АВТОРИЗАЦІЯ/
    document.getElementById('login-btn').addEventListener('click', () => {
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;

        if (email === localStorage.getItem('email') && pass === localStorage.getItem('password') && pass !== "") {
            showProfile();
        } else {
            alert('Невірний email або пароль!');
        }
    });

    function showProfile() {
        authSection.style.display = 'none';
        profileSection.style.display = 'block';
        
        document.getElementById('display-email').textContent = localStorage.getItem('email');
        document.getElementById('edit-name').value = localStorage.getItem('name');
        document.getElementById('edit-phone').value = localStorage.getItem('phone');
    }

    //РЕДАГУВАННЯ (Збереження нових імені та телефону)///
    document.getElementById('save-edit-btn').addEventListener('click', () => {
        const newName = document.getElementById('edit-name').value;
        const newPhone = document.getElementById('edit-phone').value;

        localStorage.setItem('name', newName);
        localStorage.setItem('phone', newPhone);
        
        //Оновлюємо і в основній формі теж//
        document.getElementById('name').value = newName;
        document.getElementById('phone').value = newPhone;
        
        alert('Дані оновлено!');
    });

    //ОЧИЩЕННЯ ДАНИХ
    document.getElementById('clear-btn').addEventListener('click', () => {
        if (confirm('Видалити всі збережені дані?')) {
            localStorage.clear();
            form.reset();
        }
    });

    //Вихід/
    document.getElementById('logout-btn').addEventListener('click', () => {
        profileSection.style.display = 'none';
        authSection.style.display = 'block';
    });
});