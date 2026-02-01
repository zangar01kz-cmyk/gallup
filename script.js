const menuBut = document.querySelector(".menu");
const nav = document.querySelector("nav");

menuBut.addEventListener("click", function () {
  nav.classList.toggle("burger-menu");
  if (menuBut.getAttribute("src") === "images/icon-menu.svg") {
    menuBut.setAttribute("src", "images/icon-menu-close-2.svg");
  } else {
    menuBut.setAttribute("src", "images/icon-menu.svg");
  }
});

const closeBut = document.querySelector(".close-search");
const overlay = document.querySelector(".overlay");
const search = document.querySelector(".search");
const searcBar = document.querySelector(".searching-appear");

search.addEventListener("click", function () {
  overlay.style.display = "block";
  searcBar.style.display = "block";
});
closeBut.addEventListener("click", function () {
  overlay.style.display = "none";
  searcBar.style.display = "none";
});