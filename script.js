// ১. মোবাইল মেনু টগল (Mobile Menu Toggle)
const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navUl.style.display = navUl.style.display === 'flex' ? 'none' : 'flex';
    navUl.style.flexDirection = 'column';
    navUl.style.position = 'absolute';
    navUl.style.top = '70px';
    navUl.style.left = '0';
    navUl.style.width = '100%';
    navUl.style.background = '#1B5E20';
    navUl.style.padding = '20px';
});

// ২. স্মুথ স্ক্রলিং (Smooth Scroll for Navbar Links)
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Navbar height offset
                behavior: 'smooth'
            });
        }
        
        // মোবাইলে লিঙ্ক ক্লিক করলে মেনু বন্ধ হওয়া
        if (window.innerWidth <= 768) {
            navUl.style.display = 'none';
        }
    });
});

// ৩. বাটন ক্লিক ইফেক্ট (Button Interaction)
const allButtons = document.querySelectorAll('.btn');

allButtons.forEach(btn => {
    btn.addEventListener('mousedown', () => {
        btn.style.transform = 'scale(0.95)';
    });
    
    btn.addEventListener('mouseup', () => {
        btn.style.transform = 'scale(1.05)';
        setTimeout(() => {
            btn.style.transform = 'translateY(-5px)';
        }, 150);
    });
});

// ৪. কন্টাক্ট ফর্ম সাবমিশন (Contact Form Handling)
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const submitBtn = this.querySelector('button');
        
        // বাটন টেক্সট পরিবর্তন (Loading state)
        submitBtn.innerText = "পাঠানো হচ্ছে...";
        submitBtn.disabled = true;

        // ২ সেকেন্ড পর সফলতার মেসেজ
        setTimeout(() => {
            alert(`ধন্যবাদ ${name}! আপনার বার্তাটি 'AR Green Garden' টিমের কাছে পৌঁছেছে। আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করবো।`);
            contactForm.reset();
            submitBtn.innerText = "পাঠিয়ে দিন";
            submitBtn.disabled = false;
        }, 2000);
    });
}

// ৫. স্ক্রল এনিমেশন (Reveal Elements on Scroll)
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + window.innerHeight - 100;

    sections.forEach(section => {
        if (scrollPos > section.offsetTop) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
            section.style.transition = "all 0.8s ease-out";
        }
    });
});

// শুরুর দিকে সেকশনগুলোকে একটু নিচে নামিয়ে রাখা (Animation Preparation)
document.querySelectorAll('section').forEach(section => {
    if (section.id !== 'home') { // Hero section বাদে বাকি সব
        section.style.opacity = "0.5";
        section.style.transform = "translateY(30px)";
    }
});





window.addEventListener("scroll", () => {
    let reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            el.classList.add("active");
        }
    });
});