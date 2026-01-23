const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const openBtn = document.querySelector('.panel-all'); // Select the "All" button
const closeBtn = document.getElementById('close-sidebar');

function toggleSidebar() {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    // Prevent body scrolling when sidebar is open
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : 'auto';
}

openBtn.addEventListener('click', toggleSidebar);
closeBtn.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', toggleSidebar);

let count = 0;
const cartIcon = document.querySelector('.nav-cart');
cartIcon.addEventListener('click', () => {
    count++;
    document.querySelector('.cart-count').innerText = count;
});