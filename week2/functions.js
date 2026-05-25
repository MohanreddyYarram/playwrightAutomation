
/**
 * Function is a set of statements to perform a particular task
 * function takes the input and returns the output
 * 
 * Two main stages of function
 * Declare/define
 * calling a function
 * 
 * Types of function
 * Named function
 * Anonymous function
 * 
*/

/**
 * //Defining the function
 * Basic syntax of function
 * function addTwoNum(num1,num2){
 *  let sum = sum1+sum2;
 * return sum
 * 
 * }
 * function keyword
 * name of the function addTwoNum(cameCase)
 * parmeters (num1,num2) these are optional
 * statement
 * body 
 * return statement'return value or experssion
 * 
 * // Calling function
 * let total = addTwoNum(2,2)
*/
// Named Function

function addTwoNum(num1,num2){

    return num1 * num2
}

console.log(addTwoNum(6,6,7))
console.log((typeof addTwoNum(2,4)))

//Anonymous Function
let sumtwo=function (num3,num4){
    return num3,num4
}
console.log(sumtwo(3,5))

// Default Paramenter, it will  automatically takes the value
function greet(name,greeting="Hello"){
    console.log(`${greeting}  ${name}`)
}

greet("Bhavana Reddy")

// Passing undefined/falsy values

function printFullname(fname,mname,lname){
    if(mname){
    console.log(`${fname} ${mname} ${lname}`)
    }else{
        console.log(`${fname} ${lname}`)
    }
}

printFullname("Bhavana","Reddy","Vangala")
printFullname("Bhavana Reddy",undefined,'Yarram')

//Passing primitives,object,array,function

function fullName(person){
    console.log(`${person.fname} ${person.lname}`)
}

//Rest paramenter and arguments object
function sum(n1,n2,...n){
    console.log(arguments.length)
}

sum(1,2,3,4,10)

//Self Invoke Function
/**(function printFullname(fname,mname,lname){
    if(mname){
    console.log(`${fname} ${mname} ${lname}`)
    }else{
        console.log(`${fname} ${lname}`)
    }
})("Mohan","Reddy")*/

