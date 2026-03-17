// Singleton: Jab object constructor se banta hai (`Object.create`), to wo singleton hota hai (apne tarah ka ek hi).
// Literal se banane par singleton nahi banta.

// Object create karne ka tarika: Object Literals
// const JsUser = {}

// Symbol ko object key ki tarah use karne ke liye, use `[]` me likhna padta hai.
const MySym = Symbol("Key1")

// Object literal: key-value pairs ka collection.
const JsUser = {
    name: "Amit",
    "full name": "Amit Kumar", // Agar key me space hai to quotes use karna zaruri hai.
    [MySym]: "MyKey1",
    age: 21,
    location: "Delhi",
    email: "amit@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// Object ki property access karne ke do tarike:
// 1. Dot notation
console.log(JsUser.name);
// 2. Bracket notation (ye tab zaruri hai jab key string ho ya usme space ho)
console.log(JsUser["email"]);
// Symbol key ko bhi bracket notation se hi access karna padta hai.
console.log(JsUser[MySym]);
console.log(typeof JsUser[MySym]);


// Object ki value ko badalna.
JsUser.email = "amit@chatgpt.com"
// `Object.freeze()` object ko freeze kar deta hai, uske baad usme koi changes nahi ho sakte.
// Object.freeze(JsUser)

// Poora object print karna.
console.log(JsUser);

// Object me function (method) add karna.
JsUser.greeting = function(){
    console.log("Namaste Bhai");
}
// Method ko call karna.
console.log(JsUser.greeting()); // "Namaste Bhai" aur `undefined` print hoga. `undefined` isliye kyuki function kuch return nahi kar raha.
// Sirf function ko refer karna (execute nahi karna).
console.log(JsUser.greeting); // [Function (anonymous)]

// `this` keyword current object ko refer karta hai.
// Isse object ki doosri properties ko access kar sakte hain.
JsUser.greeting2 = function(){
    console.log(`Namaste Bhai ${this.name}`);
}

console.log(JsUser.greeting2());








