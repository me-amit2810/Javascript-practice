// const score = 400;

// `new Number()` se number ko object ki tarah banaya ja sakta hai.
// const balance = new Number(100);
// console.log(balance);

// `toString()` number ko string me badal deta hai, fir `.length` se uski lambai pata kar sakte hain.
// console.log(balance.toString().length)
// `toFixed()` decimal ke baad kitne digits dikhane hain, ye batata hai.
// console.log(balance.toFixed(1));


// const othermNumber = 3.147658
// `toPrecision()` total kitne significant digits tak value ko round off karna hai, ye batata hai.
// console.log(othermNumber.toPrecision(4)); // Output: 3.148

// const hundreds = 1000000
// `toLocaleString('en-IN')` number ko Indian numbering system (commas ke saath) me format karta hai.
// console.log(hundreds.toLocaleString('en-IN')); // Output: 10,00,000

// `Number.MAX_VALUE` JavaScript me sabse badi possible number value batata hai.
// console.log(Number.MAX_VALUE);

// *************** Maths ***************

// `Math` ek built-in object hai jisme math-related properties aur methods hote hain.
// console.log(Math)

// `Math.abs()` (absolute) negative value ko positive bana deta hai.
// console.log(Math.abs(-5)); // Output: 5
// console.log(Math.abs(5));  // Output: 5

// `Math.round()` number ko uske sabse paas ke integer me round kar deta hai.
// console.log(Math.round(4.6)); // Output: 5
// `Math.ceil()` (ceiling) number ko hamesha upar ke integer me round karta hai.
// console.log(Math.ceil(4.2)); // Output: 5
// `Math.floor()` number ko hamesha neeche ke integer me round karta hai.
// console.log(Math.floor(4.9)); // Output: 4

// `Math.min()` di gayi values me se sabse choti value batata hai.
// console.log(Math.min(4, 3, 6, 8)); // Output: 3
// `Math.max()` di gayi values me se sabse badi value batata hai.
// console.log(Math.max(4, 3, 6, 8)); // Output: 8

// `Math.random()` 0 (inclusive) aur 1 (exclusive) ke beech ek random decimal number deta hai.
// 1 se 10 ke beech random number ke liye:
random = (Math.random()*10) + 1

console.log(Math.round(random))

// Ek specific range (min aur max) ke beech random integer nikalne ka formula.
const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max-min + 1)) + min)