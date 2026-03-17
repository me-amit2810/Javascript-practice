// for of

const arr = [1,2,3,4,5]

// for (const element of arr) {
//     console.log(element);
    
// }

const greeting = "Radhika Dulari"

// for(const element of greeting){
//     console.log(`Each element is ${element}`);
    
// }

// Maps
const map = new Map()
map.set('IN','India')
map.set('USA','United state of america')
map.set('fr','France')

// console.log(map);


for (const [key,value] of map) {
    console.log(key);

    console.log(key, ':-',value);
    
} 

// const myobj = {
//     js: "javascript",
//     cpp: "C++",
//     rb: "ruby"
// }
// for (const key in myobj) {
//     // console.log(myobj[key]);

//     console.log(`${key} shortcut is for ${myobj[key]}`);
    
    
// }