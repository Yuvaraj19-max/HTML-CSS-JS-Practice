// !ways to create an array
// *Array literal
// let random=["yuvi",true,10]
// console.log(random)
// console.log(typeof random)

// *array constructor
// let vehicle = new Array("bike","auto","bus")
// console.log(vehicle)
// console.log(typeof vehicle)

// !Accessing the elements of an array
// let movies=["peddi","29","obsession"]
// console.log(movies[0])
// console.log(movies[2])
// console.log(movies[3])
// console.log(movies[-3])

// !lenght
// console.log(movies.length)
// console.log(movies[movies.length -1])
// console.log(movies[movies.length-2])

// !arrays are mutable
// let food=["biryani","dosa","idli","palav"]
// food[1]="upma"
// console.log(food)   

// !Methods for adding Elements
// let snacks =["Samosa","chips"]

//*push()---add the elements at the end of an array
// snacks.push("biscuits","punugulu")
// console.log(snacks)

// *unchift()---add the elements at the starting of an array
// snacks.unshift("bajji","Bonda")
// console.log(snacks)


// !Methods for Removing Elements

// *pop()---remove the last elements of an arrays
// snacks.pop()
// console.log(snacks)

// *shift()--remove the first elements of an arrays
// snacks.shift()
// console.log(snacks )

// !method 

// ?splice(StratIndex ,deleteCount,elementsToBeAdded)
// let arr9=["mansion House","Old monk","oc"]
// console.log(arr9)

// *add the elements
// arr9.splice(1,0,"100pipers","redlabel")
// console.log(arr9)

// *Remove the elements 
// arr9.splice(2,2)
// console.log(arr9)

// *replace the elements 
// arr9.splice(0,2,"blueLabel","teachers","blackdog")
// console.log(arr9)

// *Negative Indexing
// arr9.splice(-3,1,"chivas","Kingfisher")
// console.log(arr9)

// ?Higher order method
// *foreach(fn(elements,index,arrays))
// let trainers =["mastan","addi","mike"]
// trainers.forEach((element,index,array)=>{
//     console.log(element.toUpperCase())
//     console.log(element.at(0))
//     console.log(element.length)
//     console.log(`${element}👌`)
//     console.log(index)
//     console.log(array)
// })

// *map(fn(elemets,index,array))
// trainers.forEach((element,index,array)=>{
//     console.log(element.toUpperCase())
//     console.log(element.at(0))
//     console.log(element.length)
//     console.log(`${element}👌`)
//     console.log(index)
//     console.log(array)
// })

//   ?foreach() vs map()
// let num =[1,2,3,4,5]
// let foreachoutput=num.forEach(element => element*element);
// console.log(foreachoutput)

// let mapoutput=num.map(element => element*element)
// console.log(mapoutput)

// !filter(fn(element,index,arrays))
// let arr3=[5,3,2,4,1]
// let filterarray=arr3.filter(ele => ele>3)
// console.log(filterarray)

// !find(fn(element,index,array))
// let arr4=[50,40,30,20,10]
// let findoutput=arr4.find(ele =>ele>30)
// console.log(findoutput)

// !some(fn(element,index,array))
// let arr5=[50,40,30,20,10]
// let result=arr5.some(ele =>ele>30)
// console.log(result)

// !every(fn(element,index,array))
// let arr6=[50,40,30,20,10]
// let output=arr6.every(ele=>ele>30)
// console.log(output)

// !reduce(fn(accumulator,element index,array),inital value)
// let arr7=[1,2,3,4,5]
// *Example 1
// let sum=arr7.reduce((acc,ele)=>{
//     return acc+=ele
// })
// console.log(sum)

// *exmaple 2
// let avg=arr7.reduce((acc,ele) =>{
//     return acc+=ele
// })
// console.log(avg/arr7.length)


// !sort(compare fn)
// // *example 1
// let num=[5,4,6,3,2,1]
// console.log(num.sort())

// *example 2
let marks=[40,2,4,6,30,20]
console.log(marks.sort())
console.log(marks.sort((a,b)=> a-b))
console.log(marks.sort((a,b)=> b-a))

// // *example 3
// let random = ["marker","remote","laptop","charger","chair"]
// console.log(random.sort())