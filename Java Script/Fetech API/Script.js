// $Expample 1:
// async function fetchdata1(){
// try{
// let response =await fetch("https://dummyjson.com/recipes")
// let {recipes} = await response.json()
// let table = document.getElementById("table1")
// recipes.forEach((item)=>{
// table.innerHTML += `
// <tr>
// <td>${item.id}</td>
// <td>${item.name}</td>
// <td>${item.cuisine}</td>
// <td>${item.ingerdeients}</td>
// <td>${item.instructions}</td>
// <td><img src = ${item.image} alt=${item.name} height =200 width =200</td>
// </tr>

// `
// })
// }
// catch(error){
// console.log(error)
// }
// finally{
//     console.log("done")
// }
// }fetchdata1()

// $Example 2:
// async function fetchdata2(){
// try{
// let response =await fetch("https://dummyjson.com/products")
// let {products} = await response.json()
// let table = document.getElementById("table2")
// products.forEach((item)=>{
//     table.innerHTML += `
//     <tr>
//         <td>${item.id}</td>
//         <td>${item.title}</td>
//         <td>${item.category}</td>
//         <td>${item.description}</td>
//         <td><img src="${item.images[0]}" alt="${item.title}" height= 200 width= 200 ></td>
//         <td>$${item.price.toFixed(2)}</td>
//     </tr>`
// })

// }
// catch(error){
// console.log(error)
// }
// finally{
//     console.log("done")
// }
// }fetchdata2()

// $Example 3:
async function fetchdata3(){
try{
let response =await fetch("https://fakestoreapi.com/products")
let data = await response.json()
let table = document.getElementById("table3")
data.forEach((item)=>{
    table.innerHTML += `
    <tr>
        <td>${item.id}</td>
        <td>${item.title}</td>
        <td>${item.category}</td>
        <td>${item.description}</td>
        <td><img src="${item.image}" alt="${item.title}" height= 200 width= 200 ></td>
        <td>$${item.price.toFixed(2)}</td>
    </tr>`
})
}
catch(error){
console.log(error)
}
finally{
    console.log("done")
}
}fetchdata3()

// $Example 4:
// async function fetchdata4(){
// try{
// let response =await fetch("https://dog.ceo/api/breeds/image/random")
// let {products} = await response.json()
// console.log(products)
// }   
// catch(error){
// console.log(error)
// }   
// finally{
//     console.log("done")
// }
// }
// fetchdata4()    