// Мобильное меню
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    // Функция для открытия/закрытия меню
    function toggleMenu() {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        menuToggle.classList.toggle('active');

        // Блокируем прокрутку body когда меню открыто
        if (sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    // Клик по кнопке меню
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    // Клик по overlay закрывает меню
    if (overlay) {
        overlay.addEventListener('click', toggleMenu);
    }

    // Закрытие меню по ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            toggleMenu();
        }
    });
});
