// `const` keyword se ek constant variable banaya gaya hai. Iski value change nahi ki ja sakti.
const accountId = 144553 

// `let` keyword se ek variable banaya gaya hai. Iski value baad me change ki ja sakti hai.
let accountEmail = "amit@email.com"

// `var` keyword se bhi variable banaya jaata hai, lekin ab iska istemal kam hota hai `let` aur `const` ke muqable.
var accountPassword = "123450"

// Bina kisi keyword ke bhi variable banaya ja sakta hai, par ye acchi practice nahi maani jaati.
accountCity = "Delhi"

// Yaha ek variable declare kiya gaya hai lekin usme koi value nahi daali gayi (undefined).
let accountStates;

// const variable `accountId` ko dubara value dene ki koshish karne par error aayega.
// accountId = 2 not allowed

// `let` se bane variable ki value yaha badli ja rahi hai.
accountEmail = "amit@gmail.com"
// `var` se bane variable ki value bhi yaha badli ja rahi hai.
accountPassword = "9903458"
// `accountCity` variable ki value bhi badli ja rahi hai.
accountCity = "Noida"


// `console.log` se `accountId` ki value console me print ki ja rahi hai.
console.log(accountId);

// `console.table` se saare variables ki values ek table format me console me dikhayi ja rahi hai.
console.table([accountEmail, accountPassword, accountCity, accountStates])
