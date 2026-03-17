// Immediately Invoked Function Expression (IIFE)

(function chai(){
    console.log(`DB CONNECTED`);
    
})(); //semicolon is mandatory

((name)=>{
    console.log(`DB CONNECTED TWO ${name}`);
    
})('Amit')