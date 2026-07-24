//!can Re Declare?
// var a= 10;
// var a = 10;
// console.log(a);// true(yes)

// let b = 20;
// let b = false;
// console.log(b);//Uncaught SyntaxError: Identifier 'b' has already been declared (at varLetConst.js:6:5)(No)

// const c =30;
// const c =true;
// console.log(c);//Uncaught SyntaxError: Identifier 'c' has already been declared (at varLetConst.js:10:7)(no)

//! can re_assign
// var food = "Biryani"
// food = "palav"
// console.log(food)//palav(Yes)

// let juice ="Mango"
// juice = "Orange"
// console.log(juice)//Orange (Yes)

// const crush = "anuska"
// crush = "kajol"
// console.log(crush)//varLetConst.js:24 Uncaught TypeError: Assignment to constant variable.(No)



//!must initialise while Declaration?

// var subject;
// console.log(subject)//undefined(No)

// let something;
// console.log(something)//undefined(No)

// const python;
// console.log(python)//Uncaught SyntaxError: Missing initializer in const declaration (at varLetConst.js:37:7)(yes)
