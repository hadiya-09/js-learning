      //...IF Statement
let age=19;
if(age>=18){
    console.log("you can vote!");
    
}else{
    console.log("cannot vote!");
}


const loggedIn=true;
if(loggedIn){
    console.log("yeahh babe");
}

const balance=1000;
if(balance>=2000)  console.log("You can come!");


// switch statement
const  month=2;
switch(month){
    case 1:     
           console.log("January");
           break;
    case 2:     
           console.log("february");
           break;
     case 3:     
           console.log("march");
           break;
     case 4:     
           console.log("april");
           break;  
     case 5:     
           console.log("may");
           break;   
     case 6:     
           console.log("June");
           break;
    default:
        console.log("wrong month");
        
}

//      Truthy and Falsyy  Valuess

const userEmail= " "

if(userEmail){
    console.log("got User email!");
} else{
    console.log("Don't have User email");
}

            //Falsy Values
               // false , 0, -0 ,BigInt 0n , "" ,null , undefined ,NaN

           // Truthy Values
              // "0","false", " " ,[],{}, function(){}

// if( userEmail.length===0){
//      console.log("Array is Empty");
// }


// const emptyObj = {}

// if(objecthandle.Keys(emptyObj).length===0){
//     console.log("Object is empty");
// }

//  ..Nullish coalescing Operator (??): null undefined

let val1;
// val1=5 ?? 10
val1 = null ?? 10
// val1 = undefined ?? 15


console.log(val1);

  // Ternary Operator 
// condition > true : false

const result = 100
result <= 50 ? console.log("bad"): console.log("good");

                //.....Loops.....
    //   For Loop
for (let i = 0; i < 10; i++) {
    console.log(i);
}



for(let i=1; i<=30;i++){
       console.log(`Table of ${i}`);
       
    for(let j = 1;j<=10;j++){
        console.log(` ${i} * ${j} = ${i*j}`);
        
  }
}

let myArray=["dsa,python,java,js,c"]
 for(let i = 0 ; i<=myArray.length ; i++){
    console.log(myArray[i]);
    
 }


 //     ...Break and Continuee...
   for(let i=1 ; i<= 20 ; i++){
      if(i==5){
        console.log("detected 5");
        break;                            // Break statement stops the whole loop at the break point( ye break lagane se us jgh par loop k bahar aajata h)..        
      }
      console.log(i);
      
   }

   //     continuee
   for(let i=1 ; i<= 10 ; i++){
    if(i==3){
      console.log("detected 3");
      continue                        // continue stops the loop for only one time only ( it skips loop for one time...but loop k outside nhi aata )
    }
    console.log(i);                    
 }
            

      //   ..While Loop..

    let i=0;
    while(i<=10){
        console.log("value is " +i);
        i=i+2;
    }



    let Arr= ["pak dramas","kdramas","Cdramas","turkishDramas"]
    let j =0

    while(j <= Arr.length){
        console.log(Arr[j]);
        j=j+1
    }

         //  .. Do While Loop..
    
  let score=10;
    do{
        console.log(` score : ${score}`);
        score++;
    } while( score <= 20);