//$Async
// function asyncFunction() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Async Function Resolved!");
//     }, 1000);
//   })
// }
//   console.log(asyncFunction());

//$Example without async and await
// function fetchData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Data fetched successfully!🤞");
//         }, 2000);
//     });
// }
// console.log(fetchData());
// fetchData().then((data) => {
//     console.log(data);
// });

//$Example with async and await
// function fetchDataAsync() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Data fetched successfully 😋");
//         }, 2000);
//     });
// }
// console.log(fetchDataAsync())

//  async function fetchDataWithAsyncAwait() {
//     const data = await fetchDataAsync();
//     console.log(data);
// }
// fetchDataWithAsyncAwait();

// $Try,catch,finally
let p = new Promise((resolve,reject)=>{
    let understandingJs = false;
    if(understandingJs){
        resolve("js is easy")
    }
    else{
        reject("js is difficult")
    }
})

let resolvingPromise = async () =>{
    try {
        let result = await p
        console.log(result)
    }
    catch(error){
        console.log(error)
    }
    finally{
        console.log("Done")
    }
}
resolvingPromise()