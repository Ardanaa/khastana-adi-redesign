document.addEventListener('DOMContentLoaded', () => {

    /* ===== 1. CUSTOM CURSOR ===== */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('[data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', () => {
            const type = el.getAttribute('data-cursor');
            document.body.classList.add('cursor-' + type);
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover', 'cursor-text', 'cursor-drag');
        });
    });

    /* ===== 2. PRELOADER ===== */
    const progress = document.getElementById('progress');
    const preloader = document.getElementById('preloader');

    setTimeout(() => { progress.style.width = '100%'; }, 100);
    setTimeout(() => {
        preloader.classList.add('done');
        document.body.classList.remove('loading');
        // Trigger visible reveals
        checkReveals();
    }, 2200);

    /* ===== 3. MOBILE MENU ===== */
    const menuBtn = document.getElementById('menu-btn');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('open');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('open');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ===== 4. STICKY HEADER ===== */
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 80);
    });

    /* ===== 5. MASK REVEAL ON SCROLL ===== */
    const maskReveals = document.querySelectorAll('.mask-reveal');

    function checkReveals() {
        maskReveals.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 80) {
                el.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', checkReveals);

    /* ===== 6. SMOOTH PARALLAX (Desktop Only) ===== */
    if (window.innerWidth > 768) {
        const parallaxItems = document.querySelectorAll('[data-speed]');

        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            parallaxItems.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed'));
                const rect = el.getBoundingClientRect();
                const offsetTop = rect.top + scrollY;
                const offset = (scrollY - offsetTop) * speed;
                el.style.transform = 'translateY(' + offset + 'px)';
            });
        });
    }

    /* ===== 7. VILLA ACCORDION ===== */
    const accordionItems = document.querySelectorAll('.villa-accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.villa-accordion-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            accordionItems.forEach(other => {
                other.classList.remove('active');
            });
            
            // Open clicked item (if it wasn't already open)
            if (!isActive) {
                item.classList.add('active');
                
                // Trigger mask reveal for the images inside
                const maskReveal = item.querySelector('.mask-reveal');
                if (maskReveal) {
                    setTimeout(() => {
                        maskReveal.classList.add('active');
                    }, 100);
                }
            }
        });
    });

    /* ===== 9. TESTIMONIAL CAROUSEL ===== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    let currentSlide = 0;
    let autoSlideInterval;

    function goToSlide(index) {
        // Wrap around
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });
        
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        currentSlide = index;
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            resetAutoSlide();
        });
        
        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            resetAutoSlide();
        });
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            goToSlide(i);
            resetAutoSlide();
        });
    });

    // Auto-slide every 6 seconds
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 6000);
    }
    
    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }
    
    startAutoSlide();

    /* ===== 10. SCROLL-TRIGGERED COUNTER ANIMATION ===== */
    const counters = document.querySelectorAll('[data-count]');
    let counterAnimated = false;

    function animateCounters() {
        if (counterAnimated) return;
        
        counters.forEach(counter => {
            const rect = counter.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                counterAnimated = true;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const startTime = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Ease out quad
                    const eased = 1 - (1 - progress) * (1 - progress);
                    const current = Math.floor(eased * target);
                    
                    counter.textContent = current;
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }
                
                requestAnimationFrame(updateCounter);
            }
        });
    }

    window.addEventListener('scroll', animateCounters);

    /* ===== 11. SMOOTH SCROLL FOR ANCHOR LINKS ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    /* ===== 12. SECTION FADE-IN ON SCROLL ===== */
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in
    document.querySelectorAll('.snap-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        sectionObserver.observe(section);
    });

    // Style for visible sections
    const style = document.createElement('style');
    style.textContent = '.snap-section.visible { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);

    /* ===== 13. JAVASCRIPT SCROLL SNAP ===== */
    const sections = Array.from(document.querySelectorAll('section[id], footer'));
    let currentSection = 0;
    let isScrolling = false;
    let scrollCooldown = false;
    const HEADER_HEIGHT = window.innerWidth <= 768 ? 60 : 80;
    const SCROLL_DURATION = 800; // ms

    function smoothScrollTo(targetY) {
        const startY = window.pageYOffset;
        const diff = targetY - startY;
        const startTime = performance.now();

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / SCROLL_DURATION, 1);
            // Ease-out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            window.scrollTo(0, startY + diff * ease);

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                isScrolling = false;
                // Brief cooldown to prevent bounce
                scrollCooldown = true;
                setTimeout(() => { scrollCooldown = false; }, 200);
            }
        }

        isScrolling = true;
        requestAnimationFrame(step);
    }

    function getTargetY(index) {
        const el = sections[index];
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        const absoluteTop = rect.top + window.pageYOffset;
        // First section (hero) — no header offset
        if (index === 0) return 0;
        return absoluteTop - HEADER_HEIGHT;
    }

    function findCurrentSection() {
        const scrollY = window.pageYOffset + HEADER_HEIGHT + 10;
        for (let i = sections.length - 1; i >= 0; i--) {
            const rect = sections[i].getBoundingClientRect();
            const top = rect.top + window.pageYOffset;
            if (scrollY >= top) return i;
        }
        return 0;
    }

    function scrollToSection(index) {
        if (index < 0) index = 0;
        if (index >= sections.length) index = sections.length - 1;
        currentSection = index;
        smoothScrollTo(getTargetY(index));
    }

    // Desktop: wheel event
    window.addEventListener('wheel', (e) => {
        if (isScrolling || scrollCooldown) {
            e.preventDefault();
            return;
        }

        // Only snap on significant scroll
        if (Math.abs(e.deltaY) < 30) return;

        e.preventDefault();
        currentSection = findCurrentSection();

        if (e.deltaY > 0) {
            // Scroll down
            scrollToSection(currentSection + 1);
        } else {
            // Scroll up
            scrollToSection(currentSection - 1);
        }
    }, { passive: false });

    // Mobile: touch events
    let touchStartY = 0;
    let touchEndY = 0;

    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        if (isScrolling || scrollCooldown) return;

        touchEndY = e.changedTouches[0].clientY;
        const swipeDistance = touchStartY - touchEndY;

        // Minimum swipe threshold
        if (Math.abs(swipeDistance) < 50) return;

        currentSection = findCurrentSection();

        if (swipeDistance > 0) {
            // Swipe up = scroll down
            scrollToSection(currentSection + 1);
        } else {
            // Swipe down = scroll up
            scrollToSection(currentSection - 1);
        }
    }, { passive: true });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
        if (isScrolling || scrollCooldown) return;
        currentSection = findCurrentSection();

        if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
            e.preventDefault();
            scrollToSection(currentSection + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            scrollToSection(currentSection - 1);
        } else if (e.key === 'Home') {
            e.preventDefault();
            scrollToSection(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            scrollToSection(sections.length - 1);
        }
    });

});
