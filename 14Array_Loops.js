
            // ......HIGH ORDER ARRAY LOOPS.....

// for of

// ["","",""]                strings inside Array
// [{},{},{}]                strings inside Array


let arr1=[1,2,3,4,5]
// for (const element/iterator of object) {                // here objects k alawa hum arrays or strings bhi lagaskte h sbhi k iteration hoskta h
// }
for (const i of arr1) {
     console.log(i);
     
}

const str="hello world!"
for (const i of str) {
    console.log(i);
    
}


             //  MAPS
 // maps has unique values and do not duplicate and in which order we enter vaalues are stay on that order alwayss..
  const map=new Map()
  map.set('IN',"India")
  map.set('PR',"Paris")
  map.set('SW',"SwitzerLand")
  map.set('SK',"South Korea")
  map.set('IN',"India")   // here india will not print again bcz of map ..

  console.log(map);
  


  

  for(const [key,value] of map){
       console.log(key,':-',value);
       
  }                  


             // ITERATION in Objects
const myObject={
     js:"javascript",
     cpp:"c++",
     rb:"Ruby"
}

// for (const [key,value] in myObject) {
//         console.log(key ,':-',value);              // not giving proper right output in objects by for of loop
//     }

//   so we use for in loop
for (const key in myObject) {
     console.log(key );          
 }


 for (const key in myObject) {
     console.log(myObject[key] );           // object value : yaha myobject key ki value dedega to hamare pass key bhi ajayegi aur object bhi.
 }


 for (const key in myObject) {
     console.log(`${key} Shortcut is for ${myObject[key]}` );          
 }
               

               // Checking that can we use FOR IN loop for Array??
const arr2=["phy","chem","math","eng"]
for (const key in arr2) {
     console.log(key);           //  In fOR IN loop it gives key as numbers(index) but by typing arr2[ke] we will get all keys with value ....... in FOR OF loop it gives value of keys in Array 
     
}

for (const key in arr2) {
     console.log(arr2[key]);         // by arr2[key] we get all its key with values
}

            // Checking  FOR IN loop for  MAP..??
const map1= new Map()
map1.set('DSA',"Data Structure Algorithm")
map1.set('CN',"Computer  Networks")
map1.set('DS',"Digital Systems")
map1.set('OS',"Operating Systems")

// console.log(map1);

for (const key in map1) {
         console.log(Key);            // it dont give any output BCOZ MAP is not Iterable
     }


         //  ....FOR EACH....
const colors=["green","white","PistaGreen","maroon","DustyBrown"]

// colors.forEach(  function name(params) {

     colors.forEach(  function (val2) {     // this function is callback so do not need to define name.....and bcz this function is running inside the array we can give any paramter name.... wo value parameter ki trh apne ap Value leke aayega jo marzi hum wo bol skte h val item etc
       console.log(val2);            //or parameter ki trh jo marzi hum wo krskte h
       

              //  The forEach() method of Array instances executes a provided function once for each array element.
} )                     
   
// Using Array Function

// colors.forEach(  name(par)=>{} )             // need to remove name       

colors.forEach(  (item)=>{
     console.log(item);
     
} )

   // We can also  declare function  before the forEach loop  and passon in forEach loop callback function....??

   function printme(itemm){          // here no need to remove name but in callback function there is need to remove name
         console.log(itemm);
         
   }
colors.forEach(printme);      // here refrence dena h execute nhi krna ese printme()     wo khid hi execute hojayegaaa  

colors.forEach( (itm,index,arr)=>{                 // we can also know index of array and the array with item(parameter)
     console.log(itm,index,arr);
     
} )

//     [{},{},{}]         

const myCoding=[
   {
     languageName: "Javascript",
     fileName : "js"
   },
   {
     languageName: "Java",
     fileName: "java"
   },
   {
     languageName: "python",
     fileName: "py"
   },
]
  
   myCoding.forEach( (item)=>{     // in every iteration we give name item to evry object and called it item

     console.log(item.languageName)                              // now we accessed objects in the array easilyy
    
     } )


           // ForEach don't return any value so we Use Filter Operation
          
                      //  ..FILTER..

 const myNums=[1,2,3,4,5,6,7,8,9,10]

// myNums.Filter( (num)=>num > 4 )              // in Filter there is Also need of CALLBACK Function
             
             // FILTER: whenever we use filter there is callback function jiske andr har value ko each access kiya jayegaa after that hume ek condition deni hogi phir jo jo value is condition ko satisfy krengi aur Truee Hogi  wo wo Values Return ki jayengi Warna return nhi hongiiii.... 

const newnums = myNums.filter( (num)=>num > 4 )       // in filter method we can store value to other var and   it returns the valuee
console.log(newnums);

     // trying to  implement same by Foreach

     const  newwnums=[]
myNums.forEach( (num) => {
     if( num> 4 ){
         newwnums.push(num)

     }
});
console.log(newwnums);



const books= [
     { title: 'Book One' , genre: ' Fiction', publish: 1981,
       edition : 2004  },
     { title: 'Book Two' , genre: 'Non - Fiction', publish: 2004,
       edition : 2008  },
     { title: 'Book Three' , genre: 'History', publish: 1999,
       edition : 2007  },
     { title: 'Book four' , genre: 'Non - Fiction ', publish: 1989,
       edition : 2010  },
     { title: 'Book five' , genre: 'Science ', publish: 2009,
     edition : 2014  },
     { title: 'Book Six' , genre: 'Fiction ', publish: 1995,
      edition : 2010 },
];

let userBooks = books.filter( (bk) => bk.genre === 'History'    )

userBooks = books.filter ( (bk)=>{
       return bk.publish >= 1995 && bk.genre === 'Fiction ' 
 } )

console.log(userBooks);



        //  ...MAP...
myNumbers=[4,9,7,2,5,8]

// const newNumbers = myNumbers.map( (n) => { return n+10} )
// console.log(newNumbers);

       //  ...Chaining
const newNumbers= myNumbers
                  .map( (n) =>  n * 10 )
                  .map( (n) => n+1 )
                  .filter( (n) => n >= 40 )

  console.log(newNumbers);



        //   ...REDUCE METHOD...   :  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce

const myNumbs=[1,2,3]

const newNumbs= myNumbs.reduce( function(acc, currval) {
     console.log( ` acc:$ ${acc} and currVal : ${currval}` );
     return acc + currval
},0 )

// const newNumbs= myNumbs.reduce( (accumulator,currentValue) => accumulator+currentValue , 3 )        // here 3 is initial value

console.log(newNumbs);


const shoppingCart=[
     {
          itemName: "js course",
          price: 2999
     },
     {
          itemName: "py course",
          price: 999
     },
     {
          itemName: "mobile dev course",
          price: 5999
     },
       {
          itemName: "Data Science course",
          price: 12999
     },
]
    // now add items in shopping Cart
    const TotalPrice = shoppingCart.reduce( (acc, item) => acc + item.price,0 )

  console.log(` Total Price : ${TotalPrice}`);
  
