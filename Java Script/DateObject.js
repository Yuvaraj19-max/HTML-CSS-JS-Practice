//$ Creating Date Object

// @current Date & time
// let currentDate= new Date()
// console.log(currentDate) //Mon Jun 22 2026 10:59:01 GMT+0530 (India Standard Time)

// @Specific Date
// let data1 = new Date("2001-09-19")
// console.log(data1) //Wed Sep 19 2001 05:30:00 GMT+0530 (India Standard Time)

// @Specific Date and time
// let data2=new Date("2001-09-19T06:44")
// console.log(data2)  //Wed Sep 19 2001 06:44:00 GMT+0530 (India Standard Time)

// @Using Parameter
// let data3=new Date(1955,7,23,21,45,15,999)
// console.log(data3)  //Tue Aug 23 1955 21:45:15 GMT+0530 (India Standard Time)

// $Data methods (Get Method)
// let date =new Date()

// #getFullyear
// console.log(date.getFullYear())

// #getMonth()
// console.log(date.getMonth())

// #getDate()
// console.log(date.getDate())

// #getDay()
// console.log(date.getDay())

// #gethours
// console.log(date.getHours())

// #getminutes
// console.log(date.getMinutes())

// #getSeconds
// console.log(date.getSeconds())

// #getmilliseconds
// console.log(date.getMilliseconds())

// #getTime()
// console.log(date.getTime())

// $Date Method (set method)
// let d1=new Date()

// % setFullYear()
// d1.setFullYear(2028)
// console.log(d1)

// %setMonth()
// d1.setMonth(0)
// console.log(d1)

// %setDate()
// d1.setDate(1)
// console.log(d1)

// %sethours()
// d1.setHours(23)
// console.log(d1)

//%setMinutes()
// d1.setMinutes(59)
// console.log(d1)

// %setSecond()
// d1.setSeconds(59)
// console.log(d1)

//$Date formatting  methods
let d2=new Date()

// #toDateString()
console.log(d2.toDateString())

// #toTimestring()
console.log(d2.toTimeString())

//# toLocaleDateString()
console.log(d2.toLocaleDateString())

// #toLocaleTimeString()
console.log(d2.toLocaleTimeString())

// #toLocaleString()
console.log(d2.toLocaleString())

// $Common Interview Question

// #date.now()
console.log(Date.now())

//#calculate age
let birthDate = new Date("2004-01-19")
let currentDate = new Date()
let age = currentDate.getFullYear() - birthDate.getFullYear()
console.log(age)

//# check weekend or not
let date = new Date().getDay()
    if(date==0 || date==6){
        console.log("Weekend")
    }else{
        console.log("Weekday")
    }
//# Days between two dates
let date1 = new Date("2026-06-22")
let date2 = new Date("2027-01-01")
let diffTime = date2.getTime() - date1.getTime()
let diffDays = diffTime / (1000 * 60 * 60 * 24)
console.log(diffDays)


