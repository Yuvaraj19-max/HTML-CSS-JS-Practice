// $Dom Property
// let h1tag = document.getElementById("heading")
// console.log(h1tag)
// h1tag.onclick=()=>{
//     h1tag.style.color="white"
//     h1tag.style.backgroundColor="red"
// }
// h1tag.onclick=()=>{
//     h1tag.style.border ="10px solid green"
// }

// $Add Event listener
// let ptag = document.getElementById("para")
// console.log(ptag)
// ptag.onclick=()=>{
//     ptag.style.color="yellow"
//     ptag.style.backgroundColor="green"
// }
// ptag.addEventListener("click",()=>{
//     ptag.style.border = "6px solid black"
// })

// $Event object
// let h2tag = document.getElementById("info")
// console.log(h2tag)
// h2tag.addEventListener("dblclick",(e)=>{
//     console.log(e)
//     console.log(e.target)
//     h2tag.style.color = "white"
//     h2tag.style.backgroundColor= "purple"
// })
// let form = document.querySelector("form")
// form.addEventListener("submit",(e) =>{
    // %imp method
//     e.preventDefault()
//     console.log("form submitted")
// })

// $click
// let h1tag = document.querySelector("#sunday")
// console.log(h1tag)
// h1tag.addEventListener("click",(e)=>{
//     e.target.style.color = "White"
//     e.target.style.background = "seagreen"
// })

// $Input , change , focus , blur
// let inputag = document.getElementById("name")

// #input
// inputag.addEventListener("input",(e)=>{
//     console.log(e.target.value)
// })

// #Change
// inputag.addEventListener("change",(e)=>{
//     console.log(`${e.target.value}🙏`)
// })

// #Focus
// inputag.addEventListener("focus",(e)=>{
//     e.target.style.background = "red"
// })

// #Blur
// inputag.addEventListener("blur",(e)=>{
// e.target.style.background = "yellow "
// })

// $Submit
// let form = document.querySelector("form")
// form.addEventListener("submit",(e)=>{
//     e.preventDefault()
//     console.log("form submitted 🤞")
// })

// $KEYDOWN , KEYUP
// let textArea = document.querySelector("textarea")
// $KEYDOWN
// textArea.addEventListener("keydown",()=>{
//     console.log("key is pressed down")
// })
// $KEYUP
// textArea.addEventListener("keyup",()=>{
//     console.log("key is Resaled")
// })

// $Event propagation
let outerBox = document.getElementById("outer")
let innerBox = document.getElementById("inner")

// %Event Bubbling Phase
// outerBox.addEventListener("click",()=>{
//     alert("outer box is Clicked ")
// },false)
// innerBox.addEventListener("click",()=>{
//     alert("inner box is Clicked ")
// },false)

// %Event capturing phase
// outerBox.addEventListener("click",()=>{
//     alert("outer box is Clicked ")
// },true)
// innerBox.addEventListener("click",()=>{
//     alert("inner box is Clicked ")
// },true)

// %stop propagation
// outerBox.addEventListener("click",(e)=>{
//     alert("outer box is Clicked ")
// },false)
// innerBox.addEventListener("click",(e)=>{
//     e.stopPropagation()
//     alert("inner box is Clicked ")
// },false)

// $Event Delegation
let courses = document.getElementById("courses")
courses.addEventListener("click",(e)=>{
    console.log(e.target.innerText)
})