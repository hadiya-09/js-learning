//            ....Immediately Invoked Function (IIFE)....

// function DB(){
//     console.log("DataBase Connected");
    
// }
// DB()


(function DB(){                  // called name IIFE function
    console.log("DataBase Connected");
    
} )  ()  ;   // semicolon is imp in this func        // IIFE is : kayi baar global scope ke pollution se problem hoti hai to uske pollution ko hatane k liye iIIFE use krte hai

((name)=>{                           // called unname IIFE of function               // only by argument without function name
    console.log(`  DataBase is Connected to ${name}`); 
}) ('Hadiyaa')                                                                      // passing parameter in immediately call
 


                                        //   js execution and call stack is theorital notes form so check from playelist on yt..