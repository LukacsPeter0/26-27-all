const themeButton = document.getElementById("themeChanger")

themeButton.addEventListener("click", ()=> {

    document.body.classList.toggle("dark")

})


const hamburgerActivator = document.getElementById("hamburger-activator")
const lista = document.querySelector("hamburger")

hamburgerActivator.addEventListener("mouseover", ()=> {

    lista.classList.toggle("hamburger-activated")

})