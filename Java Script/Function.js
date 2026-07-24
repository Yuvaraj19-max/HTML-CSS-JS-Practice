// !function declaration
// !1) normal function
// function greet() {
//     console.log("Hello, World!");
// }
// greet(); // calling the function

// example 2
// function hello(){
//     console.log("Hello, JavaScript!");
// }
// hello();


// !2) function with parameters
// function add(a, b) {
//     console.log("Sum:", a + b);
// }
// add(2,3)
// add(2,undefined)
// add(1)
// add("hello",4)


// !3)return function
// example 1
// function space(num){
//     return num+num
// }
// console.log(space(2));
// let i=space(3)
// console.log(i)

// !example 2
// function fun(name,subject){
//     return "my name is "+name+" i teach "+subject
// }
// console.log(fun("Yuvi","oops"))
// let r=fun("kittu","java")
// console.log(r)

// !anonymous function
// let anonymous1 = function(){
//     console.log("good morning")
// }
// anonymous1()
//! parameterized anonymous function

// let anonymous2 = function(name){
//     console.log("good morning "+name)
// }
// anonymous2("mastan vali")
// anonymous2("aditya")

//!return anonymous function
// let anonymous3 = function(num1,num2){
//     return num1**num2;
// }
// let result=anonymous3(2,3)
// console.log(result)
// console.log(anonymous3(5,5))

// @!Arrow Function
// @!Example1
// let arrow1 = ()=>{
//     console.log("Hello, Arrow Function!");
// }
// arrow1()
//@ !Example2
// let arrow2 = (name)=>{
//     console.log("Hello, "+name+"!");
// }
// arrow2("Alice");

//@ !Example3
// let arrow3 = (a,b)=>{
//     return a+b;
// }
// console.log(arrow3(5,10))

//@ !Example4
// let arrow4 = (x,y,z)=>{
//     return x*y*z;
// }       
// console.log(arrow4(2,3,4))

//?Explicit return
// let arrow5 = (num)=>{
//     return num**2;
// }
// console.log(arrow5(5));

// ?Implicit return
// let arrow6 = num => num**2;
// console.log(arrow6(6));

//@!Normal IIFE
// (function(){
//     console.log("i am IIFE")
// })();

//@ !Parameterized IIFE
// ((msg) => {
//     console.log(msg);
// })("good morning")

//@!Return IIFE
// let result = (function (a,b){
//     return a+b
// })(10,20);
// console.log(result) 

// @!Higher order function
// example 1
// function user(name,msg,fn){
//     return fn(name,msg)
// }
// function greet(name,msg){
//     console.log(msg+" "+name)
// }
// user("vali","mastan",greet)

// example 2
// let add= (a,b)=> a+b;
// let sub= (a,b)=> a-b;
// let mul= (a,b)=> a*b;
// let div= (a,b)=> a/b;
// let calculator = (a,b,fn) =>fn(a,b)
// sub(10,20)
// console.log(calculator(10,10,add))
// console.log(calculator(10,10,mul))

// @Function Returning another function
// @!example 1

// function outer(){
//     console.log("outer function executed")
//     return function inner(){
//         console.log("inner function executed")
//     }
// }

// 1st way
// let result=outer()
// result()

// 2nd way
// outer()()

//@ !example

// let anything=()=> {
//     const name="yuvi"
//     return ()=>{
//         const subject="sql"
//         return()=>{
//             const duration=30
//             return ()=>{
//                 console.log("my name is "+name+",i teach "+subject+" within "+duration+"days")
//             }
//         }
//     }
// }
// anything()()()()


// !@Function currying
// normal function
function add1(a,b,c){
    return a+b+c
}
console.log(add1(10,20,30))


// ?curried fucntion
function add2(a){
    return function(b){
        return function(c){
            return a+b+c
        }
    }
}
console.log(add2(10)(20)(30))

// *function currying using arrow function
let add3 = a => b => c => a+b+c
console.log(add3(10)(20)(30))