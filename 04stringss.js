const name = "olly"
const Counttt= 44

//console.log( name + counttt +"valuee")         it is old..
//use STRING INTERPULATION to print like this....it is the newer form
console.log(`name is ${name} and countt is ${Counttt}`);

const movieName= new String("Titanic");   //declaration of string's second method
console.log(movieName);
console.log(movieName[0]);
console.log(movieName.toUpperCase());
console.log(movieName.charAt(3));
console.log(movieName.indexOf('a'));

const newString= movieName.substring(6,4); // here we divided it in substring and starts from 0.
console.log(newString);

const anotherString=movieName.slice(-6,4);// here it starts from reverse(back)  if we use -ve sign 
console.log(anotherString);

const newStr1 = "     hadiya     ";
console.log(newStr1);
console.log(newStr1.trim());    // this trim method removes extra space or whitespaces from string

const url="https://mycode.com/my%20code"; 
console.log(url.replace('%20','-'));  // this  replaces the part of string...
console.log(url.includes('code'));    //it can answer the questions like ( code is avaolable in string ) if it is available it gives true valuee otherwise false..
console.log(url.includes('program'));

const myFaculaty="faculaty of-engeeniring-AMU"
console.log(myFaculaty.split(' '));   
console.log(myFaculaty.split('-'));    // split method splits the string on the basis of seperator like space or '-' 



