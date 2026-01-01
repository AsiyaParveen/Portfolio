// 1. Navbar Background Change on Scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('#navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.style.background = '#09043b'; // Matches bg-dark
            nav.style.boxShadow = '0 2px 15px rgba(0,0,0,0.4)';
        } else {
            nav.style.background = 'transparent';
            nav.style.boxShadow = 'none';
        }
    }
});

// 2. Scroll Animation (Intersection Observer)
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target); // Animate only once
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .cert-card-item, .about-flex-container').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "all 0.7s ease-out";
    observer.observe(el);
});

// 3. Certificate Modal (Zoom) Functions
function openModal(imageSrc) {
    const modal = document.getElementById("imageModal");
    const fullImg = document.getElementById("fullImage");
    if (modal && fullImg) {
        modal.style.display = "flex";
        fullImg.src = imageSrc;
        document.body.style.overflow = "hidden"; // Prevent background scroll
    }
}

function closeModal() {
    const modal = document.getElementById("imageModal");
    if (modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Restore scroll
    }
}

// Close with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") closeModal();
});