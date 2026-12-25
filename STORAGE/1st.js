localStorage.setItem("Username", "Deepak Chauhan")

let bodyElem = document.querySelector("body")

let Allbtn = document.querySelectorAll("button")

Allbtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    localStorage.setItem("Color_Theme", btn.innerHTML.toLowerCase())
    localStorage.setItem("Time", new Date().toLocaleTimeString())
    setBodyColor()
  })
})


let setBodyColor = () => {
  let color = localStorage.getItem("Color_Theme")
  bodyElem.style.background = color
}

// // for removing and clearing any key from local storage=---------------
// localStorage.removeItem("Time")
// localStorage.clear()

// Get key name=-------------------
// console.log(localStorage.key(1));


setBodyColor()