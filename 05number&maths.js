const score=400;
const balance= new Number(500);

console.log(score);
console.log(balance);

console.log(balance.toString().length);

const otherNumber=123.456
console.log(otherNumber.toPrecision(4));     
console.log(otherNumber.toPrecision(2));
console.log(otherNumber.toPrecision(5));

const lakhs=10000000
console.log(lakhs.toLocaleString());
console.log(lakhs.toLocaleString('en-IN'));

const roll=129877
console.log(roll.toExponential(3));

//    .......MATHS........
console.log(Math);
console.log(Math.abs(-4));    // absolute math turns negative value into positive..
console.log(Math.round(3.8)); // rounds off the value of decimal numbers
console.log(Math.ceil(5.8));  //it rounds off the value to the upper number
console.log(Math.floor(5.8)); //it round offs the value near lower
console.log(Math.min(3, 5,1,2));
console.log(Math.max(3, 5,1,2));

console.log(Math.random());   //here we get any random valuee between 0 and 1  
console.log(Math.random()*10); //when we multiply any random decimal value by 10 then the decimal shifts right side and make it between 0 to 10  
console.log((Math.random()*10)+1);  //by add one its shift between 1 to 10

// in other cases we have to define min and max of the numbers 

const Min = 10;
const Max = 20; 

console.log(Math.floor(Math.random()*(Max-Min+1))+Min) ;  // by math.floor we get round nearest below value value ...and use max-min to get the number between which the random value come...after that add one to avoid zero value.. and add min value again to  avoid previous long decimal valuee
    