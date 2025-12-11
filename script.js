document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', function() {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Dropdown functionality for mobile
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            // Only prevent default on mobile
            if (window.innerWidth <= 768) {
                e.preventDefault();
                
                const dropdownMenu = this.nextElementSibling;
                const isActive = dropdownMenu.classList.contains('active');
                
                // Close all other dropdowns
                document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
                    if (menu !== dropdownMenu) {
                        menu.classList.remove('active');
                        menu.previousElementSibling.classList.remove('active');
                    }
                });
                
                // Toggle current dropdown
                dropdownMenu.classList.toggle('active');
                this.classList.toggle('active');
            }
        });
    });
    
    // Close mobile menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link:not(.dropdown-toggle)');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown') && !e.target.closest('.menu-toggle')) {
            if (window.innerWidth <= 768) {
                document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
                    menu.classList.remove('active');
                    menu.previousElementSibling.classList.remove('active');
                });
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
                menu.classList.remove('active');
            });
        }
    });
    
    // Side dropdown toggles
    const sideDropdownToggles = document.querySelectorAll('.side-dropdown-toggle');
    sideDropdownToggles.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const menu = this.nextElementSibling;
            const isActive = menu.classList.contains('active');

            // close other side menus
            document.querySelectorAll('.side-dropdown-menu.active').forEach(m => {
                if (m !== menu) {
                    m.classList.remove('active');
                    const prevBtn = m.previousElementSibling;
                    if (prevBtn) prevBtn.classList.remove('active');
                }
            });

            // toggle this
            menu.classList.toggle('active', !isActive);
            this.classList.toggle('active', !isActive);
        });
    });

    // Close side dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.side-dropdown') && !e.target.closest('.side-dropdown-toggle')) {
            document.querySelectorAll('.side-dropdown-menu.active').forEach(m => {
                m.classList.remove('active');
                const prevBtn = m.previousElementSibling;
                if (prevBtn) prevBtn.classList.remove('active');
            });
        }
    });

    // Carousel functionality
    let currentSlideIndex = 0;
    let slideTimer;
    let bagsCurrentSlide = 0;

    function showSlide(index) {
        const slides = document.querySelectorAll('.carousel-slide');
        const dots = document.querySelectorAll('.dot');

        if (index >= slides.length) {
            currentSlideIndex = 0;
        } else if (index < 0) {
            currentSlideIndex = slides.length - 1;
        } else {
            currentSlideIndex = index;
        }

        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        if (slides[currentSlideIndex]) {
            slides[currentSlideIndex].classList.add('active');
        }
        if (dots[currentSlideIndex]) {
            dots[currentSlideIndex].classList.add('active');
        }
    }

    function changeSlide(direction) {
        clearTimeout(slideTimer);
        showSlide(currentSlideIndex + direction);
        autoPlaySlides();
    }

    function goToSlide(index) {
        clearTimeout(slideTimer);
        showSlide(index);
        autoPlaySlides();
    }

    function autoPlaySlides() {
        slideTimer = setTimeout(() => {
            currentSlideIndex++;
            showSlide(currentSlideIndex);
            autoPlaySlides();
        }, 6000); // Change slide every 6 seconds
    }

    // Bags Carousel Functions
    function showBagsSlide(offset) {
        const container = document.querySelector('.bags-carousel-container');
        const items = document.querySelectorAll('.bag-item');
        
        if (!container || items.length === 0) return;

        const itemWidth = items[0].offsetWidth + 20; // 20px gap
        const maxScroll = (items.length - 4) * itemWidth;

        bagsCurrentSlide += offset;
        
        if (bagsCurrentSlide < 0) {
            bagsCurrentSlide = 0;
        } else if (bagsCurrentSlide > maxScroll) {
            bagsCurrentSlide = maxScroll;
        }

        container.style.transform = `translateX(-${bagsCurrentSlide}px)`;
        updateBagsDots();
    }

    function updateBagsDots() {
        const dots = document.querySelectorAll('.bags-dot');
        const container = document.querySelector('.bags-carousel-container');
        const items = document.querySelectorAll('.bag-item');
        
        if (items.length === 0) return;

        const itemWidth = items[0].offsetWidth + 20;
        const currentIndex = Math.round(bagsCurrentSlide / itemWidth);
        
        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentIndex) {
                dot.classList.add('active');
            }
        });
    }

    // Initialize carousel
    showSlide(0);
    autoPlaySlides();

    // Carousel arrow button event listeners
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => changeSlide(-1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => changeSlide(1));
    }

    // Optional: Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        } else if (e.key === 'ArrowRight') {
            changeSlide(1);
        }
    });

    // Bags Carousel Event Listeners
    const bagsPrevBtn = document.querySelector('.bags-carousel-prev');
    const bagsNextBtn = document.querySelector('.bags-carousel-next');
    const bagsDots = document.querySelectorAll('.bags-dot');

    if (bagsPrevBtn) {
        bagsPrevBtn.addEventListener('click', () => {
            const items = document.querySelectorAll('.bag-item');
            if (items.length > 0) {
                const itemWidth = items[0].offsetWidth + 20;
                showBagsSlide(-itemWidth);
            }
        });
    }

    if (bagsNextBtn) {
        bagsNextBtn.addEventListener('click', () => {
            const items = document.querySelectorAll('.bag-item');
            if (items.length > 0) {
                const itemWidth = items[0].offsetWidth + 20;
                showBagsSlide(itemWidth);
            }
        });
    }

    bagsDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const items = document.querySelectorAll('.bag-item');
            if (items.length > 0) {
                const itemWidth = items[0].offsetWidth + 20;
                bagsCurrentSlide = index * itemWidth;
                updateBagsDots();
            }
        });
    });
});
