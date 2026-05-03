
let password1El = document.getElementById("password1-el")
let password2El = document.getElementById("password2-el")



function getRandomChar() {
  const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"]

    let randomchar = Math.floor(Math.random() * characters.length)
    return characters[randomchar]
}

function generatePassword() {
    let randomPassword1 = ""
    let randomPassword2 = ""
    let userinputEl = 0
      userinputEl = document.getElementById("userinput-el")?.value
    if(userinputEl >=6 && userinputEl <= 15){
    for (let i = 0; i < userinputEl; i++) {
       randomPassword1 += getRandomChar()
       randomPassword2 += getRandomChar()
        }
      password1El.textContent = randomPassword1
      password2El.textContent = randomPassword2 
    } else if (userinputEl === "") {
        alert("No input")
    } else {
        alert("Type the password length between 6 to 15")
    }
}