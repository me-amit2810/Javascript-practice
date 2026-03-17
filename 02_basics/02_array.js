const marvel_heros = ["thor", "Ironman", "Spiderman"]
const dc_heros = ["Superman","flash","Batman"]

// `push` method original array ko modify karta hai.
// Agar ek array ko doosre me push karenge, to wo array as a single element chala jayega.
// marvel_heros.push(dc_heros)

// `marvel_heros` ab 4 elements ka array ban jayega, jisme chautha element `dc_heros` array khud hai.
// console.log(marvel_heros);
// Isliye, "flash" ko access karne ke liye `[3][1]` likhna padega.
// console.log(marvel_heros[3][1]);

// `concat` method do arrays ko jodkar ek naya array return karta hai. Original arrays change nahi hote.
// const all_heros = marvel_heros.concat(dc_heros);
// console.log(all_heros);

// Spread Operator (...): Ye `concat` ka naya aur behtar alternative hai.
// Ye dono arrays ke saare elements ko alag-alag karke ek naye array me daal deta hai.
const all_new_heros = [...marvel_heros, ...dc_heros]
// console.log(all_new_heros);

// `flat(depth)` method nested arrays (array ke andar array) ko ek single array me convert karta hai.
// `depth` batata hai ki kitne level tak flatten karna hai. `Infinity` sabhi levels ko flatten kar dega.
const another_Arr = [1,2,3, [4,5,6], 7, [6, 7, [4, 5]]]

const real_arr = another_Arr.flat(Infinity)
console.log(real_arr);

// `Array.isArray()` check karta hai ki di gayi value ek array hai ya nahi.
console.log(Array.isArray("Amit Kumar")); // Output: false

// `Array.from()` kisi bhi cheez se (jaise string) ek naya array bana deta hai.
console.log(Array.from("Amit Kumar")); // Output: ['A', 'm', 'i', 't', ' ', 'K', 'u', 'm', 'a', 'r']

let score1 = 100
let score2 = 200
let score3 = 300

// `Array.of()` alag-alag elements se ek naya array bana deta hai.
console.log(Array.of(score1, score2, score3)) // Output: [100, 200, 300]
