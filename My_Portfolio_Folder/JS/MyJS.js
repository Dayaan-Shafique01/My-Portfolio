// Navigation active link handling, mobile toggle, slider, reveal animations
document.addEventListener('DOMContentLoaded', function(){
    // Active Links switching (on click and scroll) 
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link=>{
        link.addEventListener('click', function(e){
            links.forEach(l=>l.classList.remove('active'));
            this.classList.add('active');
            // console moble nav if open 
            document.body.classList.remove('nav-open');
        });
    });

// Mobile Toogle 
const navtoogle = document.querySelector('.nav-toogle');
navtoogle.addEventListener('click', ()=> document.body.classList.toggle('nav-open'));

// Slider 
const slides = document.querySelectorAll('.hero .slide');
const next = document.querySelector('.slider-next');
const prev = document.querySelector('.slider-prev');
const dotswrap = document.querySelector('.slider-dots');

let index = 0;
function show(i){
    slides.forEach((s,si) => s.classList.toggle('active', si===i));
    [...dotswrap.children].forEach((d,di)=> d.classList.toggle('active', di===i));
    index = i;
}

// create dots 
slides.forEach((_,i) => {
    const btn = document.createElement('button');
    btn.setAttribute('aria-label', 'Go to slide' + (i+1));
    if(i===0) btn.classList.add('active');
    btn.addEventListener('click', ()=> show(i));
    dotswrap.appendChild(btn);
});
next.addEventListener('click', ()=> show((index+1)%slides.length));
prev.addEventListener('click', ()=> show((index-1+slides.length)%slides.length));

// Auto Advanced 
let auto = setInterval(()=> show((index+1)%slides.length), 5000);
// Pause On Hover 
document.querySelector('.hero-slider').addEventListener('mouseenter', ()=> clearInterval(auto));
document.querySelector('.hero-slider').addEventListener('mouseleave', ()=> auto = setInterval(()=> show((index+1)%slides.length), 5000));

// Simple Reveal On Scroll 
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('visible');
    });

}, {threshold:0.12});
document.querySelectorAll('.card').forEach(el => observer.observe(el));
});