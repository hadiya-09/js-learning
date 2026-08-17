const myDate= new Date();
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toTimeString());
console.log(myDate.toLocaleString());
console.log(myDate.toISOString());
console.log(myDate.setUTCHours());

const createdDate=new Date(2005,6,7,7,30); 


const creatDate=new Date("2006-11-04");   //thisis (dd-mm-yyyy) standard
console.log(createdDate.toLocaleString());

let myTimeStamp=Date.now();
console.log(myTimeStamp);     //it is in milliseconds

let newDate= new Date()
console.log(newDate);
console.log(newDate.getMonth());
console.log(newDate.getMonth()+1);
console.log(newDate.getDay());

newDate.toLocaleDateString('default',{
    weekday:"long",
}
)
                    
            // Date and Time is the complex and wide topic so study it seperatolyyyy baad me
            






