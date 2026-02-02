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

// Video Slider (Home page only)
let currentSlide = 0;
const slides = document.querySelectorAll('.video-slide');
if (slides.length > 0) {
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 6000);
}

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
function openModalById(modalId) {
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

// Visa Modal
function openVisaModal(country, price) {
    const countryInput = document.getElementById('visaCountry');
    const priceInput = document.getElementById('visaPrice');
    const title = document.getElementById('visaModalTitle');
    const subtitle = document.getElementById('visaModalSubtitle');

    if (countryInput) countryInput.value = country;
    if (priceInput) priceInput.value = price;
    if (title) title.textContent = country + ' Visa Application';
    if (subtitle) subtitle.textContent = 'Price: ' + price;

    openModalById('visaModal');
}

// Ticket Modal
function openTicketModal(type) {
    const typeInput = document.getElementById('ticketType');
    const title = document.getElementById('ticketModalTitle');

    if (typeInput) typeInput.value = type;
    if (title) title.textContent = type + ' Flight Booking';

    openModalById('ticketModal');
}

// Tour Modal
function openTourModal(name, price, duration) {
    const nameInput = document.getElementById('tourName');
    const priceInput = document.getElementById('tourPrice');
    const durationInput = document.getElementById('tourDuration');
    const title = document.getElementById('tourModalTitle');
    const subtitle = document.getElementById('tourModalSubtitle');

    if (nameInput) nameInput.value = name;
    if (priceInput) priceInput.value = price;
    if (durationInput) durationInput.value = duration;
    if (title) title.textContent = name;
    if (subtitle) subtitle.textContent = price + ' | ' + duration;

    openModalById('tourModal');
}

// DMC Modal
function openDMCModal(service) {
    const serviceInput = document.getElementById('dmcService');
    const title = document.getElementById('dmcModalTitle');

    if (serviceInput) serviceInput.value = service;
    if (title) title.textContent = service + ' Inquiry';

    openModalById('dmcModal');
}

// Document Modal
function openDocumentModal(service) {
    const serviceInput = document.getElementById('documentService');
    const title = document.getElementById('documentModalTitle');

    if (serviceInput) serviceInput.value = service;
    if (title) title.textContent = service;

    openModalById('documentModal');
}

// Contact Modal
function openContactModal() {
    openModalById('contactModal');
}

// Form Submissions
function submitVisaForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `NEW VISA APPLICATION\n\n` +
        `Country: ${formData.get('visaCountry')}\n` +
        `Price: ${formData.get('visaPrice')}\n` +
        `Name: ${formData.get('fullName')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `No. of Pax: ${formData.get('pax')}\n` +
        `Travel Date: ${formData.get('travelDate')}\n` +
        `Visa Type: ${formData.get('visaType')}\n` +
        `Notes: ${formData.get('notes') || 'None'}`;

    showSuccessAndRedirect(message);
    closeModal('visaModal');
    e.target.reset();
}

function submitTicketForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `NEW FLIGHT BOOKING REQUEST\n\n` +
        `Type: ${formData.get('ticketType')}\n` +
        `Name: ${formData.get('fullName')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `From: ${formData.get('fromCity')}\n` +
        `To: ${formData.get('toCity')}\n` +
        `Departure: ${formData.get('departureDate')}\n` +
        `Return: ${formData.get('returnDate') || 'One Way'}\n` +
        `Passengers: ${formData.get('pax')}\n` +
        `Class: ${formData.get('flightClass')}`;

    showSuccessAndRedirect(message);
    closeModal('ticketModal');
    e.target.reset();
}

function submitTourForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `NEW TOUR BOOKING\n\n` +
        `Tour: ${formData.get('tourName')}\n` +
        `Price: ${formData.get('tourPrice')}\n` +
        `Duration: ${formData.get('tourDuration')}\n` +
        `Name: ${formData.get('fullName')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `No. of Pax: ${formData.get('pax')}\n` +
        `Travel Date: ${formData.get('travelDate')}\n` +
        `Requests: ${formData.get('requests') || 'None'}`;

    showSuccessAndRedirect(message);
    closeModal('tourModal');
    e.target.reset();
}

function submitDMCForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `NEW DMC INQUIRY\n\n` +
        `Service: ${formData.get('dmcService')}\n` +
        `Company: ${formData.get('companyName')}\n` +
        `Contact: ${formData.get('contactPerson')}\n` +
        `Email: ${formData.get('email')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `Group Size: ${formData.get('groupSize')}\n` +
        `Travel Dates: ${formData.get('travelDates')}\n` +
        `Requirements: ${formData.get('requirements')}`;

    showSuccessAndRedirect(message);
    closeModal('dmcModal');
    e.target.reset();
}

function submitDocumentForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const message = `DOCUMENT SERVICE INQUIRY\n\n` +
        `Service: ${formData.get('documentService')}\n` +
        `Name: ${formData.get('fullName')}\n` +
        `Phone: ${formData.get('phone')}\n` +
        `Email: ${formData.get('email') || 'Not provided'}\n` +
        `Message: ${formData.get('message') || 'None'}`;

    showSuccessAndRedirect(message);
    closeModal('documentModal');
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

// Reveal Animations
const revealSelectors = [
    '.section-header',
    '.service-card',
    '.visa-card',
    '.dmc-card',
    '.tour-card',
    '.ticket-card',
    '.doc-card',
    '.footer-grid',
    '.hero-content',
    '.landing-content'
];

const autoReveal = () => {
    document.querySelectorAll('.hero-banner').forEach(banner => {
        if (!banner.hasAttribute('data-parallax')) {
            banner.setAttribute('data-parallax', '0.12');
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
window.openVisaModal = openVisaModal;
window.openTicketModal = openTicketModal;
window.openTourModal = openTourModal;
window.openDMCModal = openDMCModal;
window.openDocumentModal = openDocumentModal;
window.openContactModal = openContactModal;
window.closeModal = closeModal;
window.submitVisaForm = submitVisaForm;
window.submitTicketForm = submitTicketForm;
window.submitTourForm = submitTourForm;
window.submitDMCForm = submitDMCForm;
window.submitDocumentForm = submitDocumentForm;
window.submitContactForm = submitContactForm;
window.closeSuccessMessage = closeSuccessMessage;
