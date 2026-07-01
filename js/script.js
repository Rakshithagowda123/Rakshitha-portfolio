/* ===========================================
   CURSOR GLOW EFFECT
=========================================== */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    if(cursor){

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    }

});

/* ===========================================
   TYPING EFFECT
=========================================== */

const words = [

    "Computer Science Engineer",
    "Full Stack Developer",
    "React Developer",
    "Software Engineer",
    "Frontend Developer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    if(!typing) return;

    let current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;
        }

    }else{

        typing.textContent = current.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,deleting?50:100);

}

typeEffect();

/* ===========================================
   SCROLL REVEAL
=========================================== */

const reveals = document.querySelectorAll(

".card,.project-card,.why-card,.skill,.timeline-content,.project-item,.certificate-card,.achievement-card,.soft-card,.tool-card,.contact-card"

);

window.addEventListener("scroll", reveal);

function reveal(){

    reveals.forEach(item=>{

        const top = item.getBoundingClientRect().top;

        const height = window.innerHeight;

        if(top < height-100){

            item.style.opacity="1";
            item.style.transform="translateY(0px)";

        }

    });

}

/* ===========================================
   INITIAL STYLE
=========================================== */

reveals.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(80px)";

    item.style.transition=".8s ease";

});

/* ===========================================
   NAVBAR ACTIVE
=========================================== */

const links = document.querySelectorAll("nav a");

links.forEach(link=>{

    link.addEventListener("click",()=>{

        links.forEach(nav=>{

            nav.classList.remove("active");

        });

        link.classList.add("active");

    });

});

/* ===========================================
   SMOOTH SCROLL
=========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});

/* ===========================================
   BUTTON RIPPLE EFFECT
=========================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button=>{

button.addEventListener("mousemove",(e)=>{

const x=e.offsetX;
const y=e.offsetY;

button.style.setProperty("--x",x+"px");
button.style.setProperty("--y",y+"px");

});

});

/* ===========================================
   FLOATING CARDS
=========================================== */

const cards=document.querySelectorAll(

".card,.project-card,.certificate-card,.achievement-card,.tool-card,.soft-card"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

const rotateX=(y-rect.height/2)/18;

const rotateY=(rect.width/2-x)/18;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.04)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});

/* ===========================================
   NUMBER COUNTER
=========================================== */

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const update=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const increment=target/100;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(update,20);

}else{

counter.innerText=target;

}

};

update();

});

/* ===========================================
   PAGE LOADER
=========================================== */

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/* ===========================================
   SCROLL TO TOP
=========================================== */

const topButton=document.createElement("button");

topButton.innerHTML="↑";

topButton.className="top-btn";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/* ===========================================
   END
=========================================== */