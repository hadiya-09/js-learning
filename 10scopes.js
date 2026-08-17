//closuree

//nested scope
function one(){
    const username="hadiyaaa"

    function two(){
        const stream="cs"
        console.log(username);
    }
    // console.log(stream);
    two()
}
one()



addone(2)        // if we put  function  call upside the normal function it executes

function addone(num){
    //  num+1;
     console.log(num+1);
     
}
// addone(2)



// addtwo(5)                         // if we put function call of expresion or variable which hold function it dont execute ... this is also called hoisting in js which is detaled laterrrr

const addtwo=function (number){               // a variable can hold function is also called expression..
    // number+2
    console.log(number+2);
}
// addtwo(5)