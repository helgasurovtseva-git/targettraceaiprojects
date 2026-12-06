document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".site-header nav");
toggle?.addEventListener("click",()=>nav?.classList.toggle("open"));
