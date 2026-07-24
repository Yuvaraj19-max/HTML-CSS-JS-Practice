// !ways to creating object

// ?Object literal
// let biodata1 = {
// name: "mastan",
// age : 24,
// isEmploye:false,
// hasgf:undefined,
// haskids:null,
// skills:["dancing","Riding","playing"],
// fun:()=>{
//     console.log("learing core java")
// },
// address:{
//     place:"andhra",
//     state:"hyd"
// }
// }
// console.log(biodata1)
// console.log(typeof biodata1)


// ?object construtor
// let biodata2 = new Object()
// biodata2.name= "Yuvi"
// biodata2.age=21
// biodata2.isEmploye=false
// biodata2.hasgf=undefined
// biodata2.haskids=null
// biodata2.skills=["movition","singing","dancing"]
// biodata2.fun=()=>{
//     console.log("leaing java full stack")

// }
// biodata2.address={
// place:"viskhapatanam",
// state:"andhara"
// }
// console.log(biodata2)
// console.log(typeof biodata2)

// !Accessing the properties of an Object

// *dot Notation
// console.log(biodata1.name)
// console.log(biodata1.skills)
// biodata1.fun()
// console.log(biodata1.address.place)

// *Box/bracket notation
// console.log(biodata2["name"])
// console.log(biodata2["skills"])
// biodata2["fun"]()
// console.log(biodata2["address"]["place"])

// ?why box/bracket notation
// let simpleObj = {
//     name:"someone",
//     age:16
// }
// for(let keys in simpleObj){
//     console.log(keys)
//     console.log(typeof keys)
//     console.log(simpleObj[keys])
// }

// !smiple Task
// let snacks = {
//     name:"chips"
// }
// !Adding properties
// snacks.price=20
// console.log(snacks)
// !Updating properties(mutable)
// snacks.name = "bananachips"
// console.log(snacks)
// !Deleting Properties
// delete snacks.price
// console.log(snacks)

// !method
// ?Object.keys()
// let Movies={
//     title:'Salar',
//     hero:'prabhas',
//     ratings:10
// }
// !1)Object Keys(Obj)
// console.log(Object.keys(Movies)) // ['title', 'hero', 'ratings']

// !2)Object values(obj)
// console.log(Object.values(Movies)) //['Salar', 'prabhas', 10]

// !3)Object entries(Obj)
// console.log(Object.entries(Movies))



// !4)Object fromentries (nestedArray)
// let trainer = [
//     ['name','Yuvi'],
//     ['subject','java full stack']
// ]
// console.log(Object.fromEntries(trainer))


// !5)Object assign(target source)
// ?example 1
// let obj1={
//     name:"mehfile",
//     place:"dilsukhnagar"
// }
// let obj2={
//     famousfood:"biryani"
// }
// console.log(Object.assign({},obj1,obj2))

// ?example 2
// let str="hi"
// console.log(Object.assign({}),str)

// ?example 3
// let subject =["html","css","js"]
// console.log(Object.assign({}),subject)

// ?example 4
// console.log(Object.assign({}),obj1,obj2,str,subject) // {famousfood: 'biryani'} 'hi' (3) ['html', 'css', 'js']

//!6)Object freeze(obj)
let info={
    name:"someone",
    age:18
}
Object.freeze(info)
info.ismarried = false
info.name="pavan"
delete info.age
console.log(info)

// !7)Object seal(obj)
let weekend={
    plan:"sleep",
    hours:24
}
Object.seal(weekend)
weekend.day="sunday",
weekend.plan="eat and sleep",
delete weekend.hours
console.log(weekend)


// !checking properites existence
let juice ={
    fruit:"pine apple",
    price:30,
    sugar:"less",
    ice:3
}
console.log(juice)

// *in operator
console.log("fruits" in juice)
console.log("something" in juice)
console.log("toString" in juice)

// *has own property()
console.log(juice.hasOwnProperty("fruit"))
console.log(juice.hasOwnProperty("something"))
console.log(juice.hasOwnProperty('toString'))