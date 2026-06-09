
const slides=[...document.querySelectorAll('.hero__slide')];
let i=0;
function show(n){slides.forEach(s=>s.classList.remove('active'));slides[n].classList.add('active');}
setInterval(()=>{i=(i+1)%slides.length;show(i)},5000);
document.getElementById('next').onclick=()=>{i=(i+1)%slides.length;show(i)};
document.getElementById('prev').onclick=()=>{i=(i-1+slides.length)%slides.length;show(i)};
