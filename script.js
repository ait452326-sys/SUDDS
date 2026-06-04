document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. MOBILE MENU NAVIGATION TOGGLE
    // ==========================================
    const mobileToggle = document.querySelector(".mobile-toggle");
    const mobileDrawer = document.querySelector(".mobile-drawer");

    mobileToggle.addEventListener("click", () => {
        mobileDrawer.classList.toggle("open");
        
        // Animated hamburger styling states
        const spans = mobileToggle.querySelectorAll("span");
        if (mobileDrawer.classList.contains("open")) {
            spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            spans[1].style.opacity = "0";
            spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
        } else {
            spans[0].style.transform = "none";
            spans[1].style.opacity = "1";
            spans[2].style.transform = "none";
        }
    });

    // Close mobile menu drawer if a link is targeted
    const mobileLinks = document.querySelectorAll(".mobile-link");
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileDrawer.classList.remove("open");
            const spans = mobileToggle.querySelectorAll("span");
            spans[0].style.transform = "none";
            spans[1].style.opacity = "1";
            spans[2].style.transform = "none";
        });
    });


    // ==========================================
    // 2. BOTTOM PRODUCT CAROUSEL TRACK SYSTEM
    // ==========================================
    const track = document.getElementById("carousel-track");
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById("carousel-next");
    const prevBtn = document.getElementById("carousel-prev");
    
    // Slide Metadata Repository for Dynamic Updates
    const productData = [
        { title: "Enduro White", subtitle: "With Tinted Visor Clear" },
        { title: "Metro Urban", subtitle: "Dual Tone Limited Edition" },
        { title: "Motocross", subtitle: "With Visor Plain" },
        { title: "Aero Stealth", subtitle: "Matte Black Finish" },
        { title: "Cruiser Pro", subtitle: "Vintage Leather Lining" }
    ];

    let currentIndex = 2; // Starting at index 2 (Default centered active helmet)

    const updateCarouselPosition = () => {
        const slideWidth = slides[0].getBoundingClientRect().width;
        
        // Calculate offset positioning centering the targeted item relative to screen dimensions
        const windowWidth = document.querySelector(".carousel-window").offsetWidth;
        const targetOffset = -(currentIndex * slideWidth) + (windowWidth / 2) - (slideWidth / 2);
        
        track.style.transform = `translateX(${targetOffset}px)`;

        // Systematically redistribute active configuration classes
        slides.forEach((slide, index) => {
            slide.classList.remove("active-slide");
            if (index === currentIndex) {
                slide.classList.add("active-slide");
            }
        });

        // Dynamic Text Template Content Updates
        document.getElementById("carousel-item-title").textContent = productData[currentIndex].title;
        document.getElementById("carousel-item-subtitle").textContent = productData[currentIndex].subtitle;
    };

    // Click event implementations
    nextBtn.addEventListener("click", () => {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
            updateCarouselPosition();
        } else {
            // Smooth infinite loop boundary return
            currentIndex = 0;
            updateCarouselPosition();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarouselPosition();
        } else {
            // Smooth infinite loop boundary return
            currentIndex = slides.length - 1;
            updateCarouselPosition();
        }
    });

    // Window recalculations on resizing triggers
    window.addEventListener("resize", updateCarouselPosition);

    // Run initial configuration setup on load
    setTimeout(updateCarouselPosition, 150);
});