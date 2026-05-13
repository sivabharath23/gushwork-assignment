document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header
    const stickyHeader = document.getElementById('stickyHeader');
    const firstFold = window.innerHeight * 0.8; // e.g. 80% of viewport height

    window.addEventListener('scroll', () => {
        if (window.scrollY > firstFold) {
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
    });

    // 2. Image Carousel with Zoom
    const mainImageContainer = document.getElementById('mainImageContainer');
    const mainImage = document.getElementById('mainImage');
    const zoomLens = document.getElementById('zoomLens');
    const zoomResult = document.getElementById('zoomResult');
    const thumbnails = document.querySelectorAll('#thumbnails img');

    let currentLargeSrc = thumbnails[0].getAttribute('data-large');
    zoomResult.style.backgroundImage = `url('${currentLargeSrc}')`;
    
    let cx = 0, cy = 0;

    // Calculate zoom ratios when the main image is fully loaded
    mainImage.addEventListener('load', () => {
        // Recalculate based on current rendered size vs zoomResult size
        cx = zoomResult.offsetWidth / zoomLens.offsetWidth;
        cy = zoomResult.offsetHeight / zoomLens.offsetHeight;
        
        // Ensure background is sized according to the ratio
        zoomResult.style.backgroundSize = `${mainImage.width * cx}px ${mainImage.height * cy}px`;
    });
    
    // Trigger load manually in case it's cached
    if (mainImage.complete) {
        mainImage.dispatchEvent(new Event('load'));
    }

    // Thumbnail Click Logic
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            // Remove active from all
            thumbnails.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
            
            // Update Main Image
            mainImage.src = this.src;
            
            // Update Zoom Image
            currentLargeSrc = this.getAttribute('data-large');
            zoomResult.style.backgroundImage = `url('${currentLargeSrc}')`;
        });
    });

    // Mouse events for Zoom
    mainImageContainer.addEventListener('mouseenter', () => {
        zoomLens.style.opacity = '1';
        zoomResult.style.opacity = '1';
    });

    mainImageContainer.addEventListener('mouseleave', () => {
        zoomLens.style.opacity = '0';
        zoomResult.style.opacity = '0';
    });

    mainImageContainer.addEventListener('mousemove', moveLens);

    function moveLens(e) {
        e.preventDefault();
        
        // Get cursor coordinates relative to image
        const pos = getCursorPos(e);
        let x = pos.x - (zoomLens.offsetWidth / 2);
        let y = pos.y - (zoomLens.offsetHeight / 2);
        
        // Prevent lens from going outside the image
        if (x > mainImage.width - zoomLens.offsetWidth) { x = mainImage.width - zoomLens.offsetWidth; }
        if (x < 0) { x = 0; }
        if (y > mainImage.height - zoomLens.offsetHeight) { y = mainImage.height - zoomLens.offsetHeight; }
        if (y < 0) { y = 0; }
        
        // Set lens position
        zoomLens.style.left = x + 'px';
        zoomLens.style.top = y + 'px';
        
        // Move background of zoom result
        zoomResult.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
    }

    function getCursorPos(e) {
        let a = mainImage.getBoundingClientRect();
        let x = e.pageX - a.left - window.pageXOffset;
        let y = e.pageY - a.top - window.pageYOffset;
        return { x: x, y: y };
    }

    // 3. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Toggle current item
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });
            
            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 4. Process Tabs (Basic Implementation)
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
        });
    });
});
