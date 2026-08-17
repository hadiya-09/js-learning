//          1. Data Types and Type Conversion

// Problem 1 : Convert a string "123" into a number and add 10 to it.

let str1="123"
let newstr1= (Number (str1))
console.log(typeof str1)
console.log(typeof newstr1)
console.log(str1+10)
console.log(newstr1+10)




// Problem 2 : Convert the number 45 into a string and concatenate it with " is great".

let num = 45
let numStr = (String(num))
console.log(numStr + "  is great")

// Problem 3 : Check if the type of true is a boolean using typeof.

let  bool= true
console.log(typeof bool)

//              2. Comparisons

// Problem 1 : Check if 15 is greater than or equal to 10.

let myNumber= 15
console.log(myNumber>=10)

// Problem 2 :  Compare "5" with 5 using == and ===. What’s the difference?

console.log("5"==5)
console.log("5"===5)

// Problem 3 : Test if undefined is equal to null

console.log(undefined==null)
console.log(undefined===null)

//             3. Variables and Constants

//  EXAMPLE......preincrement
let x = 5;
let y = ++x;
console.log(x, y);
//  EXAMPLE......postincrement
let a = 5;
let b = a++;
console.log(a, b);  //see the diffrence in them pre and post..


//                  5. Mini Challenges

//  Write a program to Swap the values of two variables without using a third variable.

let a1 =20
let a2 = 40
a1=a1+a2
a2=a1-a2
a1=a1-a2
console.log("Swapped numbers : " +a1,a2)

// by array...
 //[a1,a2]=[a2,a1]
//console.log(a1,a2)

//   Check if a given number is positive, negative, or zero.
// 
let numb=4
if(numb>=0){
    console.log(numb +"is a positive number")
}else if(numb==0){
    console.log(numb +"is a zero")
}else if(numb<=0){
    console.log(numb +"is a negative number")
}


//          Calculate the area of a circle given its radius

let radius=7
let area = radius*radius
console.log(area)


 





