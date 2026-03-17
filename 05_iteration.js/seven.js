const mynums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const newnums = mynums.map( (num) => num + 10)
// console.log(newnums);

// const newnums2 = []
// mynums.forEach( (nums)=> {
//     newnums2.push(nums + 10)
// })
// console.log(newnums2);

//chaining

const newNums = mynums.map((num) => num * 10).map((nums) => nums + 1).filter((num) => num>=40);
console.log(newNums);

