// Normal comparison operators.
// console.log(2>1);   // Output: true
// console.log(3!=4); // Output: true



// Yaha JavaScript "2" string ko number me convert kar dega fir compare karega.
// console.log("2">1); // Output: true


// `null` ke saath comparison ajeeb tarike se kaam karta hai.
// `>` jaise comparison operators `null` ko 0 maante hain.
// console.log(null > 0);  // Output: false (kyunki 0 > 0 false hota hai)
// `==` equality check `null` ko 0 nahi maanta.
// console.log(null == 0); // Output: false
// Yaha `null` 0 ban jaata hai, to 0 >= 0 true hota hai.
// console.log(null >= 0); // Output: true


// `undefined` ke saath saare comparisons false hi aate hain.
console.log(undefined > 0);  // Output: false
console.log(undefined == 0); // Output: false
console.log(undefined >= 0); // Output: false


// strict check (===)
// `===` operator value ke saath-saath data type bhi check karta hai.
// Yaha "2" string hai aur 2 number hai, isliye false aayega.
console.log("2" === 2);    // Output: false (kyunki data type alag hai)



