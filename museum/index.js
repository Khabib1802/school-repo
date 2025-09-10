const menuBurger = document.querySelector(".menu-burger");
const navList = document.querySelector(".nav__list");
const welcomeBody = document.querySelector(".welcome__body");
const welcomeSlider = document.querySelector(".welcome__slider");
const navBottom = document.querySelector(".nav__bottom");
const navItemLink = document.querySelector(".nav__item-link");

if (menuBurger) {
  menuBurger.addEventListener("click", () => {
    menuBurger.classList.toggle("open");
    navList.classList.toggle("open");
    welcomeBody.classList.toggle("open");
    welcomeSlider.classList.toggle("open");
    navBottom.classList.toggle("open");
  });
}

document.addEventListener("click", () => {
  const isClickInsideNavList = navList.contains(event.target);
  const isClickInsideNavBottom = navBottom.contains(event.target);
  const isClickOnBurger = menuBurger.contains(event.target);

  if (
    !isClickInsideNavList &&
    !isClickInsideNavBottom &&
    !isClickOnBurger &&
    navList.classList.contains("open")
  ) {
    menuBurger.classList.remove("open");
    navList.classList.remove("open");
    welcomeBody.classList.remove("open");
    welcomeSlider.classList.remove("open");
    navBottom.classList.remove("open");
  }
});

const range = document.querySelector(".image-slider__range");
const imageSlider = document.querySelector(".image-slider");

range.addEventListener("input", (event) => {
  imageSlider.style.setProperty("--position", `${event.target.value}%`);
});
