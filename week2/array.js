
/**
 * Literal form of Array - []
 * 
 * typeof an array is object
 * 
 * Array is mutable
 * 
 * Array is a ordered collection[by  index value]
 * 
 * standard fot, for each() and for of loop
 * 
*/

let str = "Hello"

let arr = [2,4,5,2]

console.log(str.toUpperCase())
console.log(str)

console.log(arr.push(6))
console.log(arr)

// Array Creation
let fruits = ["Apple","Banana","Orange"]
// Constructor Function
let tractorBrands = Array("Mahindra","Massey")
// Object Creation
let fruits1 = new Array("Grapes","Sapota")

console.log(fruits,tractorBrands,fruits1)

console.log(typeof fruits,typeof tractorBrands, typeof fruits1)
console.log(fruits.constructor)

/**
 * Adding Elements to Array
 * 
 * Assignment operator
 * Using .push() method
*/
// Assignment method
fruits[3] = "Mango"
console.log(fruits.length)

// Push() Method
fruits.push("Water Melon")
console.log(fruits)

/**
 * Length Property
 * 
 * length property returns total index + 1,
 * 
 * length property can be set manually
 * 
*/

let arr2 = []
arr2[4] = "Kiwi"
console.log(arr2.length)
console.log(arr2)
// Easy way to combine two arrays
let fruits3 = [...fruits,...fruits1]
console.log(fruits3)

// map method

let givenArr =["123","25","566","122"]
console.log(givenArr)

let modifiedArr=givenArr.map(ele =>+(ele))
console.log(modifiedArr)

//Filter Method
let filterArr=modifiedArr.filter(ele => ele%2)
console.log(filterArr)
