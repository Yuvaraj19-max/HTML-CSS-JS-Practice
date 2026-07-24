// !primitive types
//1.number
let num1 = 10;
let num2 = 20.5;    
console.log(num1); // Output: 10
console.log(num2); // Output: 20.5
console.log(typeof num1); // Output: "number"

//2.string
let str1 = "Hello";
let str2 = 'World';
console.log(str1); // Output: "Hello"   
console.log(str2); // Output: "World"
console.log(typeof str1); // Output: "string"

//3.boolean
let bool1 = true;
let bool2 = false;
console.log(bool1);
console.log(bool2);
console.log(typeof bool1);

//4.undefined
let undef;
console.log(undef);
console.log(typeof undef); // Output: "undefined"

//5.null
let nullValue = null;
console.log(nullValue); // Output: null
console.log(typeof nullValue); // Output: "object" (this is a quirk in JavaScript)

//6.symbol
let sym1 = Symbol('sym1');
let sym2 = Symbol('sym2');
console.log(sym1);
console.log(sym2);
console.log(typeof sym1); // Output: "symbol"

//7.bigint
let bigInt1 = 1234567890123456789012345678901234567890n;
let bigInt2 = BigInt("1234567890123456789012345678901234567890");
console.log(bigInt1);
console.log(bigInt2);
console.log(typeof bigInt1); // Output: "bigint"

// !non primitive datatype

// object
let details ={
    name:"tharun",
    age:21,
    married:true
}
console.log(details) 
console.log( typeof details) 

// Array
let name=["mike","yogi","adi"]
let random=["yuvi",22,false]
console.log(name)
console.log( typeof name)
console.log(random)
console.log(typeof random)

// funtion
function anything(){
    console.log("wake to reality")
}
anything()
console.log(typeof anything)

