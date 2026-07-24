// gobal scope
// var a = 10
// let b =20
// const c =30

// accessing the driectly
// console.log(a)
// console.log(b)
// console.log(c)
 
// accessing the function scope
// function scope(){
    // function scope
//     var a = 40
//     let b = 50
//     const c = 60
//     console.log(a)
//     console.log(b)
//     console.log(c)
// }   
// scope()

// accessing the gobal scope
// console.log(a)
// console.log(b)
// console.log(c)

//golbal scope vs  script scope
// console.log(window.a) // 10
// console.log(window.b) // undefined
// console.log(window.c) // undefined

// function scope
// function view(){
//     var a=10;
//     let b=20;
//     const c=30;
    // accessing inside the function scope
//     console.log(a)
//     console.log(b)
//     console.log(c)
// }
// view()

// accessing outside the function scope
// console.log(a) //Uncaught ReferenceError: a is not defined
// console.log(b) //Uncaught ReferenceError: a is not defined
// console.log(c) //Uncaught ReferenceError: a is not definede

// block scope
// {
    // var name1="mastan"
    // let name2 ="aditya"
    // const name3="bhanu"
     // accessing inside the block scope
//     console.log(name1)
//     console.log(name2)
//     console.log(name3)
// }
    // console.log(name1) //mastan
    // console.log(name2) //Uncaught ReferenceError: name2 is not defined
    // console.log(name3) //Uncaught ReferenceError: name2 is not defined

// lexical scope
// function outer(){
//     var username="pavan"
//     function inner(){
//         console.log(username)
//     }
//     inner()
// }
// outer()
