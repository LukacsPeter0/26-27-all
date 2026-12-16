const darkMode = document.getElementById("themeButton")

darkMode.addEventListener("click", function() {

    document.body.classList.toggle("dark-theme")

})


const hozzaad = document.getElementById("increaseButton")
const elvesz = document.getElementById("decreaseButton")
let content = document.getElementById("counterValue")

let count = Number(content.textContent)

function hatHet() {

    if (count == 67) {

        content.classList.add("hathet")

    } else {content.classList.remove("hathet")}

}

hozzaad.addEventListener("click", function() {

    count += 1
    content.textContent = count
    hatHet()

});

elvesz.addEventListener("click", function() {

    count -= 1
    content.textContent = count
    hatHet()

})



const taskInput = document.getElementById("taskInput")
const taskButton = document.getElementById("taskButton")
let taskList = document.getElementById("taskList")

taskButton.addEventListener("click", function() {

    const task = taskInput.value.trim()

    if (task != "") {

        const uj = document.createElement("li")
        uj.textContent = task
        taskList.appendChild(uj)

        uj.addEventListener("click", function() {

            uj.remove()

        })

    }

    taskInput.value = ""

})



const uzenetGomb = document.getElementById("messageButton")
const uzenetOutput = document.getElementById("messageOutput")
const uzenet = "RICOLA CUKORKA IS THE BEST"

uzenetGomb.addEventListener("click", function() {

    uzenetOutput.textContent = uzenet

})
