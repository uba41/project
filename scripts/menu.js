// menu.js

// Select category buttons and menu items container
const categoryButtons = document.querySelectorAll('.menu-categories button');
const menuItems = document.querySelectorAll('.menu-item');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons, add to clicked
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const category = button.dataset.category;
        
        menuItems.forEach(item => {
            // Show all if 'all' selected
            if (category === 'all') {
                item.style.display = 'block';
                return;
            }
            
            // Show/hide based on data-category match
            if (item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});