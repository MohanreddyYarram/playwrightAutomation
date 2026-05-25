
/**
 * Logical oprerators
 * &&
 * ||
 * !
 */

// && operator use cases

let val = "Monday"
if (typeof val === "string" && val.length > 1){
    console.log("This is a valid string")
}
// Logical OR (||)
if (val === "Sunday"|| val === "Saturday") {
    console.log(`The given day is weekend`)
}else {
    console.log("The given day is not weekend")
}

// Logical NOT (!)
let firstname = " Rob"

if (!firstname){
    console.log(firstname);
}
// logical or
let targetbrowser 

targetbrowser = "Edge"

let browser = targetbrowser || "Chrome";

console.log(browser)


/**
 * Ternary Operator (?)
 * Syntax:
 * <expression> ? "Val1":"val2"
 */

let runner = "local"

//let loglevel=(runner === "Local Machine" )? "Info":"Error"
//console.log(loglevel)

// Advance Use case
let loglevel = runner === "local"?"Info" : runner === "cloud"?"Silent":"Error";
console.log(loglevel)