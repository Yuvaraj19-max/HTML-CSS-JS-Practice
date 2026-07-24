console.log(window)

// @1)alert()
let bom1 = () => {
    alert("dont get sleep")
}

// @2)confirm()
let bom2 = () => {
   let res= confirm("do you sleep?")
   console.log(res)
}

// @3)prompt()
let bom3 = () => {
    let num1 = Number(prompt("Enter first number"))
    let num2 = Number(prompt("Enter Second number"))
    console.log(num1 + num2)
}

// @4)open()
let a;
let bom4 = () => {
    a=open("https://www.amazon.com/","_blank","height:200px,width:200px")
}

// @5)close()
let bom5 =() => {
   a.close()
}

// @6)print()
let bom6 = () => {
    print()
}

// $Window Object properties

// @ 1)protocol()
console.log(location.protocol)

// @2)hostname()
console.log(location.hostname)

// @ 3)pathname()
console.log(location.pathname)

// $Location Object Methods
//  @1)reload()
let bom7 =()=>{
    location.reload()
}

// @2)assign()
let bom8 = () =>{
    location.assign("https://www.flipkart.com/")
}

// @3)replace()
let bom9 = () =>{
    location.replace("https://www.amazon.com/")
}

// $History Object

// $method 

// @forward()
// let bom10 =()=>{
//     history.forward()
// }

// @back()
// let bom11 =()=>{
//     history.back()
// }

// @go()
// let bom12 = ()=>{
//     history.go(2)
// }

// let bom13 =() =>{
//     history.go(-2)
// }

// $Navigator Object
// $properties

// @languages
//  console.log(navigator.language)

//  @online
// console.log(navigator.onLine)

// $Methods
// navigator.geolocation.getCurrentPosition((position)=>{
//     console.log(position.coords.latitude)
//     console.log(position.coords.longitude)
// })

// $local storage

// @setitem()
// localStorage.setItem("username","Yuvi")
// localStorage.setItem("email","yuvarajalodagala19@gamil.com")
// localStorage.setItem("password","yuvi@123")

// @getitem()
// console.log(localStorage.getItem("username"))   
// console.log(localStorage.getItem("email"))
// console.log(localStorage.getItem("password"))

// @removeitem()
// localStorage.removeItem("password")

// @clear()
// localStorage.clear()


// $session storage()
// %setitem
// sessionStorage.setItem("username","Yuvi")
// sessionStorage.setItem("email","yuvarajalodagala19@gamil.com")
// sessionStorage.setItem("password","yuvi@123")

// %getitem
// console.log(sessionStorage.getItem("username"))   
// console.log(sessionStorage.getItem("email"))
// console.log(sessionStorage.getItem("password"))

// %removeItem
// sessionStorage.removeItem("password")

// %clear
// sessionStorage.clear()