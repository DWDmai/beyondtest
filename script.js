// Mobile nav
const navToggle=document.querySelector(".nav-toggle");
const nav=document.getElementById("main-nav");
if(navToggle && nav){
 navToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded",String(open));
 });
 nav.querySelectorAll("a").forEach(l=>l.addEventListener("click",()=>{
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded","false");
 }));
}
