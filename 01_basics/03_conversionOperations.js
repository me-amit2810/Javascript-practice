// String se Number me conversion ka example
// let score = "33abc"

// `typeof` se score ka type check kiya ja raha hai (string).
// console.log(typeof score)
// console.log(typeof (score))

// `Number()` function se string ko number me convert karne ki koshish.
// let valueInNumber = Number(score)

// Conversion ke baad type `number` ho jayega.
// console.log(typeof valueInNumber);
// Lekin value `NaN` (Not a Number) hogi kyunki "33abc" ek valid number nahi hai.
// console.log(valueInNumber)

// Conversion ke kuch rules:
// "33" => 33 (string number, number ban jayega)
// "33abc" => NaN (string me alphabet, to NaN banega)
// true => 1; false => 0 (boolean, 1 ya 0 banega)

// Boolean me conversion ka example
// let booleanIsLOgggenIn = null
// `Boolean()` function se kisi bhi value ko boolean me convert kiya ja sakta hai.
// let valueInBolean = Boolean(booleanIsLOgggenIn)
// console.log(valueInBolean);

// Boolean conversion ke kuch rules:
// "" => false (khali string, false banegi)
// "string" => true (bhari hui string, true banegi)
// 1 => true; 0 => false

// ********************** Operations **********************

let value = 3
// value ko negative banane ke liye `-` operator ka istemal.
let negValue = -value
console.log(negValue); // Output: -3

// Basic math operations jaise plus, minus, multiply, divide.

// String Concatenation (Jodna)
let str1 = "Namaste"
let str2 = " World"
// `+` operator do strings ko jod deta hai.
let str3 = str1 + str2

// console.log(str3); // Output: Namaste World


// Kuch ajeeb conversions:
// console.log(1 + "2")      // Output: "12" (number string ban jayega)
// console.log("1" + 2)      // Output: "12" (number string ban jayega)
// console.log("1" + 2 + 3)  // Output: "123" (sab string ban jayenge)
// console.log(1 + 2 + "3")  // Output: "33" (pehle 1+2=3 hoga, fir "3" se judega)

// `+` operator ko kisi non-number ke aage lagane se use number me convert karne ki koshish hoti hai.
// console.log(+true); // Output: 1
// console.log(true)   // Output: true
// console.log(+"");   // Output: 0

// Ek saath multiple variables ko value assign karna (acchi practice nahi hai).
// let num1, num2, num3
// num1 = num2 = num3 = 2+2

let gameCounter = 100
// `++` operator se value ek badh jaati hai (increment).
gameCounter++;
console.log(gameCounter); // Output: 101




