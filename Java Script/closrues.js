// console.log("start")
// function outer(){
//     var a=10;
//     let b=20;
// function inner(){
//     const c=30;
//     console.log(a+c)
// }
// inner()
// }
// outer()
// console.log("end")

console.log("start")
function counter(){
    let count=0;
    return function(){
        count++;
        console.log(count);
    }
}
const increment = counter();
increment();
increment();
console.log("end")