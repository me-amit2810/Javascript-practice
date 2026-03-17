const name = "hitesh"
const repoCount = 50

// Purana tarika strings ko jodna ka (concatenation).
// console.log(name + repoCount + "Value");

// Naya aur behtar tarika: String Interpolation using backticks (``).
// Isme `${...}` ke andar variables ko direct likh sakte hain.
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`)

// String ko object ki tarah `new String()` se bhi create kar sakte hain.
const gameName = new String('Amit')

// Iska type 'object' hoga, 'string' nahi.
console.log(typeof gameName)

// String ke characters ko index se access kar sakte hain.
console.log(gameName[0]) // Output: A

// `__proto__` se string ke saare available methods (functions) dekh sakte hain.
console.log(gameName.__proto__)

const newString = "   hitesh  "
// `trim()` method string ke shuru aur aakhir ke extra spaces ko hata deta hai.
console.log(newString.trim())