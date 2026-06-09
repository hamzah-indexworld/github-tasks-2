
document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        const tab = item.querySelector('.dropdown-tab');

        item.addEventListener('mouseenter', () => {
            tab.classList.remove('hide');
            tab.classList.add('show');
        });

        item.addEventListener('mouseleave', () => {
            tab.classList.remove('show');
            tab.classList.add('hide');
        });
    });
});



$(document).ready(function ($) {
    $(".owl-carousel").owlCarousel({
        items: 3,
        margin: 20,
        loop: true,
        nav: true,
        dots: false,
        slideBy: 3
    });
});