"use strict";
document.documentElement.classList.add("js");
const menuButton = document.querySelector(".menu-button");
const menu = document.getElementById("navigation");
if (menuButton && menu) {
  function closeMenu(){menu.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}
  menuButton.addEventListener("click",()=>{const open=menu.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&menu.classList.contains("open")){closeMenu();menuButton.focus();}});
}
