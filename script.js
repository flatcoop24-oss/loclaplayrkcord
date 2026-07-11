
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('on');
  });
},{threshold:.16});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const menuBtn=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
menuBtn.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',open);
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

window.addEventListener('scroll',()=>{
  const header=document.querySelector('.site-header');
  header.style.background=window.scrollY>60?'rgba(16,16,13,.9)':'rgba(16,16,13,.72)';
});
