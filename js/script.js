/* ===================== TOGGLE MENU ===================== */
let toggleBtn = document.querySelector("header .menu-toggle");
let menu = document.querySelector("header .menu-list");

toggleBtn.onclick = () => {
  menu.classList.toggle("menu-show");
};

/* ===================== TOGGLE ARROW TOP ===================== */
let btnUp = document.querySelector("#btn-up");

window.onscroll = () => {
  if (window.scrollY >= 600) {
    btnUp.style.display = "flex";
  } else {
    btnUp.style.display = "none";
  }
};

btnUp.onclick = () => {
  window.scrollTo ({
    left:0,
    top:0,
    behavior:"smooth",
  });
};






