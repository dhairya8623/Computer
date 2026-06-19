document.addEventListener('DOMContentLoaded', () => {

    // Initial Hero Animation
    setTimeout(() => {
        const heroPcSticky = document.getElementById('heroPcSticky');
        if (heroPcSticky) heroPcSticky.classList.add('active');
    }, 300);

    // Scroll-linked Hero PC animation (with Lerp Smoothing)
    const heroScrollContainer = document.getElementById('heroScrollContainer');
    const stickyWrapper = document.querySelector('.sticky-pc-wrapper');
    const stickyPc = document.getElementById('heroPcSticky');

    if (heroScrollContainer && stickyWrapper && stickyPc) {
        let targetStickyY = 0;
        let currentStickyY = 0;
        let targetProgress = 0;
        let currentProgress = 0;
        let isScrolling = true; // Set to true initially
        
        // Start the idle fluid animation immediately
        requestAnimationFrame(updateAnimation);

        window.addEventListener('scroll', () => {
            if (window.innerWidth <= 1024) return; // Disable complex scroll morph on mobile

            const rect = heroScrollContainer.getBoundingClientRect();
            const totalScrollable = Math.max(1, rect.height - window.innerHeight);
            
            // 1. Calculate Target Sticky Progression
            let sy = -rect.top;
            if (sy < 0) sy = 0; 
            if (sy > totalScrollable) sy = totalScrollable; 
            targetStickyY = sy;
            
            // 2. Calculate Target View Progression
            targetProgress = Math.max(0, Math.min(1, -rect.top / totalScrollable));
            
            // Start the animation loop if it's not already running
            if (!isScrolling) {
                isScrolling = true;
                requestAnimationFrame(updateAnimation);
            }
        });

        function updateAnimation() {
            if (window.innerWidth <= 1024) {
                isScrolling = false;
                return;
            }

            const ease = 0.08;
            
            currentStickyY += (targetStickyY - currentStickyY) * ease;
            currentProgress += (targetProgress - currentProgress) * ease;
            
            if (Math.abs(targetStickyY - currentStickyY) < 0.5) currentStickyY = targetStickyY;
            if (Math.abs(targetProgress - currentProgress) < 0.001) currentProgress = targetProgress;

            const isMobile = window.innerWidth <= 1024;
            
            // --- Layout Magic Math ---
            let tyOffset = 0;
            if (isMobile) {
                // On mobile, the wrapper is 100vh but the target slot is only the top 50vh.
                // At progress=0, shift it down (+25vh) to avoid hero text overlay.
                // At progress=1, shift it up (-25vh) perfectly into the top half slot.
                tyOffset = (0.5 - currentProgress) * (window.innerHeight * 0.5);
            } else {
                // On desktop, shift the image upwards by 15vh in the hero section to align better visually.
                // As you scroll down (progress -> 1), this magical offset reaches 0 to lock precisely into the details card.
                tyOffset = (1 - currentProgress) * (-window.innerHeight * 0.15);
            }

            // Apply transformations
            stickyWrapper.style.transform = `translateY(${currentStickyY + tyOffset}px)`;
            
            const targetTx = isMobile ? 0 : -110;
            const tx = currentProgress * targetTx; 
            
            const ry = -15 + (currentProgress * 15);
            const rx = 5 - (currentProgress * 5);
            const minScale = isMobile ? 0.85 : 0.85; 
            const scale = 0.95 - (currentProgress * (0.95 - minScale));
            
            stickyPc.style.transform = `translateX(${tx}%) scale(${scale}) rotateY(${ry}deg) rotateX(${rx}deg)`;
            
            // --- Fluid Morphing Logic ---
            const time = Date.now() / 600;
            const w1 = Math.sin(time) * 15;
            const w2 = Math.cos(time * 1.2) * 15;
            const w3 = Math.sin(time * 0.8 + Math.PI) * 15;
            const w4 = Math.cos(time + Math.PI) * 15;

            const baseBr = 50 - (currentProgress * 48); 
            const amplitude = 1 - currentProgress; 

            const tl = baseBr + (w1 * amplitude);
            const tr = baseBr + (w2 * amplitude);
            const br = baseBr + (w3 * amplitude);
            const bl = baseBr + (w4 * amplitude);

            stickyPc.style.borderRadius = `${tl}% ${tr}% ${br}% ${bl}%`;
            
            if (currentStickyY !== targetStickyY || currentProgress !== targetProgress || currentProgress < 1) {
                requestAnimationFrame(updateAnimation);
            } else {
                isScrolling = false;
            }
        }
    }
    // 1. Contact Form Submission WhatsApp Routing
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract values via input types
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const phone = contactForm.querySelector('input[type="tel"]').value;
            const msg = contactForm.querySelector('textarea').value;
            
            const waNumber = '919823750168';
            const text = `*New Form Inquiry*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*Message:* ${msg}`;
            const encodedText = encodeURIComponent(text);
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
            
            // Redirect user
            window.open(waUrl, '_blank');
            
            // Visual feedback
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'Transferring to WhatsApp...';
            
            setTimeout(() => {
                btn.textContent = originalText;
                contactForm.reset();
            }, 3000);
        });
    }

    // 1b. Enquire Buttons WhatsApp Routing
    const enquireButtons = document.querySelectorAll('.enquire-link, .details-content-card .btn-primary');
    enquireButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            let pcName = 'Custom Setup';
            
            // Inspect parent wrapper
            const productCard = btn.closest('.product-card');
            if (productCard) {
                pcName = productCard.querySelector('h3').textContent;
            } else {
                const detailsCard = btn.closest('.details-content-card');
                if (detailsCard) {
                    pcName = detailsCard.querySelector('.section-title').textContent;
                }
            }
            
            const waNumber = '919823750168';
            const text = `Hi, I am interested in inquiring about the custom PC model: *${pcName}*. Could you provide more details?`;
            const encodedText = encodeURIComponent(text);
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
            
            window.open(waUrl, '_blank');
        });
    });

    // 2. Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Update active states
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            if(this.classList.contains('nav-item')) {
                this.classList.add('active');
            }

            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 50, // offset for header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 3. Simple Intersection Observer for Fade-in effects
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation starting state to sections
    const sectionsToAnimate = document.querySelectorAll('.shop-section, .features-section, .contact-section');
    sectionsToAnimate.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuBtn && sidebar) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
        
        // Close sidebar when clicking a link (optional, good for mobile experience)
        document.querySelectorAll('.side-nav .nav-item').forEach(item => {
            item.addEventListener('click', () => {
                sidebar.classList.remove('open');
            });
        });
    }

    // 5. ScrollSpy Navigation Highlighting
    const navItems = document.querySelectorAll('.nav-item');
    const sections = Array.from(navItems).map(nav => {
        const href = nav.getAttribute('href');
        return document.querySelector(href);
    }).filter(sec => sec !== null);

    const scrollSpyOptions = {
        rootMargin: "-40% 0px -40% 0px", // Triggers when section is roughly in the middle 20% of screen
        threshold: 0
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navItems.forEach(nav => {
                    nav.classList.remove('active');
                    if (nav.getAttribute('href') === `#${activeId}`) {
                        nav.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(sec => scrollSpyObserver.observe(sec));

    // 6. Footer Modals Logic
    const modalLinks = document.querySelectorAll('.footer-modal-link');
    const closeBtns = document.querySelectorAll('.custom-modal-close');
    
    // Open Modals
    modalLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModalId = link.getAttribute('data-modal');
            const targetModal = document.getElementById(targetModalId);
            if (targetModal) {
                targetModal.classList.add('active');
            }
        });
    });

    // Close Modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.custom-modal-overlay').classList.remove('active');
        });
    });

    // Close Modals on Outside Click
    document.querySelectorAll('.custom-modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
});
