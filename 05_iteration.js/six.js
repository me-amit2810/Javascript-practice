const coding = ["js", "ruby","java", "python"]

// const values = coding.forEach((item)=>{
    // console.log(item);
    // return item  
    
// })

// console.log(values);

// const nums = [1,2,3,4,5,6,7,8,9,,10]
// let newnums = nums.filter((num)=> num > 4)
// console.log(newnums);



const nums = [1,2,3,4,5,6,7,8,9,10]
// let newnums = nums.filter((num)=> {
//     return num > 4
// })
// console.log(newnums);

const newNums = []
nums.forEach((value)=> {
    if(value>=5){
        newNums.push(value)
    }
})
// console.log(newNums)

const books = [
    {
        title:"book1", genre:"fiction", publish:2000, edition:2002
    },
    {
        title:"book2", genre:"history", publish: 2003, edition: 2005
    },
    {
        title:"book3", genre:"science ", publish:2006 , edition:2009 
    },
    {
        title:"book4", genre:"fiction", publish:2012 , edition:2023
    },
    {
        title:"book5", genre:"fiction", publish:1999 , edition:2005 
    },
    {
        title:"book6", genre:"non-fiction", publish: 2009, edition: 2013
    },
    {
        title:"book7", genre:"fiction", publish:2000 , edition: 2025
    }
]

const userbooks = books.filter((bk)=>bk.genre==='fiction')
console.log(userbooks);

