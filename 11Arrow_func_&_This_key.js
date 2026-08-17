const User={
    Username:"Lia",
    price:"30000",
    WelcomeMessage: function(){
        console.log(` ${this.Username} , Welcomee to Website`);        // whenever we refer current context we use THIS keywordd
        console.log(this);                    //                          it prints or tell about current context
        
    }
}
User.WelcomeMessage()
User.Username="sammy"                                                 //here we change the username socontext is bcz we refer current context by This keyword 
User.WelcomeMessage()
console.log(this);


function chai(){
    let myName="hadiyaa"
    // console.log(this);
    console.log(this.myName);             // cannnot access and gives undefined in output this keyword in function
    
}
chai()

// const chai= function (){
//     let myName="hadiyaa"
//     // console.log(this);
//     console.log(this.myName);             // cannnot access and gives undefined in output this keyword n function
    
// }
// chai()


//   ......ARROW FUNCTIONS ....

const engg=  ()=>{
    let branch="software Engg"
    console.log(branch);             
}
engg()
                //  IMPLICIT RETURN : there is need of return keyword coz curly brscrd takes place here
// Arrow Function is like          ()=>{}
    const addFive=(n1,n2)=>{             // curly braces use hua to return keyword likhna hi padegaa
        return n1+n2
    }
 console.log(addFive(5,4));
 
 // IxPLICIT RETURN  in arrow function : in this we dont have need of return and do not need use of paranthesis.
  const square=(num)=>  num*num                   
  console.log((square(5)));
  

const cube=(num)=>  num*num*num

  // is there is use of paranthesis so  no need of return keyword ..

console.log((cube(3)));