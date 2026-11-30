// Handy-Menü öffnen und schliessen

// 1. Button und Menü aus dem HTML holen
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

// 2. Wenn man auf den Button klickt, wird das Menü gezeigt oder versteckt
menuButton.addEventListener("click", function () {
  menu.classList.toggle("offen");
});
