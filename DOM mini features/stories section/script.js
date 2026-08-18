var arr = [
    {dp:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bW9kZWx8ZW58MHx8MHx8fDA%3D", 
    story: "https://images.unsplash.com/photo-1583813611092-d9158078a457?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdpcmwlMjBpbiUyMG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D"},
    {dp:"https://plus.unsplash.com/premium_photo-1672239496290-5061cfee7ebb?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
     story:"https://plus.unsplash.com/premium_photo-1672239496024-1383b383c2a2?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    {dp:"https://plus.unsplash.com/premium_photo-1668485966810-cbd0f685f58f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdpcmx8ZW58MHx8MHx8fDA%3D",
     story:"https://images.unsplash.com/photo-1597781192082-f85bf9db5981?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2lybCUyMHdpdGglMjBib29rfGVufDB8fDB8fHww"},
    {dp:"https://plus.unsplash.com/premium_photo-1673757121102-0ca51260861f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG1vZGVsfGVufDB8fDB8fHww",
    story:"https://images.unsplash.com/photo-1612874470096-d93a610de87b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHdvbWVuJTIwaW4lMjBicm93biUyMGhhaXJzfGVufDB8fDB8fHww"},
    {dp:"https://media.istockphoto.com/id/1200237830/photo/fashion-portrait-of-young-man.webp?a=1&s=612x612&w=0&k=20&c=5h2fmmYXgHNhXCoh81fEZSY9agyZqZ9MJ1s9TQpvTBk=",
    story:"https://images.unsplash.com/photo-1496346236646-50e985b31ea4?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    {dp:"https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzB8fG1vZGVsfGVufDB8fDB8fHww",
    story:"https://images.unsplash.com/photo-1588182390487-90f903cb8d51?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
    
]
var stories = document.querySelector("#stories")
var clutter = " "
arr.forEach(function(e,idx){       // here e is element and idx is index
clutter+= ` <div class="story"><img id="${idx}" src="${e.dp}" alt=""></div> `
})
stories.innerHTML= clutter
stories.addEventListener("click",function(dets){
   document.querySelector("#fullscreen").style.display="block"
   document.querySelector("#fullscreen").style.backgroundImage = `url(${arr[dets.target.id].story})`
    
   setTimeout(function(){
      document.querySelector("#fullscreen").style.display="none"
   },3000)
});
