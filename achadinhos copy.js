    const slides = document.querySelector(".slides");
    const slide = document.querySelectorAll(".slide");

    const dotsContainer = document.querySelector(".dots");

    let index = 0;

    slide.forEach((_, i) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");

        if(i === 0) dot.classList.add("active");

        dot.addEventListener("click", () => {
            index = i;
            updateSlider();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".dot");

    function updateSlider(){
        slides.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");
    }

    document.querySelector(".next").onclick = () => {
        index++;

        if(index >= slide.length){
            index = 0;
        }

        updateSlider();
    };

    document.querySelector(".prev").onclick = () => {
        index--;

        if(index < 0){
            index = slide.length - 1;
        }

        updateSlider();
    };

    setInterval(() => {
        index++;

        if(index >= slide.length){
            index = 0;
        }

        updateSlider();
    }, 5000);









    





    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });












document.addEventListener("DOMContentLoaded",()=>{

const search =
document.getElementById("searchInput");

const cards =
document.querySelectorAll(".product-card");

search.addEventListener("input",()=>{

const value =
search.value.toLowerCase();

cards.forEach(card=>{

const title =
card.querySelector("h3")
.textContent
.toLowerCase();

card.style.display =
title.includes(value)
? "block"
: "none";

});

});

});














document.querySelectorAll(".favorite")
.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.classList.toggle("active");

});

});










const btn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

btn.style.display=
window.scrollY>400
? "block"
: "none";

});

btn.onclick=()=>{
window.scrollTo({
top:0,
behavior:"smooth"
});
};









const cards=document.querySelectorAll(".product-card");

const observer=
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

cards.forEach(card=>{

observer.observe(card);

});











const cupons = [
  "DESCONTO10",
  "FRETEFREE",
  "PROMO20"
];

const usado = localStorage.getItem("cupom");

if(usado){

  couponResult.innerHTML =
  `Seu cupom já foi resgatado: ${usado}`;

}

couponBtn.onclick = () => {

  if(localStorage.getItem("cupom")){
    return;
  }

  const cupom =
  cupons[Math.floor(Math.random()*cupons.length)];

  localStorage.setItem("cupom",cupom);

  couponResult.innerHTML =
  `🎉 Seu cupom: ${cupom}`;

};














const premios = [
    "🎉 Cupom 10% OFF",
    "🔥 Frete Grátis",
    "💎 Cupom 20% OFF",
    "🎁 Produto Surpresa",
    "😢 Tente Novamente"
];

document.getElementById("mysteryBox")
.onclick = () => {

    const premio =
    premios[Math.floor(Math.random()*premios.length)];

    alert(premio);

};








const timer = document.getElementById("timer");

// Verifica se já existe uma oferta salva
let endDate = localStorage.getItem("offerEndDate");

if (!endDate) {

    // 1 horas a partir de agora
    const future = new Date().getTime() + (1 * 60 * 60 * 1000);

    localStorage.setItem("offerEndDate", future);

    endDate = future;
}

setInterval(() => {

    const now = new Date().getTime();

    const distance = endDate - now;

    if(distance <= 0){

        timer.innerHTML = "Oferta encerrada!";

        return;
    }

    const hours =
    Math.floor(distance / (99000 * 60 * 60));

    const minutes =
    Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds =
    Math.floor((distance % (1000 * 60)) / 1000);

    timer.innerHTML =
    `${hours}h ${minutes}m ${seconds}s`;

},1000);