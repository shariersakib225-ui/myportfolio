const dot = document.querySelector(".cursor-dot");
const circle = document.querySelector(".cursor-circle");

window.addEventListener("mousemove",(e)=>{

dot.style.left=e.clientX+"px";
dot.style.top=e.clientY+"px";

circle.animate({

left:e.clientX+"px",
top:e.clientY+"px"

},{

duration:300,
fill:"forwards"

});

});
const light=document.querySelector(".mouse-light");

window.addEventListener("mousemove",(e)=>{

light.animate({

left:e.clientX-220+"px",

top:e.clientY-220+"px"

},{

duration:400,

fill:"forwards"

});

});