// function addnums(num1,num2){      // these num 1 num 2 are arguments
//       console.log(num1+num2);
// }

// const result= addnums(3,5);     // here 3 and 5 are arguments
        
               // output is 8 buttt /
// when we store value of result it give undefined bcz in that function result or value does'nt return


function addnums(num1,num2){     
        //   let result = num1+num2;
       //   console.log("hadiyaa");
      //   return result;
  // one more way method:
     return num1 + num2;
}
const result= addnums(3,5);    
        console.log(result);
        


function loginMessage(username){
    if(!username){
        console.log("plesae enter your username");
        return;
    }
    return ` ${username}, just logged in`
}
// console.log(loginMessage("hadiya"));
 
console.log(loginMessage());      // if we dont give anyarguments   it gives undefinedd...so we add if statement in function

    // ..rest Operator.. 
// function calculateCartPrice(num1){/
    function calculateCartPrice(...num1){              //the rest operator is used in arrays like spread operatorrr...
                   
     return num1;
}                                                      // in ecommerce websites we have to calculate all the prices in the cart so we use rest operator (...num)   we can use argument with multiple arguments
// console.log(calculateCartPrice(250));
console.log(calculateCartPrice(250,500,999,324,50));    //it gives output in array   



function bill(val1,val2,...nums){                        
                   
    return nums;
}                                                      
console.log(calculateCartPrice(50,33,99,112));           // here the output is 99 112 in array bcz the first two values go to val1 val2 and remainings goes to array nums.....

// passing objects in functions 
const myUser={                     
     username:"tuba",                            
     password:"tub23"
}
function objecthandle(anyobject){
      console.log(`the username is ${anyobject.username} and the password is ${anyobject.password}`);
}
objecthandle(myUser);
// objecthandle({
//     username:"ciao99",         // we can also arguments like this 
//     password:"898907"
// });

              //   ...passing arrays in functions
const myArr=[2,3,5,7]
function arraysHandle(anyarray){
   return anyarray[1];
    
}
console.log(arraysHandle(myArr));
