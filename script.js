
let burger=document.querySelector(".burger");
burger.addEventListener("click",start)
let menu = document.querySelector("nav ul")

function start() {
    burger.classList.toggle("active")
    menu.classList.toggle("show")
}