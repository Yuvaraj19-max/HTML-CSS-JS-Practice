// arithemtic operators
let a = 10;
let b = 5;  
console.log("a + b =", a + b); // addition
console.log("a - b =", a - b); // subtraction
console.log("a * b =", a * b); // multiplication
console.log("a / b =", a / b); // division
console.log("a % b =", a % b); // modulus

// assignment operators
let c = 20;
c += 5; 
console.log("c after += 5:", c); // c is now 25
c -= 3;
console.log("c after -= 3:", c); // c is now 22
c *= 2;
console.log("c after *= 2:", c); // c is now 44
c /= 4;
console.log("c after /= 4:", c); // c is now 11
c %= 3;
console.log("c after %= 3:", c); // c is now 2      

// comparison operators
console.log("a == b:", a == b); // equality
console.log("a != b:", a != b); // inequality
console.log("a > b:", a > b); // greater than   
console.log("a < b:", a < b); // less than
console.log("a >= b:", a >= b); // greater than or equal to
console.log("a <= b:", a <= b); // less than or equal to

// logical operators
let x = true;
let y = false;
console.log("x && y:", x && y);
console.log("x || y:", x || y);
console.log("!x:", !x);
console.log("!y:", !y);

// tennary operator
let age = 18;
let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote);


// unary operators
let num = 5;
console.log("num:", num); // 5
console.log("++num:", ++num); // 6 (pre-increment)
console.log("num++:", num++); // 6 (post-increment, returns 6 then increments to 7)
console.log("num:", num); // 7
console.log("--num:", --num); // 6 (pre-decrement)
console.log("num--:", num--); // 6 (post-decrement, returns 6 then decrements to 5)
console.log("num:", num); // 5


// increment and decrement operators
let count = 0;
console.log("Initial count:", count); // 0
count++; // post-increment
console.log("After count++:", count); // 1
++count; // pre-increment
console.log("After ++count:", count); // 2
count--; // post-decrement
console.log("After count--:", count);
--count; // pre-decrement
console.log("After --count:", count); // 0

