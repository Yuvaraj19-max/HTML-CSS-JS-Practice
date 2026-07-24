// $Spread Operator and Rest parameter

// @Array
// %copy
// let colors =["red","pink","yellow"]
// let coipedArray = {...colors}
// console.log(coipedArray) //{0: 'red', 1: 'pink', 2: 'yellow'}

// %merge
// let subject1 = ["html","css","js"]
// let subject2 = ["react.js"]
// let merge = [...subject1,...subject2]
// console.log(merge) // ['html', 'css', 'js', 'react.js']

// @Object
// %copy
// let info = {
// name :"mastan",
// subject :"manual testing"
// }
// let manualtestig = {...info}
// console.log(manualtestig) //{name: 'mastan', subject: 'manual testing'}

// %merge
// let cake ={
//     name:"chocolate cake",
//     cost:400
// }
// let place= {
//     city :"Hyderabad"
// }
// let mregaObj = {...cake,...place}
// console.log(mregaObj) //{name: 'chocolate cake', cost: 400, city: 'Hyderabad'}

// @function
// function add(a,b,c){
//     return a+b+c;
// }
// let num = [30,50,40]
// console.log(add(...num)) //120

// #Rest Parameter 
//  ? function
// function demo(...num){
// console.log(num)
// }
// demo(1,2,4,5,6)

// ?sum of the argunment 
// function sum(...values){
//     let total  = 0;
//     for( let num of arguments){
//         total+=num;
//     }
// return total;
// }
// console.log(sum(1,2,3,4,5,6,7)) //28
// console.log(sum(10,20,70)) //100

// ?mutliple paramters
// function displayinfo(name,age,...skills){
//     console.log(name); //Yuvi
//     console.log(age) //22
//     console.log(skills) //['Java', 'Sql', 'advjava']
// }
// displayinfo("yuvi",22,"Java","Sql","advjava")

// #desturcting 

// ?array
// let arr = ["html","css","js","java","python"]
// let [a,b,c,...rest] = arr
// console.log(a,b,c) //html css js
// console.log(rest) //["java","python"]

// ?Object
// let person = {
//     name : "abs",
//     age : 29,
//     place:"hyd",
//     area :"chaitanyapuri",
//     pincode:500040
// }
// let {name,age,...address} = person
// console.log(name) //abs
// console.log(age) //29
// console.log(address) //{place: 'hyd', area: 'chaitanyapuri', pincode: 500040}