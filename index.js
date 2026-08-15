let passwordOne = document.getElementById("password1")
let passwordTwo = document.getElementById("password2")
let passwordContainer = document.getElementsByClassName("password-container")
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generatePasswords() {
    password1.textContent = ""
    password2.textContent = ""
    for (let i = 0; i < 15; i++) {
        charactersIndex = Math.floor(Math.random()*characters.length)
        password1.textContent += characters[charactersIndex]
    }
    for (let i = 0; i < 15; i++) {
        charactersIndex = Math.floor(Math.random()*characters.length)
        password2.textContent += characters[charactersIndex]
    }
}

document.addEventListener("click", function copyItem(){
    if (event.target === password1 || event.target === password2) {
        clickedElement = event.target
        navigator.clipboard.writeText(clickedElement.textContent)
    }
})