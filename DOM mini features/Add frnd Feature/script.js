let statusss = document.querySelector("h5")
let btn = document.querySelector("#add")
let check=0

btn.addEventListener("click",function(){
 if(check==0){
      statusss.innerHTML="Friends"
      statusss.style.color= "green"
      btn.innerHTML="Remove Friend"
      check = 1    
 }else{
    statusss.innerHTML="Stranger"
    statusss.style.color="red"
    btn.innerHTML="Add Friend"

    check = 0
 }
 

})


