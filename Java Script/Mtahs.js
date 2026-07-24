// !properties

// ?PI
// console.log(Math.PI)

// ?E
// console.log(Math.E)

// ?SQRT2
// console.log(Math.SQRT2)

// !method
// *1)Round()
// console.log(Math.round(4.9))
// console.log(Math.round(4.5))
// console.log(Math.round(4.2))

// *2)Floor()
// console.log(Math.floor(1.2)) //1
// console.log(Math.floor(1.8)) //1
// console.log(Math.floor(-1.2)) //-2
// console.log(Math.floor(-1.8)) //-2

// *3)ceil()
// console.log(Math.ceil(1.2)) //2
// console.log(Math.ceil(1.8)) //2
// console.log(Math.ceil(-1.2)) //-1
// console.log(Math.ceil(-1.8)) //-1

// *4)trunc()
// console.log(Math.trunc(5.25))
// console.log(Math.trunc(-5.25))

// *5)abs()
// console.log(Math.abs(-2))
// console.log(Math.abs(2))
// console.log(Math.abs(-2.53))

// *6)sqrt()
// console.log(Math.sqrt(4))
// console.log(Math.sqrt(81))

// *7)cbrt()
// console.log(Math.cbrt(8))
// console.log(Math.cbrt(27))

// *8)power()
// console.log(Math.pow(2,3))
// console.log(Math.pow(2,10))

// @exponential Operation (**)
// console.log(2**3)
// console.log((2**10))

// *9)min()
// console.log(Math.min(2,3,15,4,9))

//*10)max()
// console.log(Math.max(2,3,15,4,9))

// *11)sgin()
// console.log(Math.sign(10))
// console.log(Math.sign(-10))
// console.log(Math.sign(0))
// console.log(Math.sign(-0))

// *12)random()
// console.log(Math.random())

// !Generating random number

// *Random Number between 0 to 9
// console.log(Math.floor(Math.random()*10))

// *Random Number between 1 to 10
// console.log(Math.floor(Math.random()*10)+1)

// *Random Number between 1 to 100
// console.log(Math.floor(Math.random()*100))

// *Random number between min and max
let min=1000
let max=9999
console.log(`your 4 digit OTP is ${Math.floor(Math.random()*(max-min+1))+min}`)

// !Number formating 
// * toFixed()
let num=10.23456
// console.log(num.toFixed(2))
// console.log(num.toFixed(5))







