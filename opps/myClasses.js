// ES6

// class User{
//     constructor(username, email, password){
//         this.username = username;
//         this.email = email;
//         this.password = password
//     }
//     encryptPassword(){
//         return `${this.password}abc`
//     }
//     ChangeUsername(){
//         return `${this.username.toUpperCase()}`
//     }
// }

// const chai = new User("Chai", "chai@mail.com", "123")

// console.log(chai.encryptPassword());
// console.log(chai.ChangeUsername());

// console.log(chai);

// behind the scene
class User{
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password
    }
}
User.prototype.encryptPassword = function(){
        return `${this.password}abc`
    }
    User.prototype.ChangeUsername = function(){
        return `${this.username.toUpperCase()}`
    }

const tea = new User("Chai", "chai@mail.com", "123")

console.log(tea.encryptPassword());
console.log(tea.ChangeUsername());