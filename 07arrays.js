const myArr=[0,1,2,3,4];
myHeroes=["spiderman","ironman"];

const myArr2=new Array(1,2,3,4);
console.log(myArr);
console.log(myHeroes);
console.log(myArr2);

//    Array Methods

myArr.push(11);
console.log(myArr);
myHeroes.push("dr.strange");
console.log(myHeroes);
myHeroes.pop("ironman");
console.log(myHeroes);

myArr.unshift(9);                    // 9 array ke 0 index par add hojayegaa
console.log(myArr);

myArr.unshift(7);
console.log(myArr);

myArr.shift();                     // 0 idex se pop ki trh remove hojayega element but from 0 index
console.log(myArr);

myArr.shift();
console.log(myArr);

myArr.shift();
console.log(myArr);

myArr.shift();
console.log(myArr);

console.log(myHeroes.includes("captain America"));
console.log(myHeroes.includes("spiderman"));

console.log(myHeroes.indexOf(99));                   //indexOf gives the index of element if the element is incorrect it gives -1 as the output
console.log(myHeroes.indexOf("spiderman"));
console.log(myHeroes.indexOf("captainAmerica"));
console.log(myHeroes.indexOf("ironman"));

const newArr=myArr.join()    //join converts type of array into strings
console.log(myArr);
console.log(newArr);

console.log(typeof(myArr));
console.log(typeof(newArr));

    // Slice , Splice..
const myArray=new Array(9,8,7,6,5,4)

console.log("A",myArray);

const newArray1=myArray.slice(1,4);
console.log("Slice:", newArray1);      //in slice we get between index 1 to 4 elements onlyyy     yaha copy hoti hai aur splice m wo cu hojata h portin original array se
console.log("B",myArray);

const newArray2=myArray.splice(1,4);
console.log("Splice:",newArray2);     //in splice method the portion remove from original array from index 1 to 4..
console.log("C",myArray);


const normalLangs=["english","hindi","urdu","spanish","french"];
const programmingLangs=["c","c++","java","javascript","ruby","python"];
//  to merge these two arrays we can try this methods

//  normalLangs.push(programmingLangs);
//  console.log(normalLangs);    // this can't merge properly..

//  const langss=normalLangs.concat(programmingLangs);
//  console.log(langss);    // this works..

 const myLangs=[...normalLangs,...programmingLangs];
 console.log(myLangs);    // this works properly and spread better wayyy

 
    //....flat method : used to return new arrray of subarrays and concanated reverslyy..

const food=["biryani","korma","kadhai",["kabab","keema",["pulao","kadi"]]];   
const properArr=food.flat(Infinity);
console.log(properArr);

//    other more methods

console.log(Array.isArray("hadiya"));    // it checks that hadiya is array or not
console.log(Array.from("sahiba"));       // converts sahiba aur any other type in array
console.log(Array.from({name:"hadiya"}));   // intrestingg and importantt  


let score1=100;
let score2=200;
let score3=300;
console.log(Array.of(score1,score2,score3));   // converts these aur any others elements of anytype in array..





 
