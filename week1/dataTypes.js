
/**
 * Data Types 
 * Total 8 data types
 * String -> "Mohan Reddy"
 * number -> 3,4.5,2345
 * boolean -> true/false
 * undefined
 * null
 * bigint
 * symbol
 * object type(Object,Array,Date)
 */

//String

let str1 = "Mohan Reddy";
console.log(typeof(str1))
let str2 = 'Yarram';
console.log(typeof(str2))
let str3 = `${str1} ${str2}`;

console.log(str3);
console.log(typeof str3)

//Number
let num1 = 56;
let num2 = 5.5;
console.log(typeof num2)


//Boolean
let bool = true;
console.log(typeof bool);
//Object
let obj ;
console.log(typeof obj);
// Array
let arr = [];
console.log(typeof arr);

//Regexp
let re = /abc/;
console.log(re)

//Undefined, null

let val = undefined;
console.log(typeof val);
let val2 ;
console.log(val2)

// Truthy , Falsy and nullish values
/** <--Falsy Values-->
 * false
 * undefined
 * null
 * 0
 * NaN(not a number)
 * ''(empty string)
 */


let val3 =[];

if (val3){
    console.log("It's a true value");
}else{
    console.log(`${val3}`)
    console.log("It's a falsy value");
}
let val4 = 5 + null
console.log(val4);