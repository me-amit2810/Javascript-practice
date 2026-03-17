class User {
    constructor(username) {
        this.username = username;
    }
    logMe() {
        console.log(`Username: ${this.username}`);
    }
    static createId() {
        return `123`;
    }
}

class Teacher extends User {
    constructor(username, email) {
        super(username);
        this.email = email;
    }
}

const User1 = new User("Amit");
User1.logMe(); // Username: Amit

const Iphone = new Teacher("Iphone", "I@android.com");
console.log(Teacher.createId()); // 123
console.log(Iphone); // Shows the Teacher object with username and email
