// Smooth scroll with optimized settings
const lenis = new Lenis({ 
  autoRaf: true, 
  duration: 1.2, 
  lerp: 0.1,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
  infinite: false
});

function raf(time){ 
  lenis.raf(time); 
  requestAnimationFrame(raf); 
}
requestAnimationFrame(raf);

// Mouse follower & magnetic links
Shery.mouseFollower({ skew: true, duration: 0.7 });
Shery.makeMagnet(".nlink");

// Split text animation
document.querySelectorAll(".split-text").forEach(word => {
  let chars = [...word.textContent];
  word.innerHTML = "";
  chars.forEach(c => {
    const span = document.createElement("span");
    span.textContent = c; 
    word.appendChild(span);
  });
});

gsap.to(".split-text span", { 
  y: 0, 
  duration: 0.6, 
  stagger: 0.05, 
  delay: 0.3,
  ease: "power2.out"
});

// Intersection animations with better performance
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { 
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Remove observer after animation to improve performance
      observer.unobserve(e.target);
    }
  });
}, { 
  threshold: 0.1, 
  rootMargin: "0px 0px -50px 0px",
  root: null
});

document.addEventListener("DOMContentLoaded", () => {
  // Optimize section animations
  document.querySelectorAll('.section, #AboutSec, #EducationSec, #ExperienceSec, #ProjectsDetailed, #SkillsSec, #CertificatesSec, #ContactSec')
    .forEach(sec => { 
      sec.classList.add('fade-in'); 
      observer.observe(sec); 
    });

  document.querySelectorAll('#About-content, #About-img').forEach((el,i) => {
    el.classList.add(i%2===0?'slide-in-left':'slide-in-right'); 
    observer.observe(el);
  });

  document.querySelectorAll('#heroright #imgdiv, #About-img img').forEach(img => {
    img.classList.add('scale-in'); 
    observer.observe(img);
  });
});

// Navigation smooth scroll with better performance
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      // Add small delay to ensure smooth transition
      setTimeout(() => {
        lenis.scrollTo(target, { duration: 1.2 });
      }, 50);
    }
  });
});

// GSAP intro animations with ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Optimize GSAP animations for better scrolling performance
gsap.from("#heroleft h1", { 
  scrollTrigger:{ 
    trigger:"#heroleft",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play none none reverse"
  }, 
  y:50, 
  opacity:0, 
  duration:1,
  ease: "power2.out"
});

gsap.from("#heroleft p", { 
  scrollTrigger:{ 
    trigger:"#heroleft",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play none none reverse"
  }, 
  y:30, 
  opacity:0, 
  delay:0.3,
  duration: 1,
  ease: "power2.out"
});

gsap.from("#icon", { 
  scrollTrigger:{ 
    trigger:"#icon",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play none none reverse"
  }, 
  y:20, 
  opacity:0, 
  delay:0.6,
  duration: 1,
  ease: "power2.out"
});

gsap.from("#heroright #imgdiv", { 
  scrollTrigger:{ 
    trigger:"#heroright",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play none none reverse"
  }, 
  scale:0.8, 
  opacity:0, 
  duration:1.2,
  ease: "power2.out"
});

// Mobile menu without duplication
(function(){
  let menuBtn;
  function updateMenu(){
    const nav = document.querySelector("#nav");
    const links = document.querySelector("#links");
    if(window.innerWidth <= 768){
      if(!menuBtn){
        menuBtn = document.createElement('button');
        menuBtn.innerHTML = '<i class="ri-menu-line"></i>';
        menuBtn.className = 'mobile-menu-btn';
        nav.insertBefore(menuBtn, links);
        menuBtn.addEventListener('click', ()=> links.classList.toggle("show"));
      }
    } else {
      if(menuBtn){ 
        menuBtn.remove(); 
        menuBtn=null; 
        links.classList.remove("show"); 
      }
    }
  }
  window.addEventListener('resize', updateMenu);
  updateMenu();
})();

// Page load fade-in with better performance
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  
  // Optimize scrolling after page load
  setTimeout(() => {
    lenis.start();
  }, 100);
});

// Optimize scroll performance on mobile
if ('ontouchstart' in window) {
  document.body.style.webkitOverflowScrolling = 'touch';
}
