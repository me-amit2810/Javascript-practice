// let Myname = "Amit      ";
// console.log(Myname.length);




let MyHero = ["thor", "Spiderman"];

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpdierPower: function(){
        // console.log(`Spidy power is: ${this.spiderman}`);
        
    }
}

Object.prototype.hitesh = function(){
    // console.log("hitesh is present in all objects");
    
}

// heroPower.hitesh()

MyHero.hitesh();


//Inheritance
const User = {
    name: "chai",
    email: "chai@email.com"
}

const Teacher = {
    makeVideo: true
}
const TeachingSupport = {
    isAvailable: false
}
const TASupport = {
    makeAssignment: `JS assingment`,
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// Modern 

Object.setPrototypeOf(TeachingSupport, Teacher)


let AnotherUsername = " Chai or Code      "

String.prototype.truelength = function(){
    console.log(`${this}`);
    // console.log(`${this.name}`);
    console.log((`True length is: ${this.trim().length}`));    
}

AnotherUsername.truelength()

"Amit        ".truelength()