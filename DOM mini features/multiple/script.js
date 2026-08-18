let elems = document.querySelectorAll(".elem");

elems.forEach(function(elem){
  let img = elem.querySelector("img");

  elem.addEventListener("mouseenter", function(){
    img.style.opacity = 1;
  });

  elem.addEventListener("mouseleave", function(){
    img.style.opacity = 0;
  });

  elem.addEventListener("mousemove", function(e){
    img.style.left = e.clientX + "px";
    img.style.top = e.clientY + "px";
  });
});
