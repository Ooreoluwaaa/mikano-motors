// Feature hover functionality
const featureButtons = document.querySelectorAll('.feature-icon-btn');
const featureContents = document.querySelectorAll('.feature-content');
const featureBanner = document.querySelector('.feature-content-banner');

// Hide banner initially
featureBanner.style.display = 'none';

featureButtons.forEach((btn, index) => {
    btn.addEventListener('mouseenter', () => {
        // Show banner
        featureBanner.style.display = 'block';
        
        // Remove active class from all buttons
        featureButtons.forEach(b => b.classList.remove('active'));
        
        // Add active to current button
        btn.classList.add('active');
        
        // Hide all content
        featureContents.forEach(content => content.classList.remove('active'));
        
        // Show corresponding content
        featureContents[index].classList.add('active');
    });
});

// Optional: Hide banner when mouse leaves entire section
const featuresSection = document.querySelector('.features-section');
featuresSection.addEventListener('mouseleave', () => {
    featureBanner.style.display = 'none';
    featureButtons.forEach(b => b.classList.remove('active'));
});

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle")
const mainNav = document.getElementById("main-nav")

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active")
  })
}

// Close menu when a link is clicked
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("active")
  })
})
