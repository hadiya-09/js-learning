console.log("xyzz")
let name= "zendaya"
let age=18
let isLoggedIn= false

//number => 2 to power 53
//bigInt 
//string=>""
//null => standalone value
//undefined =>
//symbol=> unique
//object

console.log(typeof isLoggedIn);
console.log(typeof name);
console.log(typeof age );
console.log(typeof undefined);

// Going to convert string:name in number

let valuee=Number(name)
console.log(typeof valuee)  // type is changed from string to nmber
console.log(valuee) //it give NaN bcz  the data type is converted but it gives  NaN bcz a string never can be a number

//going to convert number: age   in string

let newAgeValue=String(age)
console.log(typeof newAgeValue)
console.log(newAgeValue)

// ......OPERATIONS.......

let myNumber = 9
let negmyNumber=-myNumber
console.log("negmyNumber is :"+negmyNumber)
//
let str1="hello"
let str2="  World"

let str3= str1 + str2
console.log("str3 is "+ str3)
//
console.log("2"+"4")
console.log("2"+ 4 + 2) // here we start by string "2" so it make all string
console.log( 4 + 2 + "4")// here the number can add bcz the string is in last so after the addition the string also add to it like 2+4=6 and 4 which is 64
//
let count=100
count++;
console.log("count is " + count)
++count;
console.log("count is " +count)

//       ......COMPARISION OPERATIONS........
console.log(null<=0) //here null represented as 0 bcz js converted null into number (0).
console.log(null==0) //null is not considered equal to 0.
console.log(null>=0)//here null represented as 0 bcz js converted null into number (0).

console.log(undefined<=0)
console.log(undefined==0)
console.log(undefined>=0)//they give false value bcz u know undefineed is not equal,great or less then 0. 

//There are 2 things first is comparision check and other is equality check..

// ===    :Here triple equal check stricly value with their DATA TYPE.
// ==     :It just chheck value.

// For Example below we compare string and number...
console.log("2"==2) //It checks only value and give output as true.
console.log("2"===2)//It checks value and as well as its Data type which is not equal so it gives False.

// we have to avoid these type of comparision bcz they make confusion...
