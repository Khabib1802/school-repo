const menuBurger = document.querySelector('.menu-burger');
const navList = document.querySelector('.nav__list');
const welcomeBody = document.querySelector('.welcome__body');
const welcomeSlider = document.querySelector('.welcome__slider');
const navBottom = document.querySelector('.nav__bottom');
const navItemLink = document.querySelector('.nav__item-link');




if (menuBurger) {

  menuBurger.addEventListener('click', () => {
    menuBurger.classList.toggle('open');
    navList.classList.toggle('open');
    welcomeBody.classList.toggle('open');
    welcomeSlider.classList.toggle('open');
    navBottom.classList.toggle('open');
  });
}