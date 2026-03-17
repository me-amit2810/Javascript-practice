const user = {
  username: "Amit",
  loginCount: 8,
  signedIn: true,

  getUserDetails: function () {
    console.log("Got user Details fron Database");
    console.log(`Username: ${this.username}`);
  },
};
// console.log(user.username);
// console.log(user.getUserDetails());

// const promiseOne = new Promise()
// const date = new Date()

function User(username, loginCount, isLoggedIn) {
  this.username = username;
  this.loginCount = loginCount;
  this.isLoggedIn = isLoggedIn;
  this.greeting = function () {
    console.log(`Welcome ${this.username}`);
  };
}

const userOne = new User("hitesh", 12, true);
const userTwo = new User("Chai or code", 8, false);

// when we use new keyword empty instance is created knowen as object


console.log(userOne.constructor === User); // true

// console.log(userTwo);
