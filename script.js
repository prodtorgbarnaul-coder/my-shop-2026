// Main functionality script
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM fully loaded and parsed');
    
    // Example logic: Toggle menu or other interactive elements
});

// Handle navigation
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => link.addEventListener('click', event => {
    event.preventDefault();
    const targetSection = document.querySelector(event.target.hash);
    targetSection.scrollIntoView({behavior: 'smooth'});
}));

// Cart handling
const cartButton = document.querySelector('#cart-button');
if (cartButton) {
    cartButton.addEventListener('click', () => alert('This is where you would implement shopping cart functionality.'));
}
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form');
    const clientsData = JSON.parse(localStorage.getItem('clients') || '[]');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const clientName = document.getElementById('client-name').value;
        const clientPhone = document.getElementById('client-phone').value;

        // Проверка существования клиента
        const existingClient = clientsData.find(client => client.phone === clientPhone);

        if (existingClient) {
            alert('Клиент уже зарегистрирован.');
        } else {
            // Добавляем нового клиента
            clientsData.push({
                name: clientName,
                phone: clientPhone
            });

            localStorage.setItem('clients', JSON.stringify(clientsData));
            alert('Регистрация успешна!');
        }

        // Перенаправляем обратно на главную страницу
        location.href = '/';
    });
});
// scripts.js
function logoutAdmin() {
    localStorage.clear();
    alert('Вы вышли из системы.');
    location.reload();
}
// More functionalities can be added here...

