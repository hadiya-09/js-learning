const accountId=1324
let accountEmail="abc@google.com"
var accountPassword="4321"
let accountState;
accountCity="bengluru"

//accountId =2   //not allowed bcz constant is constant

// now see if we change the values of these variables what happened...?

accountEmail="xyzz@gmail.com"
accountPassword="765334"
accountCity="aligarh"

//Always use let and const
console.log("accountId");
console.table([accountEmail,accountPassword,accountCity,accountState])


