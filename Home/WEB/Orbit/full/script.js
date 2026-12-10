const themeButton = document.querySelector("#themeButton");


themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme");
    themeButton.classList.toggle("dark")


});