// Stack (Primitive data types ke liye) aur Heap (Non-Primitive data types ke liye) memory ka istemal hota hai.

// Primitive Type (Stack Memory) ka Example:
// Jab aap ek primitive variable ko doosre me copy karte hain, to uski value copy hoti hai.
let myYoutubeName = "hiteshchoudharydotcom"

// `anotherName` me `myYoutubeName` ki value ki ek copy ban gayi.
let anotherName = myYoutubeName
// `anotherName` ko badalne se `myYoutubeName` par koi asar nahi padega.
anotherName = "chaiaurcode"

// `myYoutubeName` abhi bhi original value hi print karega.
console.log(myYoutubeName);

// `anotherName` ki value badal chuki hai.
console.log(anotherName);


// Non-Primitive Type (Heap Memory) ka Example:
// Jab aap ek object ko doosre me copy karte hain, to memory ka reference (address) copy hota hai, value nahi.
let userOne = {
    email: "user@gmail.com",
    upi: "user@ybl"
}

// `userTwo` ko `userOne` ka reference mil gaya hai. Dono ek hi object ko point kar rahe hain.
let userTwo = userOne

// `userTwo` ke through email badalne se original `userOne` object me bhi email badal jayega.
userTwo.email = "hitesh@gmail.com"

// Isliye, `userOne.email` bhi badli hui value dega.
console.log(userOne.email);
// `userTwo.email` to badla hi hai.
console.log(userTwo.email);

