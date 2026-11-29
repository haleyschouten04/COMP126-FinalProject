const navbarBurger = document.querySelector('#burger');
const navbarMenu = document.querySelector('#nav-links');

navbarBurger.addEventListener('click', () => {
    const isActive = navbarMenu.classList.toggle('is-active');
    navbarBurger.classList.toggle('is-active', isActive);
    navbarBurger.setAttribute('aria-expanded', String(isActive));
});