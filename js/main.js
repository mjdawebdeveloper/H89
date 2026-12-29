// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {

    const isOpen = mainNavigation.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );

});

// Close mobile navigation after selecting a link

const navigationLinks = mainNavigation.querySelectorAll('a');

navigationLinks.forEach(link => {
    link.addEventListener('click', () => {

        mainNavigation.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');

    });
});

document.getElementById("year").innerHTML = new Date().getFullYear();