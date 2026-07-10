const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.classList.add("scrolled");

}else{

header.classList.remove("scrolled");

}

});
const progress=document.getElementById("progress-bar");

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const current=(window.scrollY/total)*100;

progress.style.width=current+"%";

});
const image=document.querySelector(".image-box");

document.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/35;

const y=(window.innerHeight/2-e.clientY)/35;

image.style.transform=`rotateY(${x}deg) rotateX(${-y}deg)`;

});

document.querySelectorAll(".primary-btn,.secondary-btn").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="";

});

});

//======================
// Scroll To Top
//======================

const topBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="flex";

topBtn.style.alignItems="center";

topBtn.style.justifyContent="center";

}else{

topBtn.style.display="none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});
//============================
// Navbar Scroll Effect
//============================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

header.classList.add("sticky");

}else{

header.classList.remove("sticky");

}

});
document.querySelectorAll(".primary-btn").forEach(button=>{

button.addEventListener("mousemove",(e)=>{

const rect=button.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

button.style.transform=

`translate(

${(x-rect.width/2)/7}px,

${(y-rect.height/2)/7}px

)`;

});

button.addEventListener("mouseleave",()=>{

button.style.transform="";

});

});