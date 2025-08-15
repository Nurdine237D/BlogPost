document.addEventListener('DOMContentLoaded', () => {

    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav');

    // Hamburger menu toggle for mobile navigation
    hamburgerMenu.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

});