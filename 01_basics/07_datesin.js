// Dates

// `new Date()` se abhi ki current date aur time ka object ban jata hai.
let myDates = new Date()
// `.toString()` date ko readable string format me dikhata hai.
console.log(myDates.toString())
// `.toISOString()` date ko ISO format (standard format) me dikhata hai.
console.log(myDates.toISOString())
// `.toDateString()` sirf date (day, month, year) ko readable format me dikhata hai.
console.log(myDates.toDateString())
// `.toLocaleDateString()` date ko local convention ke hisab se (e.g., MM/DD/YYYY) dikhata hai.
console.log(myDates.toLocaleDateString())
// `Date` ka type hamesha 'object' hota hai.
console.log(typeof myDates)

// Aap apni khud ki date bhi bana sakte hain.
// let myCreatedDate = new Date(2025, 0, 15)  // Year, Month, Day. Month 0 se start hota hai (0 = January).
// let myCreatedDate = new Date(2025, 5, 15, 5, 3) // Year, Month, Day, Hour, Minute

// Date ko string format (YYYY-MM-DD) me bhi de sakte hain. Isme month 1 se start hota hai.
let myCreatedDates = new Date("2025-01-15") 
// `.toLocaleString()` date aur time dono ko local format me dikhata hai.
// console.log(myCreatedDates.toLocaleString())

// `Date.now()` 1 January 1970 se abhi tak ke milliseconds (timestamp) deta hai.
let myTimeStamp = Date.now()
console.log(myTimeStamp);

// `.getTime()` kisi date object ka timestamp nikalne ke liye use hota hai.
// console.log(myCreatedDates.getTime());
// Timestamp ko seconds me convert karne ke liye 1000 se divide karte hain.
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
// `.getMonth()` date object se month (0-11) nikalta hai.
console.log(newDate.getMonth() + 1) // +1 taki month 1-12 format me mile.

// `.toLocaleString()` ko options dekar output ko customize kar sakte hain.
// Jaise yaha hum weekday ko "long" format (e.g., "Monday") me display kar rahe hain.
newDate.toLocaleString('default',{
    weekday: "long"
})















