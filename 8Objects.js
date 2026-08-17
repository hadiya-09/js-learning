//singleton : ek hi object apni trh ka constructor se banta h....aur jb bhi hum literlaas ki trh declare krte hai to nhi banta ye
//object.create      isi m  constructor k through  singleton banta h 


//  ..object Literlas..
const mySym= Symbol("key1");

const jsUser={
    name:"hadiya",
    age:"18",
    email:"hadiya9@gmail",
    "class":"1st year"  ,          // to access by 2nd method
  //  mySym :"mykey1"                 // redeclare symbol here again in objects ... it gives output right but with data type string

    [mySym]:"mykey1"       // this return right output with right datatype symbol

}
  // accesing objects
  // 1st method  :
console.log(jsUser.email);
 //2nd method :
console.log(jsUser["age"]);
//     console.log(jsUser.mySym);  // this return right output but the datatype is not symbol..its string
console.log(jsUser[mySym]);

jsUser.email="hadiya123@gmail.com";         //we can change any Object value 
// Object.freeze(jsUser);                     // by freeze method we can freeze the object js user or any other object by which we cannot change the value aftre freeze
jsUser.email="hadiya012@gmail.com";
console.log(jsUser.email);

 // FUNCTION IN OBJECTS
 jsUser.greeting=function(){       // we can easily use function in js like variables
    console.log("Hello js user!");
 }
 jsUser.greetingtwo=function(){
    console.log(`Hello js user, ${this.name}`);    // here by this keyword whenever we have to refrence same object 
 }

//  console.log(jsUser.greeting);
 console.log(jsUser.greeting());
 console.log(jsUser.greetingtwo());

 // ........PRACTICE QUES FOR PART 1.....
    //  Create an object called idCard with your:
    // - name
    // - age
    // - favLanguage
    // - dream (e.g., "Web Developer", "Data Scientist")
    // - method: introduction() → prints a custom line like:
    //   "Hi, I'm Hadiya and I dream of becoming a Data Scientist!"


 
  const idCard={
   name:"hadiya",
   age:"18",
   favlanguage:"javaScript",
   dream:" Webdeveloper"     
  }
  idCard.myIntro=function(){
    console.log(` Hi i am ${this.name} and i dream of becoming a ${this.dream} `);
  }
  console.log(idCard. myIntro());
  

            //  ....SINGLETON OBJECT...
    
// const tinderUser= Object()        //declaration of singleton object
  const tinderUser={
        name:"rachel",
        id:"rach123",
        isloggedin:false
  }
  console.log(tinderUser);        
  
  const regularUser={
    username:"jena233",
    isLogged:true,
    name:{
        nickname:"jenn",
        fullName:{
            firstName:"jenna",
            lastName:"ortega"
        }
    }
  }

  console.log(regularUser.name.fullName.firstName);
  
// merging the two or more objectss

const obj1={
    1:"a",
    2:"b",
}

const obj2={
    3:"a",
    4:"b",
}

const obj3={
    5:"a",
    6:"b",
}

//const obj4=Object.assign(obj1,obj2,obj3);   //1st method for merge objects
// console.log(obj4);

const obj4 = { ...obj1, ...obj2, ...obj3  }   
console.log(obj4);

// we can use array of objects to handle large numbers

const users=[
    {
        id:1,
        email: "h@gmail"
    },
    {
        id:2,
        email:"f@gmail"  
    },
    {
        id:3,
        email:"q@gmail"
    }
]

console.log( users[1].email )  // wee can access 1st index aur can access whole array by loop etc..

// we can access only all keys or values of any object.
console.log(tinderUser);
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

// De-structure in objects..
const course={
  coursename:"Js",
  price:"999",
  courseinstructure:"hitesh"
}
//  course.courseinstructure

 const {courseinstructure : instructure}=course         // here destructure takes place 
 console.log(instructure);
 
//Json API 
   //jSON API is looking like this object os js and all the api's of json are in js language

// { 
//   "name":"reem",
//   "class":"2nd year",
//   "rollno:":"32"
// }

// [
//   {},
//   {},                  //or like this//
//   {}
// ]