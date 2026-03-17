class User {
  constructor(username) {
    this.username = username;
  }
  logMe() {
    console.log(`USERNAME is ${this.username}`);
  }
}
class Teacher extends User {
  constructor(username, email) {
    super(username)
    this.email = email;
  }

  addCourse(){
    console.log(`A new Course was added by ${this.username}.`);
  }
}
const chai = new Teacher("Amit", "amit@mail.com","123456789")
chai.addCourse()

const masalaChai = new User("Masala Chai")
masalaChai.logMe()

chai.logMe()

console.log(chai === masalaChai);
console.log(chai instanceof Teacher);
console.log(chai instanceof User);
