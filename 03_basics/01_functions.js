function sayMyName(){
    console.log("A");
    console.log("M");
    console.log("I");
    console.log("T");

}

// sayMyName()

// function Add(num1, num2){
//     console.log(num1 + num2);
    
// }

// Add(2,6)

function Add(num1, num2){
    // let result = num1 + num2
    // return result

    return num1 + num2
    
}

// const result = Add(3,5)
// console.log("Result: ", result);


function loginUserMessage(username){
    if(username===undefined){
        console.log("Please Enter the Username!");
        return
    }
    
        return `${username} just logged in.`
}

// console.log(loginUserMessage());


function calculateCartPrice(...num){    //rest operator
    return num
}
// console.log(calculateCartPrice(200, 300, 400));


const user = {
    username: "Amit",
    price: 199
}
function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}.`);
    
}

// handleObject(user)

handleObject({
    username: "Sam",
    price: 166
})

const myNewArray = [200,300,400,1000]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray));
