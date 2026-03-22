// Preloader Initialization & Promo Popup
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const promoPopup = document.getElementById('promo-popup');
    
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.remove('loading');
            
            // Trigger 50% discount popup strictly after hero animations conclude
            if (promoPopup) {
                setTimeout(() => {
                    promoPopup.classList.add('show');
                }, 1800); // 1.8s delay after preloader completes
            }
        }, 800); // 800ms loading presentation speed
    }

    if (promoPopup) {
        const closeBtn = promoPopup.querySelector('.promo-close');
        const promoBtn = promoPopup.querySelector('.promo-btn');
        
        closeBtn.addEventListener('click', () => {
            promoPopup.classList.remove('show');
        });
        
        promoBtn.addEventListener('click', () => {
            promoPopup.classList.remove('show');
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 10) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Intersection Observer for Fade-up Animations
    const observerOptions = { root: null, rootMargin: "0px", threshold: 0.15 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Defer hero entrance animations precisely until loader gracefully completes
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.querySelectorAll(".fade-up, .title:not(.visible)").forEach(el => observer.observe(el));
        }, 800);
    });

    // 3. Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') {
                e.preventDefault();
                return;
            }
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 4. Button Click Colorful Animation (Ripple)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripples = document.createElement('span');
            ripples.style.left = x + 'px';
            ripples.style.top = y + 'px';
            ripples.classList.add('ripple');
            
            const colors = ['#ff2a40', '#9d2bf5', '#00ffcc', '#ffea00'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            ripples.style.background = randomColor;
            
            this.appendChild(ripples);
            setTimeout(() => ripples.remove(), 800);
        });
    });

    // 5. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const savedTheme = localStorage.getItem('portfolio-theme');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('bx-sun', 'bx-moon');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.replace('bx-sun', 'bx-moon');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            themeIcon.classList.replace('bx-moon', 'bx-sun');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // 6. Premium Background Glow tracking mouse
    document.addEventListener('mousemove', (e) => {
        document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    });

    // 7. Snowfall Effect for Dark Mode
    function initSnowCanvas() {
        const canvas = document.createElement('canvas');
        canvas.id = 'snow-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100vw';
        canvas.style.height = '100vh';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        document.body.prepend(canvas);

        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        window.addEventListener('resize', () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        });

        const particles = [];
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 2 + 0.5, // Snowflake radius
                rX: Math.random() * 4 + 2,  // Petal width
                rY: Math.random() * 2 + 1,  // Petal height
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.1, // Petal flutter speed
                d: Math.random() * 100, // density
                speedY: Math.random() * 1 + 0.5,
                speedX: Math.random() * 0.5 - 0.25
            });
        }

        let angle = 0;
        function draw() {
            ctx.clearRect(0, 0, width, height);
            const isLight = document.body.classList.contains('light-mode');
            
            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                ctx.beginPath();
                
                if (isLight) {
                    // Cherry Blossom Petals
                    ctx.fillStyle = 'rgba(255, 183, 197, 0.7)'; // Soft glowing pink
                    ctx.ellipse(p.x, p.y, p.rX, p.rY, p.rotation, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    // Winter Snowflakes
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
                    ctx.moveTo(p.x, p.y);
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
                    ctx.fill();
                }
            }
            update(isLight);
            requestAnimationFrame(draw);
        }

        function update(isLight) {
            angle += 0.01;
            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.y += p.speedY; // fall down
                p.x += Math.sin(angle + p.d) * 0.5 + p.speedX; // rhythmic sway

                if (isLight) {
                    p.rotation += p.rotationSpeed; // beautifully flutter the petals 
                }

                // if particle moves off screen, reset it to top
                if (p.y > height) {
                    p.y = -10;
                    p.x = Math.random() * width;
                }
                if (p.x > width + 10) {
                    p.x = -10;
                } else if (p.x < -10) {
                    p.x = width + 10;
                }
            }
        }
        draw();
    }
    initSnowCanvas();

    // 8. Custom Cursor Implementation
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (cursor && follower) {
        let posX = 0, posY = 0;
        let mouseX = 0, mouseY = 0;
        
        setInterval(function() {
            posX += (mouseX - posX) / 6;
            posY += (mouseY - posY) / 6;
            
            follower.style.left = posX + 'px';
            follower.style.top = posY + 'px';
            
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        }, 15);

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const clickables = document.querySelectorAll('a, button, .service-card, .project-card, .theme-toggle-btn');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover-active');
                follower.classList.add('hover-active');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover-active');
            follower.classList.remove('hover-active');
            });
        });
    }

    // 9. 3D Tilt Effect on Cards (Desktop Only)
    const tiltCards = document.querySelectorAll('.service-card, .project-card');
    
    if (window.matchMedia("(pointer: fine)").matches) {
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const tiltX = (centerY - y) / 40; // Dramatically reduced intensity so buttons don't jump
                const tiltY = (x - centerX) / 40;
                
                card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                card.style.transition = 'transform 0.5s ease-out';
            });
            
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'transform 0.15s ease-out'; // Prevents extreme jittering on mouse click
            });
        });
    }

    // 10. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQs
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // Toggle current FAQ
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });

        // Add to global custom cursor hover highlights
        if (cursor && follower) {
            questionBtn.addEventListener('mouseenter', () => {
                cursor.classList.add('hover-active');
                follower.classList.add('hover-active');
            });
            questionBtn.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover-active');
                follower.classList.remove('hover-active');
            });
        }
    });

    // 12. Coming Soon Typing Effect
    const comingSoonCards = document.querySelectorAll('.coming-soon-card');
    
    comingSoonCards.forEach(card => {
        const popup = card.querySelector('.coming-soon-popup');
        const typingText = card.querySelector('.typing-text');
        const textToType = card.getAttribute('data-type-text') || "Working on something awesome...";
        let typeInterval;
        let isTyping = false;

        card.addEventListener('mouseenter', () => {
            popup.classList.add('active');
            if(!isTyping) {
                isTyping = true;
                typingText.innerHTML = '';
                let i = 0;
                typeInterval = setInterval(() => {
                    if (i < textToType.length) {
                        typingText.innerHTML += textToType.charAt(i);
                        i++;
                    } else {
                        clearInterval(typeInterval);
                    }
                }, 60); // 60ms typing speed
            }
        });

        card.addEventListener('mouseleave', () => {
            popup.classList.remove('active');
            clearInterval(typeInterval);
            isTyping = false;
        });
    });
});