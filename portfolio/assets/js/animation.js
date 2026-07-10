//=========================
// LENIS
//=========================

const lenis = new Lenis({

duration:1.3,

smoothWheel:true,

smoothTouch:false

});

function raf(time){

lenis.raf(time);

requestAnimationFrame(raf);

}

requestAnimationFrame(raf);

//=========================
// GSAP
//=========================

gsap.registerPlugin(ScrollTrigger);

// HERO TEXT

gsap.from(".hero-left>*",{

y:80,

opacity:0,

duration:1,

stagger:.15,

ease:"power3.out"

});

// HERO IMAGE

gsap.from(".image-box",{

scale:.8,

opacity:0,

duration:1.2,

delay:.3,

ease:"power3.out"

});

gsap.utils.toArray("section").forEach((section)=>{

gsap.from(section,{

opacity:0,

y:80,

duration:1,

scrollTrigger:{

trigger:section,

start:"top 85%"

}

});

});

document.querySelectorAll(".service-card,.project-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

card.style.transform=`

perspective(900px)

rotateY(${(x-rect.width/2)/18}deg)

rotateX(${-(y-rect.height/2)/18}deg)

translateY(-10px)

`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});
//=========================
// Skill Progress Animation
//=========================

const bars=document.querySelectorAll(".progress-bar");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.width=entry.target.dataset.width;

}

});

},{threshold:.5});

bars.forEach(bar=>observer.observe(bar));

//=========================
// Timeline Animation
//=========================

gsap.utils.toArray(".timeline-item").forEach(item=>{

gsap.from(item,{

opacity:0,

x:-80,

duration:1,

scrollTrigger:{

trigger:item,

start:"top 85%"

}

});

});
//============================
// Counter
//============================

document.querySelectorAll(".stat-card h2").forEach(counter=>{

const target=parseInt(counter.innerText);

let count=0;

const update=()=>{

count+=Math.ceil(target/60);

if(count>=target){

counter.innerText=target+"+";

}else{

counter.innerText=count+"+";

requestAnimationFrame(update);

}

};

update();

});