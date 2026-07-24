// console.dir(document)

// $Accessing the elements

// @1)getElementById()
// let htag = document.getElementById("heading")
// console.log(htag)

// let btag = document.getElementById("btn")
// console.log(btag)

// @2)getElementByClassName()
// let image = document.getElementsByClassName("img")
// console.log(image)

// @3)getElementByTagName()
// let ptag = document.getElementsByTagName("p")
// console.log(ptag)

// @4)querySelector()

// %ID
// let headingtag = document.querySelector("#heading")
// console.log(headingtag)
// %classname
// let imgtag = document.querySelector(".img")
// console.log(imgtag)
// %tag
// let tagname = document.querySelector("p")
// console.log(tagname)

// @5)querySelectorALL()
// %ID
// let headingtags = document.querySelectorAll("#heading")
// console.log(headingtags)
// %classname
// let imgtags = document.querySelectorAll(".img")
// console.log(imgtags)
// %tag
// let tagnames = document.querySelectorAll("p")
// console.log(tagnames)

// $ACCESSING TEXT CONTENT
// let divTag = document.getElementById("container")
// console.log(divTag)

// @1)innertext -- visible content on UI
// console.log(`innerText: ${divTag.innerText}`)

// @2)textContent -- displays hidden content
// console.log(`TextContent: ${divTag.textContent}`)

// @3)innerHtml -- HTML tags+Attributes
// console.log(`InnerHtml: ${divTag.innerHTML}`)

// $Setting Text content
// let box = document.getElementById("box")
// console.log(box)
// %InnerText
// box.innerText="i am inner text"
// box.textContent="i am text content";
// box.innerHTML="<h1>I am inner html</h1>"

// $Style

// @Single element
// let h1tag = document.getElementById("heading")
// console.log(h1tag)
// h1tag.style.color="white"
// h1tag.style.backgroundColor="black"

// @collection
// let title = document.getElementsByClassName("title")
// console.log(title)
// for(let i =0;i< title.length;i++){
//     title[i].style.border = "10px solid red";
// }

// $Wroking with attributes
// let anchortag = document.querySelector("a")
// console.log(anchortag)

// @1)get attribute()
// console.log(anchortag.getAttribute("href"))
// console.log(anchortag.getAttribute("target"))

// @2)setattribute()
// anchortag.setAttribute("href","https://www.flipkart.com/")

// @3)removeAttribute()
// anchortag.removeAttribute("target")

// $classList
// let dealwithclass = () => {
//     let paratag = document.querySelector("p")
    // ?Add()
    // paratag.classList.add("sleep","phone","talk")
    // ?remove()
    // paratag.classList.remove("phone")
    // ?toggle()
    // paratag.classList.toggle("active")
    // ?contains()
//     console.log(paratag.classList.contains("sleep"))
//     console.log(paratag.classList.contains("phone"))
//     console.log(paratag.classList.contains("active"))
//     console.log(paratag)
// }

// $creteElement
let h1tag = document.createElement("h1")
let ptag = document.createElement("p")
let btntag = document.createElement("button")

h1tag.innerText = "heading"
ptag.innerText = "this is a paragraph"
btntag.innerText = "click"

console.log(h1tag,ptag,btntag)

// @append()
document.body.append(h1tag,ptag,btntag)

// @prepend()
document.body.prepend(h1tag,ptag,btntag)

// @remove()
// ptag.remove()
// h1tag.remove()


// $DOM Travesring 

// $paraentElement
console.log(h1tag.parentElement)
console.log(document.body.parentElement)

// $childern
console.log(document.body.children)

// $firstElementchild
console.log(document.body.firstElementChild)

// $lastElementchild
console.log(document.body.lastElementChild)

// $perviousElementSiblings()
console.log(ptag.previousElementSibling)

// $nextElementsiblings()
console.log(ptag.nextElementSibling)
