document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Scroll Animation (Simple Fade In)
    const observerOptions = {
        threshold: 0.1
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

    document.querySelectorAll('.feature-card, .activity-card, .about-text, .section-title').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
    // Pledge Counter Logic
    const pledgeBtn = document.getElementById('pledge-btn');
    const pledgeCountDisplay = document.getElementById('pledge-count');

    if (pledgeBtn && pledgeCountDisplay) {
        // Initial count (simulated base + random)
        let count = 12543;

        // Check local storage
        if (localStorage.getItem('hasPledged') === 'true') {
            pledgeBtn.classList.add('pledged');
            pledgeBtn.innerHTML = '<i class="fas fa-check-circle"></i> شكراً لتعهدك';
            pledgeBtn.disabled = true;
        }

        pledgeBtn.addEventListener('click', () => {
            if (!localStorage.getItem('hasPledged')) {
                // Increment count
                count++;
                pledgeCountDisplay.textContent = count.toLocaleString();

                // Update UI
                pledgeBtn.classList.add('pledged');
                pledgeBtn.innerHTML = '<i class="fas fa-check-circle"></i> شكراً لتعهدك';
                pledgeBtn.disabled = true;

                // Save to local storage
                localStorage.setItem('hasPledged', 'true');

                // Trigger Confetti
                createConfetti();
            }
        });
    }

    function createConfetti() {
        const colors = ['#0077be', '#c2b280', '#ff6b6b', '#ffffff'];
        const pledgeSection = document.querySelector('.pledge-section');

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');

            // Random properties
            const bg = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100 + '%';
            const animDuration = Math.random() * 3 + 2 + 's';
            const size = Math.random() * 10 + 5 + 'px';

            confetti.style.backgroundColor = bg;
            confetti.style.left = left;
            confetti.style.animationDuration = animDuration;
            confetti.style.width = size;
            confetti.style.height = size;
            confetti.style.top = '-10px';

            pledgeSection.appendChild(confetti);

            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }
}

    // Hidden Gems Slider Logic
    const track = document.querySelector('.slider-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next-btn');
const prevButton = document.querySelector('.prev-btn');

if (track && slides.length > 0) {
    const slideWidth = slides[0].getBoundingClientRect().width;

    // Arrange the slides next to one another
    const setSlidePosition = (slide, index) => {
        slide.style.left = slideWidth * index + 'px'; // This approach needs absolute positioning, but we used flex.
        // With flex, we just need to translate the track.
    };

    // Actually, with flexbox, we don't need to set left. We just translate the track.

    let currentSlideIndex = 0;

    const updateSlidePosition = () => {
        const amountToMove = -100 * currentSlideIndex;
        track.style.transform = `translateX(${amountToMove}%)`;
    };

    nextButton.addEventListener('click', () => {
        if (currentSlideIndex < slides.length - 1) {
            currentSlideIndex++;
        } else {
            currentSlideIndex = 0; // Loop back
        }
        updateSlidePosition();
    });

    prevButton.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
        } else {
            currentSlideIndex = slides.length - 1; // Loop to end
        }
        updateSlidePosition();
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        if (currentSlideIndex < slides.length - 1) {
            currentSlideIndex++;
        } else {
            currentSlideIndex = 0;
        }
        updateSlidePosition();
    }, 5000);
}
});
