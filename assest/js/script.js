// 1. LOCOMOTIVE SMOOTH SCROLL
const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    multiplier: 1,
    lerp: 0.05,
    tablet: { smooth: true },
    smartphone: { smooth: true }
});

// 2. CURSOR FOLLOW LOGIC
const cursor = document.querySelector('.custom-cursor');
const dot = document.querySelector('.cursor-dot');

if(window.innerWidth > 968) {
    window.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX - 17, y: e.clientY - 17, duration: 0.4 });
        gsap.set(dot, { x: e.clientX - 2, y: e.clientY - 2 });
    });

    document.querySelectorAll('a, button, .skill-card, .cert-card').forEach(item => {
        item.addEventListener('mouseenter', () => cursor.classList.add('cursor-active'));
        item.addEventListener('mouseleave', () => cursor.classList.remove('cursor-active'));
    });
}

// 3. GSAP ANIMATIONS
gsap.registerPlugin(ScrollTrigger);
scroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("[data-scroll-container]", {
    scrollTop(value) { return arguments.length ? scroll.scrollTo(value, 0, 0) : scroll.scroll.instance.scroll.y; },
    getBoundingClientRect() { return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight}; },
    pinType: document.querySelector("[data-scroll-container]").style.transform ? "transform" : "fixed"
});

// Loading Sequence
window.addEventListener("load", () => {
    const tl = gsap.timeline();
    tl.to(".loader-bar span", { width: "100%", duration: 1 })
      .to("#loader", { yPercent: -100, duration: 0.8, ease: "power4.inOut" })
      .from(".reveal-text", { y: 60, opacity: 0, duration: 1, stagger: 0.2, ease: "power4.out" }, "-=0.2");
});

// Magnetic Buttons
const btns = document.querySelectorAll('.btn');
btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
        gsap.to(btn, { x, y, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" }));
});

// Mobile Menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
let open = false;

menuBtn.addEventListener('click', () => {
    if(!open) {
        gsap.to(navLinks, { right: 0, duration: 0.8, ease: "power4.out" });
        open = true;
    } else {
        gsap.to(navLinks, { right: "-100%", duration: 0.8, ease: "power4.in" });
        open = false;
    }
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        gsap.to(navLinks, { right: "-100%", duration: 0.6 });
        open = false;
    });
});

ScrollTrigger.addEventListener("refresh", () => scroll.update());
ScrollTrigger.refresh();