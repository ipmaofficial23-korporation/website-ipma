// ========== TYPING EFFECT ==========
const words = ["Kreatif, Mandiri ", "Berakhlak Mulia", "Cinta Al-Quran", "Pemimpin Masa Depan", "Berprestasi"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const typingSpan = document.querySelector('.typing-text');
    if (!typingSpan) return;

    typingSpan.style.caretColor = 'transparent';
    typingSpan.style.border = 'none';
    typingSpan.style.outline = 'none';
    typingSpan.style.boxShadow = 'none';

    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingSpan.textContent = currentWord.substring(0, Math.max(0, charIndex - 1));
        charIndex--;
    } else {
        typingSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex >= currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
    }

    if (isDeleting && charIndex <= 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
    }

    const speed = isDeleting ? 40 : 90;
    setTimeout(typeEffect, speed);
}

typeEffect();

// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== MOBILE MENU ==========
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
mobileMenuBtn.addEventListener('click', function () {
    navLinks.classList.toggle('active');
    const icon = this.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ========== LIGHTBOX ==========
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.getElementById('lightbox').addEventListener('click', function (e) {
    if (e.target === this) closeLightbox();
});
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
});

// ========== CONTACT FORM ==========
document.getElementById('contactForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    btn.disabled = true;

    const payload = {
        name: this.name.value.trim(),
        email: this.email.value.trim(),
        subject: this.subject.value.trim(),
        message: this.message.value.trim()
    };

    try {
        const res = await fetch('http://localhost:3000/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Gagal mengirim pesan');

        btn.innerHTML = '<i class="fas fa-check"></i> Pesan Terkirim!';
        btn.style.background = 'var(--accent-green)';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.disabled = false;
            this.reset();
        }, 2000);
    } catch (err) {
        console.error(err);
        btn.innerHTML = originalText;
        btn.disabled = false;
        alert('Terjadi kesalahan saat mengirim pesan. Coba lagi nanti.');
    }
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== PARALLAX SHAPES ==========
document.addEventListener('mousemove', function (e) {
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (window.innerWidth / 2 - e.clientX) / speed;
        const yOffset = (window.innerHeight / 2 - e.clientY) / speed;
        shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// ========== COUNTER STATS ==========
const statNumbers = document.querySelectorAll('.stat-number');
let counted = false;
const countUp = () => {
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const sectionTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (sectionTop < windowHeight - 100 && !counted) {
            counted = true;
            statNumbers.forEach(stat => {
                const target = parseInt(stat.textContent);
                const suffix = stat.textContent.replace(/[0-9]/g, '');
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        stat.textContent = Math.floor(current) + suffix;
                    }
                }, 30);
            });
        }
    }
};
window.addEventListener('scroll', countUp);

// ========== HERO CARD CLICK (kecuali dokumentasi) ==========
document.querySelectorAll('.hero-card').forEach(card => {
    card.addEventListener('click', function () {
        if (this.id === 'docCard') return;
        const url = this.getAttribute('data-url');
        if (url && url !== '#') {
            window.open(url, '_blank');
        }
    });
});

// ========== POPUP DOKUMENTASI ==========
document.addEventListener('DOMContentLoaded', function () {
    const docCard = document.getElementById('docCard');
    const docPopup = document.getElementById('docPopup');
    if (docCard && docPopup) {
        docCard.addEventListener('click', function (e) {
            e.stopPropagation();
            docPopup.style.display = 'block';
        });
        document.addEventListener('click', function (event) {
            if (!docCard.contains(event.target)) {
                docPopup.style.display = 'none';
            }
        });
    }
});

// ==================== TESTIMONIALS (Circular) ====================
const testimonialsData = [
    {
        name: "Rahmat Raihan",
        designation: "Ketua IPMA",
        quote: "IPMA adalah wadah luar biasa bagi santri untuk mengembangkan kepemimpinan dan akhlak mulia. Semoga terus berprestasi!",
        src: "src/rahmat (2).JPG"
    },
    {
        name: "masih dipikir",
        designation: "nanti diisi",
        quote: "Bergabung di IPMA mengajarkan saya arti tanggung jawab dan kebersamaan. Pengalaman tak terlupakan!",
        src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop"
    },
    {
        name: "fikir dlu",
        designation: "Alumni",
        quote: "Ilmu yang saya dapat di IPMA masih saya pakai sampai sekarang. Terima kasih IPMA!",
        src: "https://plus.unsplash.com/premium_photo-1761392461317-7e50a0de1b21?q=80&w=495&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

let activeTestiIndex = 0;
let autoplayInterval;
const totalTesti = testimonialsData.length;

const imagesContainer = document.getElementById("testimonialImages");
const nameEl = document.querySelector(".t-name");
const designationEl = document.querySelector(".t-designation");
const quoteEl = document.querySelector(".t-quote");

// Render gambar
function renderTestiImages() {
    if (!imagesContainer) return;
    imagesContainer.innerHTML = "";
    testimonialsData.forEach((t, i) => {
        const img = document.createElement("img");
        img.src = t.src;
        img.alt = t.name;
        img.className = "testimonial-image";
        img.dataset.index = i;
        img.loading = 'lazy';
        img.setAttribute('role', 'button');
        img.setAttribute('tabindex', '0');
        img.style.left = '50%';
        img.style.top = '50%';
        img.addEventListener('click', () => goToTesti(i));
        img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') goToTesti(i); });
        imagesContainer.appendChild(img);
    });
    updateTestiImagePositions();
}

// Hitung jarak antar gambar (responsif)
function calculateGap(width) {
    const minW = 768, maxW = 1100;
    const minGap = 40, maxGap = 80;
    if (width <= minW) return minGap;
    if (width >= maxW) return maxGap;
    return minGap + (maxGap - minGap) * ((width - minW) / (maxW - minW));
}

// Update posisi setiap gambar berdasarkan activeIndex
function updateTestiImagePositions() {
    if (!imagesContainer) return;
    const containerWidth = imagesContainer.offsetWidth;
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const imgs = imagesContainer.children;

    Array.from(imgs).forEach((img, index) => {
        const isActive = index === activeTestiIndex;
        const isLeft = (activeTestiIndex - 1 + totalTesti) % totalTesti === index;
        const isRight = (activeTestiIndex + 1) % totalTesti === index;

        let transform = '', zIndex = 1, opacity = 1, pointerEvents = 'auto', cursor = 'pointer';
        const baseTranslate = 'translate(-50%, -50%)';

        if (isActive) {
            zIndex = 3;
            transform = `${baseTranslate} translateX(0) translateY(0) scale(1.06) rotateY(0deg)`;
            pointerEvents = 'auto';
            cursor = 'default';
        } else if (isLeft) {
            zIndex = 2;
            transform = `${baseTranslate} translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.92) rotateY(8deg)`;
        } else if (isRight) {
            zIndex = 2;
            transform = `${baseTranslate} translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.92) rotateY(-8deg)`;
        } else {
            opacity = 0;
            transform = `${baseTranslate} scale(0.8)`;
        }

        img.style.transform = transform;
        img.style.zIndex = zIndex;
        img.style.opacity = opacity;
        img.style.pointerEvents = pointerEvents;
        img.style.cursor = cursor;

        // Toggle active class for visual highlight
        if (isActive) {
            img.classList.add('active-img');
            img.setAttribute('aria-current', 'true');
        } else {
            img.classList.remove('active-img');
            img.removeAttribute('aria-current');
        }
    });
}

// Animasi kata per kata pada quote
function animateTestiWords(text) {
    if (!quoteEl) return;
    quoteEl.innerHTML = '';
    const words = text.split(' ');
    words.forEach((word, i) => {
        const span = document.createElement('span');
        span.className = 'word';
        span.textContent = word + ' ';
        quoteEl.appendChild(span);
        // Munculkan dengan delay
        setTimeout(() => {
            span.classList.add('show');
        }, i * 25);
    });
}

// Update teks (nama, jabatan, quote)
function updateTestiContent(index) {
    if (!nameEl || !designationEl || !quoteEl) return;
    const t = testimonialsData[index];
    nameEl.textContent = t.name;
    designationEl.textContent = t.designation;
    animateTestiWords(t.quote);
}

// Navigasi
function goToTesti(index) {
    activeTestiIndex = (index + totalTesti) % totalTesti;
    updateTestiImagePositions();
    updateTestiContent(activeTestiIndex);
    resetTestiAutoplay();
}

function nextTesti() { goToTesti(activeTestiIndex + 1); }
function prevTesti() { goToTesti(activeTestiIndex - 1); }

function resetTestiAutoplay() {
    clearInterval(autoplayInterval);
    autoplayInterval = setInterval(nextTesti, 5000);
}

// Event listeners
document.getElementById('nextBtn')?.addEventListener('click', nextTesti);
document.getElementById('prevBtn')?.addEventListener('click', prevTesti);

window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevTesti();
    if (e.key === 'ArrowRight') nextTesti();
});

window.addEventListener('resize', updateTestiImagePositions);

// Inisialisasi
renderTestiImages();
updateTestiContent(activeTestiIndex);
resetTestiAutoplay();