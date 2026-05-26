// This file is about Objects in Java Script

/**
 * What is a object?
 * An object is collection of properties(key : Value Pairs)
 * If the property is a function then it is called method
 * it is one of the data type
 * it is a unordered named collections(key : Value Pair)
 * 
 */

/**
 * Object creation forms
 * Literal form
 * constructor form
 * Object creation
 * using classes
 */

/**
 * General Rules
 * Object is mutable
 * for in loop can be ised to iterate over an object
 * it has a prototype
 */

/**
 * Use case in Automation testing
 * To store test data
 * 
*/

// Literal form

let obj = {
    name: "Sai MOhan Reddy",//value is string 
    age : 25,//value is number
    isMarried :false // value is boolean

}
console.log(obj.name)
console.log(typeof obj)
//Object creation using constructor fuction
function Person(name,age,isMarried){
    this.name = name
    this.age = age
    this.isMarried = isMarried
    return `Hi I am ${this.name} `
}
let conObj = new Person("Mohan Reddy")
console.log(conObj)

/**
 * Properties of Object
 * name of the key is like a name of variable or function
 * If you need any special char or space you need to use quotes
*/
let testRunner = 'local';
let machineID = "asderf";
let envFile = "test_config"
let reportData = {
    tesID : 12345,
    status : "Pass",
    "Pass/Fail Flag": "Pass",// if prperty key have special char we can use ' or ""
    totalTest : 100,
    totalPass : 80,
    passRate : function (){
        return (this.totalPass/this.totalTest)*100
    },
    runDate : new Date(),
    runner : testRunner,
    macId : machineID ? machineID :'unknown',
    [envFile]:{
        env : 'test',
        url :'www.login.com'
    },
    scope :["Smoke","Regression","End to End"],

}
console.log(reportData)
console.log(reportData.passRate())//Access usind Dot operator
console.log(typeof reportData["Pass/Fail Flag"])
console.log(reportData['tesID'])//Acess using string 
/**
 * There is method to check the all the key of the object
 * Object.keys(objName)
 * 
 * There is another method to check all the values of the object
 * Object.values(objeName)
 */
console.log(Object.keys(reportData))// Built in method
console.log(Object.values(reportData))
console.log(reportData.scope[0])

let reportDt = {
    status:"Pass",
    scope:["Smoke",'e2e','reg'],
    previousRun:{
        status:"Fail",
        runID : 6789,
    }
}

reportDt.status = "Fail",
reportDt.previousRun.status = "Pass"
console.log(reportDt)

let obj1 = {
    a:1,
    b:2,
    c:3,
};
let obj2 = {
    d:4,
    e:5,
    f:6,
}

// Merging Objects
Object.assign(obj1,obj2)
console.log(obj1)

let obj3 = {
    ...obj1,
    ...obj2
}
console.log(obj3)

//Iteration over the object

for (let key in obj3){
    console.log(obj3[key])
}

//JSON.stringify
for (let key in reportData){
    console.log(`The Key:${key}, and the value :${JSON.stringify(reportData[key])}`)
}



