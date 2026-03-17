function MultiplyBy5(num){
    return num * 5;
}

MultiplyBy5.power = 10
console.log(MultiplyBy5(6));
console.log(MultiplyBy5.power);
console.log((MultiplyBy5.prototype));

function createUser(username, score){
    this.username = username;
    this.score = score;
}

createUser.prototype.increament = function(){
    this.score++;
}
createUser.prototype.Printme = function(){
    console.log(`score is ${this.score}`);
}
const chai = new createUser("chai",25)
const tea = new createUser("tea",250)

chai.Printme()

