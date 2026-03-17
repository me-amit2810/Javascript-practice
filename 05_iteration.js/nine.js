//reduce

const mynums = [1,2,3]
// const newnums = mynums.reduce(function(acc,currval){
//     console.log(`acc: ${acc} and currval: ${currval}`)
//     return acc + currval
// },3)

const newnums = mynums.reduce((acc, currval) => acc+currval,0)

// console.log(newnums);

const shoppingCart = [
    {
        itemName: "samosa",
        price: 20
    },
    {
        itemName: "panipuri",
        price: 50
    },
    {
        itemName: "Rasgulla",
        price: 25
    },
    {
        itemName: "frooti",
        price: 40
    }
]

const pricetopay = shoppingCart.reduce((acc,item)=>(item.price+acc),0)
console.log(pricetopay);

