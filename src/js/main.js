import '../css/main.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// --- STARFIELD LOGIC ---
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize);
resize();

const stars = [];
for (let i = 0; i < 400; i++) {
    stars.push({
        x: Math.random() * canvas.width - canvas.width / 2,
        y: Math.random() * canvas.height - canvas.height / 2,
        z: Math.random() * canvas.width,
        size: Math.random() * 1.5
    });
}

function animateStars() {
    ctx.fillStyle = "rgba(2, 2, 4, 0.8)"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    
    stars.forEach(star => {
        star.z -= 2; 
        if (star.z <= 0) {
            star.z = canvas.width;
            star.x = Math.random() * canvas.width - canvas.width / 2;
            star.y = Math.random() * canvas.height - canvas.height / 2;
        }
        let projectedX = (star.x * (canvas.width / star.z)) + canvas.width / 2;
        let projectedY = (star.y * (canvas.width / star.z)) + canvas.height / 2;
        let projectedSize = star.size * (canvas.width / star.z);

        if (projectedX > 0 && projectedX < canvas.width && projectedY > 0 && projectedY < canvas.height) {
            ctx.beginPath();
            ctx.arc(projectedX, projectedY, projectedSize, 0, Math.PI * 2);
            ctx.fill();
        }
    });
    requestAnimationFrame(animateStars);
}
animateStars();

// --- GSAP SCROLL & OPACITY LOGIC ---
document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const warpTimeline = gsap.timeline({
        scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1 }
    });

    // Z-axis movement
    warpTimeline.to('#world-space', { translateZ: 5000, ease: "none", duration: 1 }, 0); 
    
    // Gateway fade out
    warpTimeline.to('#gateway', { autoAlpha: 0, duration: 0.15 }, 0); 
    
    // Solar System fade in & out
    warpTimeline.to('#solar-system', { autoAlpha: 1, duration: 0.15 }, 0.25);
    warpTimeline.to('#solar-system', { autoAlpha: 0, duration: 0.15 }, 0.45);
    
    // Skills fade in
    warpTimeline.to('#skills', { autoAlpha: 1, duration: 0.2 }, 0.65);
});