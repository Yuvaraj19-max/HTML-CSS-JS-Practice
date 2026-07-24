// #Promise
// let p=new Promise((resolve,reject)=>{
// let pistahouse = false;
// if(pistahouse){
//     resolve("Promise got fulfilled ")
// }
// else{
//     reject("Promise got reject ")
// }
// })
// console.log(p)
// console.log(typeof p)
// p.then((result)=>{
//     console.log(result+"let go and have something")
// })
// .catch((error)=>{
//     console.log(error+"sorry man hotel is closed")
// })
// .finally(()=>{
//     console.log("done")
// })
// #Promise Chaining
// Promise.resolve(10)
// .then((result)=>{
//     return result*10
// }).then((result)=>{
//     return result+50
// }).then((result)=>{
//     console.log(result-20)
// })

// #Promise resolve()
// Promise.resolve("success")
// .then((result)=>{
//     console.log(result)
// })
// #Promise.all()
// Promise.all([
//     Promise.resolve("hello"),
//     Promise.resolve("bye"),
//     Promise.resolve("hi")
// ])
// .then((result)=>{
//     console.log(result)
// })
// #promise.race()
// Promise.race([
//     new Promise((resolve,reject) =>{
//         setTimeout(()=>{
//             resolve("first")
//         },3000)
//     }),
//     new Promise((resolve,reject) =>{
//         setTimeout(()=>{
//             resolve("Second")
//         },1000)
//     }),
//     new Promise((resolve,reject) =>{
//         setTimeout(()=>{
//             resolve("third")
//         },2500)
//     })
// ])
// .then((result)=>{
//     console.log(result)
// })

// #Promise.allsettled()
// Promise.allSettled([
//     Promise.reject("Fail"),
//     Promise.resolve("pass"),
//     Promise.reject("failed again")
// ])
// .then((result)=>{
//     console.log(result)
// })

// #Promise.any()
Promise.any([
    new Promise((resolve,reject)=>{
       setTimeout(()=>{
         resolve("hello")
       })
    }),
    new Promise((resolve,reject)=>{
       setTimeout(()=>{
         reject("Bye")
       })
    }),
    new Promise((resolve,reject)=>{
       setTimeout(()=>{
         resolve("hi")
       })
    })
])
.then((result)=>{
    console.log(result)
})