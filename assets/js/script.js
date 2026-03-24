/**
 * CICT Student Portal - Custom JavaScript
 * Competition: CICT TECHNO DAY 2026
 */

document.addEventListener('DOMContentLoaded', function() {
    initAOS();
    initPageTransition();
    initProgressBar();
    initSmoothScroll();
    initActiveNav();
    initCopyrightYear();
    initMobileNav();
    initBackToTop();
    initTooltips();
    initFilterTabs();
    initRippleEffect();
    initKeyboardDetection();
    initLazyLoading();
    initEmptyState();
    initDarkMode();
    initContactForm();
    initLSGFilter();
});

/* ============================================
   AOS Scroll Animations
   ============================================ */
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 50,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            delay: 0,
            mirror: false
        });
    }
}

/* ============================================
   Page Transition Effect
   ============================================ */
function initPageTransition() {
    document.body.classList.add('page-transition');
    
    document.querySelectorAll('a:not([href^="#"]):not([target="_blank"]):not([href^="javascript"])').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && !href.startsWith('http') && !href.startsWith('#') && href !== '') {
                e.preventDefault();
                document.body.style.opacity = '0';
                document.body.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
}

/* ============================================
   Reading Progress Bar
   ============================================ */
function initProgressBar() {
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        const progressBar = document.getElementById('reading-progress');
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    });
}

/* ============================================
   Smooth Scroll for Anchor Links
   ============================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                history.pushState(null, null, targetId);
            }
        });
    });
}

/* ============================================
   Active Navigation Link
   ============================================ */
function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   Auto-update Copyright Year
   ============================================ */
function initCopyrightYear() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
}

/* ============================================
   Mobile Bottom Navigation
   ============================================ */
function initMobileNav() {
    function createMobileNav() {
        if (window.innerWidth > 768) return;
        if (document.querySelector('.mobile-bottom-nav')) return;
        
        const nav = document.createElement('div');
        nav.className = 'mobile-bottom-nav';
        
        const pages = [
            { href: 'index.html', icon: 'fa-home', name: 'Home' },
            { href: 'about.html', icon: 'fa-info-circle', name: 'About' },
            { href: 'organizations.html', icon: 'fa-users', name: 'Orgs' },
            { href: 'lsg.html', icon: 'fa-landmark', name: 'LSG' },
            { href: 'contact.html', icon: 'fa-envelope', name: 'Contact' }
        ];
        
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        pages.forEach(page => {
            const link = document.createElement('a');
            link.href = page.href;
            link.innerHTML = `<i class="fas ${page.icon}"></i><span>${page.name}</span>`;
            
            if (page.href === currentPage) {
                link.classList.add('active');
            }
            
            nav.appendChild(link);
        });
        
        document.body.appendChild(nav);
    }

    createMobileNav();

    window.addEventListener('resize', function() {
        const existingNav = document.querySelector('.mobile-bottom-nav');
        if (window.innerWidth <= 768) {
            if (!existingNav) createMobileNav();
        } else {
            if (existingNav) existingNav.remove();
        }
    });
}

/* ============================================
   Back to Top Button
   ============================================ */
function initBackToTop() {
    if (document.querySelector('.back-to-top')) return;
    
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.setAttribute('title', 'Back to top');
    
    document.body.appendChild(btn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }
    });
    
    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ============================================
   Tooltips
   ============================================ */
function initTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(el => {
        el.classList.add('tooltip-custom');
        el.setAttribute('data-tooltip', el.getAttribute('data-tooltip'));
    });
}

/* ============================================
   Filter Tabs for Organizations
   ============================================ */
function initFilterTabs() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const orgItems = document.querySelectorAll('.organization-item');
    
    if (!filterBtns.length || !orgItems.length) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            orgItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                }
            });
        });
    });
}

/* ============================================
   Ripple Effect on Buttons
   ============================================ */
function initRippleEffect() {
    document.querySelectorAll('.btn, .card-link, .feature-link, .quick-link-item').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/* ============================================
   Keyboard Detection for Accessibility
   ============================================ */
function initKeyboardDetection() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-user');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-user');
    });
}

/* ============================================
   Lazy Loading Images
   ============================================ */
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if (!images.length) return;
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        images.forEach(img => {
            img.src = img.dataset.src;
            img.classList.add('loaded');
            img.removeAttribute('data-src');
        });
    }
}

/* ============================================
   Empty State for Announcements
   ============================================ */
function initEmptyState() {
    const announcementsContainer = document.getElementById('announcements-container');
    const emptyState = document.getElementById('empty-announcements');
    
    if (announcementsContainer && emptyState) {
        const announcementCards = announcementsContainer.querySelectorAll('.col-md-4, .announcement-card');
        
        if (announcementCards.length === 0) {
            announcementsContainer.classList.add('d-none');
            emptyState.classList.remove('d-none');
        }
    }
}

/* ============================================
   LSG Filter and Search
   ============================================ */
function initLSGFilter() {
    const departmentFilter = document.getElementById('departmentFilter');
    const searchInput = document.getElementById('searchOfficer');
    const clearSearchBtn = document.getElementById('clearSearch');
    const officerItems = document.querySelectorAll('.officer-item');
    const officerCountSpan = document.getElementById('officerCount');
    const noResultsDiv = document.getElementById('noResults');
    const officersGrid = document.getElementById('officersGrid');
    
    if (!departmentFilter || !officerItems.length) return;
    
    function filterAndSearch() {
        const selectedDept = departmentFilter.value;
        const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let visibleCount = 0;
        
        officerItems.forEach(item => {
            const department = item.getAttribute('data-department');
            const name = item.getAttribute('data-name')?.toLowerCase() || '';
            const position = item.getAttribute('data-position')?.toLowerCase() || '';
            
            const matchesDept = (selectedDept === 'all' || department === selectedDept);
            const matchesSearch = (searchTerm === '' || name.includes(searchTerm) || position.includes(searchTerm));
            
            if (matchesDept && matchesSearch) {
                item.style.display = 'block';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        if (officerCountSpan) officerCountSpan.textContent = visibleCount;
        
        if (noResultsDiv && officersGrid) {
            if (visibleCount === 0) {
                noResultsDiv.style.display = 'block';
                officersGrid.style.display = 'none';
            } else {
                noResultsDiv.style.display = 'none';
                officersGrid.style.display = 'flex';
            }
        }
    }
    
    departmentFilter.addEventListener('change', filterAndSearch);
    if (searchInput) searchInput.addEventListener('input', filterAndSearch);
    
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                filterAndSearch();
                searchInput.focus();
            }
        });
    }
    
    filterAndSearch();
}

/* ============================================
   Contact Form Validation
   ============================================ */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        const nameValue = name ? name.value.trim() : '';
        const emailValue = email ? email.value.trim() : '';
        const messageValue = message ? message.value.trim() : '';
        
        if (!nameValue) {
            showFormMessage('Please enter your full name.', 'danger');
            if (name) name.focus();
            return;
        }
        
        if (!emailValue) {
            showFormMessage('Please enter your email address.', 'danger');
            if (email) email.focus();
            return;
        }
        
        if (!isValidEmail(emailValue)) {
            showFormMessage('Please enter a valid email address.', 'danger');
            if (email) email.focus();
            return;
        }
        
        if (!messageValue) {
            showFormMessage('Please enter your message.', 'danger');
            if (message) message.focus();
            return;
        }
        
        if (messageValue.length < 10) {
            showFormMessage('Message must be at least 10 characters long.', 'danger');
            if (message) message.focus();
            return;
        }
        
        if (name) name.value = '';
        if (email) email.value = '';
        if (subject) subject.value = '';
        if (message) message.value = '';
        
        showFormMessage('Message sent successfully! We will get back to you soon.', 'success');
    });
}

/* ============================================
   Email Validation
   ============================================ */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/* ============================================
   Show Form Message
   ============================================ */
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (!formMessage) return;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle';
    
    formMessage.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <div class="d-flex align-items-center">
                <i class="fas ${icon} me-2"></i>
                <span>${message}</span>
                <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        const alert = formMessage.querySelector('.alert');
        if (alert) {
            alert.style.transition = 'opacity 0.3s ease';
            alert.style.opacity = '0';
            setTimeout(() => {
                formMessage.innerHTML = '';
            }, 300);
        }
    }, 5000);
}

/* ============================================
   Dark Mode Toggle
   ============================================ */
function initDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        themeToggle.checked = true;
    } else if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        themeToggle.checked = false;
    } else {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (systemPrefersDark) {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            themeToggle.checked = true;
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            themeToggle.checked = false;
        }
    }
    
    themeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
        }
    });
    
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.body.classList.add('dark-mode');
                document.body.classList.remove('light-mode');
                themeToggle.checked = true;
            } else {
                document.body.classList.remove('dark-mode');
                document.body.classList.add('light-mode');
                themeToggle.checked = false;
            }
        }
    });
}

/* ============================================
   Dynamic Styles
   ============================================ */
const style = document.createElement('style');
style.textContent = `
    .btn, .card-link, .feature-link, .quick-link-item {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
        z-index: 10;
    }
    
    body.dark-mode .ripple {
        background: rgba(255, 217, 102, 0.5);
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .organization-item {
        display: block;
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    .back-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--neust-navy), var(--neust-orange));
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: var(--shadow-md);
        z-index: 999;
        transition: all 0.3s ease;
    }
    
    .back-to-top:hover {
        transform: scale(1.1);
        box-shadow: var(--shadow-gold);
    }
    
    .page-transition {
        opacity: 1;
        transform: translateY(0);
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    .mobile-bottom-nav {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: var(--bg-dark-card);
        box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.2);
        display: flex;
        justify-content: space-around;
        padding: 10px;
        z-index: 1000;
        backdrop-filter: blur(10px);
        border-top: 1px solid var(--border-dark);
    }
    
    body.light-mode .mobile-bottom-nav {
        background: rgba(255, 255, 255, 0.95);
        box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.05);
    }
    
    .mobile-bottom-nav a {
        color: var(--text-secondary);
        text-align: center;
        font-size: 0.7rem;
        text-decoration: none;
        transition: color 0.3s ease;
        flex: 1;
    }
    
    .mobile-bottom-nav a.active {
        color: var(--neust-gold);
    }
    
    .mobile-bottom-nav a i {
        font-size: 1.3rem;
        display: block;
        margin-bottom: 2px;
    }
    
    .mobile-bottom-nav a span {
        display: block;
        font-size: 0.65rem;
        font-weight: 500;
    }
    
    body.keyboard-user :focus {
        outline: 3px solid var(--neust-gold);
        outline-offset: 2px;
    }
    
    img.loaded {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @media (max-width: 768px) {
        body {
            padding-bottom: 70px;
        }
        
        .back-to-top {
            bottom: 80px;
            right: 20px;
            width: 45px;
            height: 45px;
            font-size: 1rem;
        }
    }
    
    @media (max-width: 576px) {
        .back-to-top {
            bottom: 70px;
            right: 15px;
            width: 40px;
            height: 40px;
        }
        
        .mobile-bottom-nav a i {
            font-size: 1.1rem;
        }
        
        .mobile-bottom-nav a span {
            font-size: 0.6rem;
        }
    }
`;

document.head.appendChild(style);