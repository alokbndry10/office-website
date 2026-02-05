// Modern Travel Agency JavaScript
// Configuration
const WHATSAPP_NUMBER = '9779813014395';

// Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1200);
});

// Inject scroll progress + back to top
document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.scroll-progress')) {
        const progress = document.createElement('div');
        progress.className = 'scroll-progress';
        document.body.appendChild(progress);
    }

    if (!document.querySelector('.back-to-top')) {
        const btn = document.createElement('button');
        btn.className = 'back-to-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(btn);
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Progress + Back to Top + Parallax
let progressBar = document.querySelector('.scroll-progress');
let backToTop = document.querySelector('.back-to-top');

const handleScrollUi = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
        progressBar.style.setProperty('--scroll-progress', `${progress}%`);
    }

    if (backToTop) {
        backToTop.classList.toggle('show', scrollTop > 500);
    }

    document.querySelectorAll('[data-parallax]')
        .forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
            const offset = scrollTop * speed;
            el.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
};

window.addEventListener('scroll', handleScrollUi, { passive: true });
window.addEventListener('load', handleScrollUi);
document.addEventListener('DOMContentLoaded', () => {
    progressBar = document.querySelector('.scroll-progress');
    backToTop = document.querySelector('.back-to-top');

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (!navLinks) return;
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
}

// Modal Helpers
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Form Submissions
function submitVisaForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `NEW VISA APPLICATION\n\n` +
        `Country: ${formData.get('country')}\n` +
        `Name: ${formData.get('fullName')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `No. of Pax: ${formData.get('pax')}\n` +
        `Travel Date: ${formData.get('travelDate')}\n` +
        `Notes: ${formData.get('notes') || 'None'}`;

    showSuccessAndRedirect(message);
    closeModal('visaModal');
    e.target.reset();
}

function submitContactForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `CONTACT INQUIRY\n\n` +
        `Name: ${formData.get('fullName')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `Subject: ${formData.get('subject')}\n` +
        `Message: ${formData.get('message')}`;

    showSuccessAndRedirect(message);
    closeModal('contactModal');
    e.target.reset();
}

function showSuccessAndRedirect(message) {
    const success = document.getElementById('successMessage');
    if (success) {
        success.classList.add('show');
    }

    const encoded = encodeURIComponent(message);
    setTimeout(() => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
    }, 1200);
}

function closeSuccessMessage() {
    const success = document.getElementById('successMessage');
    if (success) success.classList.remove('show');
}

// Scroll Functions
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Reveal Animations
const revealSelectors = [
    '.section-header',
    '.card',
    '.footer-grid',
    '.hero-content'
];

const autoReveal = () => {
    document.querySelectorAll('.hero-section').forEach(section => {
        if (!section.hasAttribute('data-parallax')) {
            section.setAttribute('data-parallax', '0.12');
        }
    });

    const elements = document.querySelectorAll(revealSelectors.join(','));
    elements.forEach((el, idx) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${Math.min(idx * 0.08, 0.6)}s`;
    });

    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
};

window.addEventListener('load', autoReveal);

// Active Nav Link Highlight
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
        link.classList.add('active');
    }
});

// Export to global
window.toggleMobileMenu = toggleMobileMenu;
window.openModal = openModal;
window.closeModal = closeModal;
window.submitVisaForm = submitVisaForm;
window.submitContactForm = submitContactForm;
window.closeSuccessMessage = closeSuccessMessage;
window.scrollToSection = scrollToSection;
window.scrollToTop = scrollToTop;
