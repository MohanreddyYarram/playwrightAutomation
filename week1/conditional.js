
/**
 * Conditional 
 * if and switch
*/

/**
 * if(condition){
 * }=> this can be used for random pop up or random things
*/
let popupExist = true

if (popupExist){
    console.log("Perform click action")

}

let data = 34
if (!data) throw Error("No valid data provided")

/**
 * if(condition){
 * }else{
 * 
 * }
*/
let file = "isExist"

if(file === '2isExist'){
    console.log("File is  exisited or open the file")

}else {
    console.log("File doesn't exist")
}



/**
 * if(condition){
 * 
 * }else if(condition2){
 * 
 * }else if(condition2){
 * 
 * }else{
 * 
 * }
*/
let err = 'error'

if(err === 'error'){
    console.log('>> Retry...')
}else if (err === 'AssertionError'){
    console.log('>> Fail the test')
}else {
    console.log(' print error message')
}

for (let i = 0; i<=10;i++){
    if (i == 5){
        console.log("it's a mid of the series")

    }
    console.log(i);

}

// Switch cases
/**
 * switch (expression){
 * case label_1:
 *    stat1
 *    break;
 * case label_2:
 *    stat2
 *    break;
 * case label_3:
 *     stat3
 *     break;
 * default :
 *     stat4
 * 
 * }
*/

let brow = 'chrome';

switch (brow){
    case 'chrome':
        console.log("It's a chrome browser")
        break;
    case "edge":
        console.log("It's a edge browser")
        break;
    default :
        console.log("No valid browser is provided")
}
