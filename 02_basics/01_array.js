// Array

// Array create karne ka ek tarika (literal).
const MyArr = [0,1,2,3,4,5]
const myHeroes = ["Shaktiman", "Naagraj"]

// Array create karne ka doosra tarika (constructor).
const myArr2 =  new Array(1,2,3,4)


// Array ke element ko uske index se access karte hain. Index 0 se start hota hai.
// console.log(MyArr[0])

// console.log(myArr2[2])

// Array Methods

// `push()` array ke end me naya element add karta hai.
// myArr2.push(6)
// myArr2.push(7)
// `pop()` array ke end se ek element हटा deta hai.
// myArr2.pop()
// console.log(MyArr);

// `unshift()` array ke start me naya element add karta hai. Ye thoda slow ho sakta hai bade arrays ke liye.
// MyArr.unshift(9)
// `shift()` array ke start se ek element हटा deta hai.
// MyArr.shift()

// `includes()` check karta hai ki koi element array me hai ya nahi (true/false).
// console.log(MyArr.includes(9));
// `indexOf()` kisi element ka index batata hai. Agar element nahi hai to -1 return karta hai.
// console.log(MyArr.indexOf(2));

// `join()` array ke saare elements ko jodkar ek string bana deta hai.
// const newArr = MyArr.join()


// console.log(MyArr);
// console.log(typeof newArr); // `join` ke baad type string ho jayega.

// Slice vs Splice (Important Interview Question)

console.log("A ", MyArr);
 
// `slice(startIndex, endIndex)`:
// Array ka ek hissa (slice) nikal kar naya array deta hai.
// Original array (`MyArr`) me koi badlav nahi hota.
// `endIndex` include nahi hota hai.
const myn1 = MyArr.slice(1, 3) // Index 1 aur 2 ke elements (3 include nahi hoga).

console.log(myn1);
console.log("B ", MyArr); // Original array `MyArr` abhi bhi waisa hi hai.

// `splice(startIndex, deleteCount)`:
// Original array se elements ko hata deta hai (ya add bhi kar sakta hai).
// Ye original array ko modify kar deta hai.
const myn2 = MyArr.splice(1, 3) // Index 1 se start karke 3 elements hata do.
console.log("C ", MyArr); // `MyArr` ab badal chuka hai.


console.log(myn2); // `myn2` me hataye gaye elements aa jate hain.












