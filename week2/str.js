
let str = 'Hello World'

console.log(str.charAt(8))
console.log(str.length)

let str1 = "Mohan Reddy";//Double quote
let str2 = 'Sai Reddy';// single quote
let str3 = `Bhavana Reddy`;//Template literal

let str4 = String("Mohan Reddy Yarram")// Object

//Templet Literal
let startDate = '2026-11-5'
let endDate = "2026-12-31";
let accNum = 123456

let emailSub = `ABC Bank Statement from ${startDate} to ${endDate} for ${accNum}`
console.log(emailSub)

// String Comparision
/**
 * full match
 * partial match
 *  -includes() -> helps to check the requested values 
 *  -startsWith()
 *  -endsWith() 
 * All these methods will return boolen
 */

let fileName = "invoice_123.pdf"
console.log(fileName.includes("_123"))//Here it should have to validate all the values
//Full Match
if(fileName === "invoice_123.pdf"){
    console.log("The file names is correct and matched")

}else{
    console.log("The filename is mismatched")
}
//trim method is used to trim the spaces in the string

//Partial Comparision
if(fileName.startsWith("i")){
    console.log("It's starting with i")
}
if(fileName.endsWith(".pdf")){
    console.log("It is a pdf file")
}else {
    console.log("The invoice is not in th form of pdf")
}

// String Extraction 
let dt = "2026-05-25";
console.log(dt.slice(2))
console.log(dt.slice(0,4))
console.log(dt.split(0))

//Replace and replace all
let query_template = `SELECT * FROM {{table_name}}`

let modified=fileName.replace(".pdf","")
console.log(modified)

let textFile = fileName.replace("pdf","txt")
console.log(textFile)

let new_query_template = query_template.replace("{{table_name}}","Account")
console.log(new_query_template)

newDate = dt.replaceAll("-","")
//other form 

console.log(newDate)
console.log(dt.split("05-"))
console.log(str.split("H")[1])
console.log(fileName.split(".")[0])


//IndexOf()method
let app = 'Application # {12345} submitted';

let startPosition = app.indexOf("{");
let endPosition = app.indexOf("}");

let appId = app.slice(startPosition+1,endPosition)
console.log(`The Application Id is ${appId}`)

//Use of Blackslash in Strings
/**
 * Escape Character
 * 
 * when the interpeter sees the blackslach it will goes to the next letter
 * 
 */

console.log('It\'s Mohan Reddy\'s House')
