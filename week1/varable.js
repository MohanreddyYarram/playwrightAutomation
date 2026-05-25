
console.log("Hello Mohan Reddy");

let greeting = "Hello Mohan Reddy";

console.log(greeting);

/*
Used: letter, underscore(_),dolar sign($),
Should not use : reserved keywords,
Variable names are case sensitive,
multiple variables can be declared,
*/

let _name = "Mohan Reddy";//started with underscore
let $name = "Sai Mohan Reddy" ;// started with dolar sign
//let 3name=45; throws an error;
/** 
function greeting(){
    //TOO
}
*/ //gets the error

let val ;
console.log(val)
val = 10;
console.log(val)

const APPURL = "www.google.com";
console.log(APPURL)
/**APPURL = "mrgroup.com";
console.log(APPURL) */ //gets error

//Variable Scoping
//let and const support block scope
// it works same way for const also
let count = 0;

if (true){
    let count = 20;
    console.log("The value of count inside if block ",count );
}
console.log("The value of count outside if block ",count)

