let main = document.querySelector('#main')
let cursor = document.querySelector('.cursor')

main.addEventListener("mousemove",function(dets){         // dets is details here of cursor movemnt
    cursor.style.left = dets.x+"px"
    cursor.style.top = dets.y+"px"                  // left and top use bcz of absolute position of cursor..

})