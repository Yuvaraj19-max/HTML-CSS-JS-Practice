// $SArray Destructuring

// #Example 1 (Extracting all values)
// let temples =["birla","iskon","balaji","shiva","hanuman"]
// let [a,b,c,d,e]=temples
// console.log(a,b,c,d,e) //birla iskon balaji shiva hanuman

// #Example 2 (skipping the values)
// let colors = ["red","blue","yellow"]
// let [,c2,] = colors
// console.log(c2) //blue

// #Example 3 (Default values)
// let cars = ["nano","Bmw","MG","Benz"]
// let [car1,car2,car3,car4 = "audi"] = cars
// console.log(car1,car2,car3,car4); //nano Bmw MG Benz

// #Example 4 (Swapping the Varables)
// let Yuvi="coffee";
// let murthy="tea";
// [Yuvi,murthy] = [murthy,Yuvi];
// console.log(Yuvi) //tea
// console.log(murthy) //coffee

// @Object Destructuring 

// %Example 1: (Extracting properties)
let moblie = {
    brand : "redmi",
    model: "11 prime",
    cost: 15000,
    color:"white"
}
let {brand,model,color,cost} = moblie
console.log(brand,model,cost,color)

// %Example 2: (Renaming the properties)
let shoppingmalls ={
    name:"cmr",
    place:"gajuwaka",
    distanceinKm:4
}
let {name:peru,place:loc,distanceinKm:dooram}= shoppingmalls
console.log(peru,loc,dooram)

// %Example 3: (Default Values)
let restaurant ={
    name:"mehfil"
}
let {name,famousfood = "biryani"} = restaurant
console.log(name,famousfood)

// %Example 4: (Neated Object)
let simpleObj = {
    name: "abc",
    address:{
        place:"chaitanayapuri",
        pincode:500065
    }
}
let {address:{place}} = simpleObj
console.log(place)

// $function desturcturing 
function displauInfo({trainername,subject}){
    console.log(trainername);
    console.log(subject)
}
displauInfo({ trainername:"pavan",subject:"core java"})