// const promiseOne = new Promise(function(resolve, reject){
//     //Do an async task
//     //DB calls, cryptography, network
//     setTimeout(() => {
//         console.log('Async task is complete');
//         resolve()
//     },1000);
// });

// promiseOne.then(function(){
//     console.log("Promise Consumed");

// })

// new Promise(function(resolve, reject){
//     setTimeout(function(){
//        console.log("Async task 2");
//         resolve()
//     },1000)
// }).then(function(){
//     console.log("Async 2 resolved");

// })

// const promiseThree = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     resolve({ username: "Chai", email: "chai@example.com" });
//   }, 1000);
// });

// promiseThree.then(function (user) {
//   console.log(user);
// });

// const promisefour = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = true;
//     if (!error) {
//       resolve({
//         username: "Amit",
//         password: "10225646",
//       });
//     } else {
//       reject("ERROR: Something went wrong");
//     }
//   }, 1000);
// });

// promisefour
//   .then((user) => {
//     console.log(user);
//     return user.username;
//   })
//   .then((username) => {
//     console.log(username);
//   })
//   .catch(function (error) {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("The promise is either resolved or rejected!");
//   });

// const promisefive = new Promise(function (resolve, reject) {
//   setTimeout(function () {
//     let error = true;
//     if (!error) {
//       resolve({
//         username: "JavaScript",
//         password: "123",
//       });
//     } else {
//       reject(`Error: JS went Wrong!`);
//     }
//   }, 1000);
// });

// async function consumepromisefive() {
//   try {
//     const response = await promisefive;
//     console.log(response);
//   } catch (error) {
//     console.log(error);
//   }
// }

// consumepromisefive();


// async function getAllUsers(){
//   try{
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   const data = await response.json()
//   console.log(data);
//   }
//   catch(error){
//     console.log("E: ",error);
    
//   }
  
// }

// getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary').then((respone)=>{
  return respone.json()
})
.then((data)=>{
  console.log(data)
})
.catch((error)=>console.log(error)
)
