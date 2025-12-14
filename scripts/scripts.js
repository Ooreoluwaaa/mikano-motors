// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });
}

// ===== HERO CAROUSEL =====
const heroImages = [
    './assets/image1.png',
    './assets/image2.jpg',
    './assets/image3.png',
    './assets/image4.png',
    './assets/image6.jpg',
    './assets/image7.png',
    './assets/image9.jpg'
];

let currentHeroSlide = 0;
let heroAutoSlideInterval;

function updateHeroImage() {
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
        heroImage.src = heroImages[currentHeroSlide];
        console.log('Updated to slide:', currentHeroSlide, 'Image:', heroImages[currentHeroSlide]);
    }
}

function resetHeroAutoSlide() {
    clearInterval(heroAutoSlideInterval);
    heroAutoSlideInterval = setInterval(() => {
        currentHeroSlide = (currentHeroSlide + 1) % heroImages.length;
        updateHeroImage();
    }, 5000);
}

// Hero carousel controls
const prevSlideBtn = document.getElementById('prev-slide');
const nextSlideBtn = document.getElementById('next-slide');

if (prevSlideBtn) {
    prevSlideBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        currentHeroSlide = (currentHeroSlide - 1 + heroImages.length) % heroImages.length;
        updateHeroImage();
        resetHeroAutoSlide();
        console.log('Previous clicked');
    });
}

if (nextSlideBtn) {
    nextSlideBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        currentHeroSlide = (currentHeroSlide + 1) % heroImages.length;
        updateHeroImage();
        resetHeroAutoSlide();
        console.log('Next clicked');
    });
}

// Start auto-advance hero carousel
resetHeroAutoSlide();

// ===== NEWS CAROUSEL =====
const newsData = [
    {
        image: './assets/image1.png',
        title: 'Mikano Motors is Setting the Pace at the 25th Abuja International Motor Fair - And Here\'s Why It Matters',
        description: 'For its 25th edition, the Abuja International Motor Fair isn\'t just returning, it\'s evolving. And Mikano Motors is stepping in with a showcase that reflects where mobility in Nigeria is headed: more innovative, more diverse, and unmistakably future-driven.'
    },
    {
        image: './assets/image2.jpg',
        title: 'Introducing the All-New Changan Range',
        description: 'Experience the future of automotive excellence with our latest Changan models. Combining cutting-edge technology, superior comfort, and unmatched performance to redefine your driving experience.'
    },
    {
        image: './assets/image3.png',
        title: 'Exclusive After-Sales Service Package',
        description: 'Mikano Motors is proud to announce our comprehensive after-sales service package. Enjoy 24-hour roadside assistance, nationwide workshops, and guaranteed spare parts availability with the best warranty in Africa.'
    }
];

let currentNewsSlide = 0;
const newsImage = document.getElementById('news-image');
const newsTitle = document.getElementById('news-title');
const newsDescription = document.getElementById('news-description');
const newsDots = document.querySelectorAll('.news-dot');

function updateNewsSlide(index) {
    // Update active dot
    newsDots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Instant update without transition
    newsImage.src = newsData[index].image;
    newsTitle.textContent = newsData[index].title;
    newsDescription.textContent = newsData[index].description;

    currentNewsSlide = index;
}

// Add click event to each dot
newsDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updateNewsSlide(index);
    });
});

// Auto-advance news carousel every 7 seconds
setInterval(() => {
    currentNewsSlide = (currentNewsSlide + 1) % newsData.length;
    updateNewsSlide(currentNewsSlide);
}, 7000);

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // Here you would typically send this to your backend
        alert(`Thank you for subscribing! We'll send updates to ${email}`);
        emailInput.value = '';
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});