"use strict" // Iska istemal karne se saara JavaScript code naye version ke hisab se treat hota hai.

// alert(3+3) // Hum yaha Node.js istemal kar rahe hain, browser nahi, isliye `alert` yaha काम nahi karega.

// Data Types ka summary:
// number => range 2 ki power 53 tak
// bigint => bade integers ke liye
// string => text ke liye, double quotes "" ya single quotes '' me
// boolean => sirf do values: true ya false
// null => ek standalone value, jo empty ko represent karti hai. Ye ek object type hai.
// undefined => jab variable declare ho par value na di gayi ho
// symbol => kisi value ko unique banane ke liye


// object => key-value pairs ka collection

// `typeof` operator se kisi bhi variable ya value ka data type pata chala sakte hain.
console.log(typeof undefined) // Output: undefined
console.log(typeof null) // Output: object

// JavaScript Data Types ka classification:

// Primitive (Stack memory me store hote hain):
// Inki copy banti hai, original data change nahi hota.
// Types: String, Number, Boolean, Null, Undefined, Symbol, BigInt

// Non-Primitive (Reference) (Heap memory me store hote hain):
// Inka reference pass hota hai, original data change ho sakta hai.
// Types: Array, Objects, Function

// Symbol ka declaration:
// Symbol ek unique value create karta hai.
const id = Symbol('123')
const anotherId = Symbol('123')

// Bhale hi '123' same hai, `id` aur `anotherId` alag-alag symbols hain.
console.log(id === anotherId) // Output: false

console.table([id, anotherId])

// `n` laga kar BigInt banaya jaata hai.
const bigNumber = 999999999999999999999n



// Non-Primitive data types ke examples:

// Array: multiple values ko ek hi variable me store karne ka tarika.
const heros = ["shaktiman", "naagraj", "Doga"]

// Object: key-value pairs me data store karne ke liye.
let myObj ={
    name : "hitesh",
    age: 22,
}

// Function: code ka ek block jo call karne par execute hota hai.
const myfunction = function(){
    console.log("Hello, World!");
}

