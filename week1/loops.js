
//To iterate over a collection
//to do particular elements for a collection
// do someting with all elements

/**
 * loop should end
 * if you initiate a variable inside a loop
 * 
 */

/** Different types of Loop
 * Standard for loop
 * while 
 * for each
 * do while
 * for in
 * for of -> iterate over array
 */

//Standard for loop
for (let i = 0;i<=5;i++){
    let count = 4;
    console.log(i,count)

}

//Standard for loop in array(Advanced use case)
let arr = ["Mohan",10,"Orange",35,"Sai",30]
let sum1 = 0;
for(let i=0;i<arr.length;i++){
    
    /*if(typeof arr[i]==='number'){
        sum1 +=arr[i]

    }*/
   if (typeof arr[i]==='string') continue
   sum1 +=arr[i]
    
}
console.log(sum1)

let windows = ['Google',"Amazon","Youtube"]
for(let i = 0;i < windows.length;i++){
    if(windows[i]==='Amazon'){
        console.log(`It's a Amazon Window `)
        break;
    }
}

//For Each Method (by definition it's a method)

let names = ["Mohan Reddy","Bhavan Reddy","Ujwala Reddy","Hima Reddy"]

names.forEach((ele) => {
    console.log(ele)
    
});

/**
 * When to use while loop : Until condition is meet
 * 
 * 
 */

let count = 1
while (true){
    console.log(count)
    if (count === 5) break
    count++
}

let obj = {
    a : "Sai Mohan",
    b : "Bhavan Reddy",
    c : "Yarram"
}

//for in loop(it's for objects)
for(let key in obj){
    console.log(obj[key])
}
//for of loop (it's for array)

for(let ele of names){
    console.log(ele)
}