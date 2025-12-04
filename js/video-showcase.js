// Video Showcase 3D - Vanilla JavaScript Implementation

const videos = [
    {
        id: 1,
        title: "Scholarship Strategies & Success",
        youtubeId: "07OtMqyAwJE",
        thumbnail: "https://img.youtube.com/vi/07OtMqyAwJE/maxresdefault.jpg"
    },
    {
        id: 2,
        title: "Education Innovation Talk",
        youtubeId: "2OKXWR7l7aU",
        thumbnail: "https://img.youtube.com/vi/2OKXWR7l7aU/maxresdefault.jpg"
    },
    {
        id: 3,
        title: "Leadership & Purpose",
        youtubeId: "kBNIFf7M_uo",
        thumbnail: "https://img.youtube.com/vi/kBNIFf7M_uo/maxresdefault.jpg"
    },
    {
        id: 4,
        title: "Intrapreneurship in Action",
        youtubeId: "nB5uZTR5AXA",
        thumbnail: "https://img.youtube.com/vi/nB5uZTR5AXA/maxresdefault.jpg"
    },
    {
        id: 5,
        title: "Empowering Students",
        youtubeId: "ZtaGVhKfvyA",
        thumbnail: "https://img.youtube.com/vi/ZtaGVhKfvyA/maxresdefault.jpg"
    },
    {
        id: 6,
        title: "Educational Excellence",
        youtubeId: "gjFwYPtmSEw",
        thumbnail: "https://img.youtube.com/vi/gjFwYPtmSEw/maxresdefault.jpg"
    },
    {
        id: 7,
        title: "Transformative Education",
        youtubeId: "2JwVxei7doE",
        thumbnail: "https://img.youtube.com/vi/2JwVxei7doE/maxresdefault.jpg"
    }
];

let focusedIndex = 0;
let videoRefs = [];

// Initialize video showcase
function initVideoShowcase() {
    const videoTrack = document.getElementById('videoTrack');
    const modal = document.getElementById('videoModal');
    const closeBtn = document.getElementById('closeModal');
    const showcaseContainer = document.getElementById('videoShowcase');
    const navLeft = document.getElementById('navLeft');
    const navRight = document.getElementById('navRight');

    // Create video cards
    videos.forEach((video, index) => {
        const card = createVideoCard(video, index);
        videoTrack.appendChild(card);
        videoRefs.push(card);
    });

    // Initial update
    updateCardStyles();
    updateArrowVisibility();

    // Scroll listener
    showcaseContainer.addEventListener('scroll', handleScroll);

    // Arrow navigation
    navLeft.addEventListener('click', () => scrollToVideo(focusedIndex - 1));
    navRight.addEventListener('click', () => scrollToVideo(focusedIndex + 1));

    // Modal close handlers
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (modal.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeModal();
            }
        } else {
            if (e.key === 'ArrowLeft') {
                scrollToVideo(focusedIndex - 1);
            } else if (e.key === 'ArrowRight') {
                scrollToVideo(focusedIndex + 1);
            }
        }
    });
}

// Create video card element
function createVideoCard(video, index) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.setAttribute('data-index', index);
    card.setAttribute('data-video-id', video.youtubeId);
    
    card.innerHTML = `
        <div class="video-thumbnail">
            <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
            <div class="play-overlay">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" opacity="0.8"/>
                    <path d="M10 8L16 12L10 16V8Z" fill="white"/>
                </svg>
            </div>
        </div>
        <div class="video-info">
            <h3>${video.title}</h3>
        </div>
    `;

    card.addEventListener('click', () => openModal(video));
    
    return card;
}

// Handle scroll to determine focused video
function handleScroll() {
    const container = document.getElementById('videoShowcase');
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    videoRefs.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const distance = Math.abs(cardCenter - containerCenter);

        if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
        }
    });

    if (focusedIndex !== closestIndex) {
        focusedIndex = closestIndex;
        updateCardStyles();
        updateArrowVisibility();
    }
}

// Scroll to specific video
function scrollToVideo(index) {
    if (index < 0 || index >= videos.length) return;
    
    const container = document.getElementById('videoShowcase');
    const card = videoRefs[index];
    
    if (card) {
        const containerRect = container.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const scrollLeft = container.scrollLeft;
        const offset = cardRect.left - containerRect.left - (containerRect.width / 2) + (cardRect.width / 2);
        
        // Ultra-smooth scroll with custom easing
        const start = container.scrollLeft;
        const target = start + offset;
        const distance = target - start;
        const duration = 800; // 800ms for butter-smooth motion
        let startTime = null;
        let animationFrame = null;
        
        // Cancel any existing animation
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }
        
        // Enhanced easing function for smoother motion
        function easeInOutQuart(t) {
            return t < 0.5 
                ? 8 * t * t * t * t 
                : 1 - Math.pow(-2 * t + 2, 4) / 2;
        }
        
        function animate(currentTime) {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeInOutQuart(progress);
            
            container.scrollLeft = start + (distance * eased);
            
            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                animationFrame = null;
            }
        }
        
        animationFrame = requestAnimationFrame(animate);
    }
}

// Update arrow visibility
function updateArrowVisibility() {
    const navLeft = document.getElementById('navLeft');
    const navRight = document.getElementById('navRight');
    
    if (focusedIndex === 0) {
        navLeft.style.opacity = '0.3';
        navLeft.style.pointerEvents = 'none';
    } else {
        navLeft.style.opacity = '1';
        navLeft.style.pointerEvents = 'auto';
    }
    
    if (focusedIndex === videos.length - 1) {
        navRight.style.opacity = '0.3';
        navRight.style.pointerEvents = 'none';
    } else {
        navRight.style.opacity = '1';
        navRight.style.pointerEvents = 'auto';
    }
}

// Update card styles based on position
function updateCardStyles() {
    videoRefs.forEach((card, index) => {
        const distanceFromCenter = Math.abs(index - focusedIndex);
        const isFocused = index === focusedIndex;

        // Remove all inline transform styles to let CSS handle hover
        card.style.transform = '';
        
        if (isFocused) {
            card.setAttribute('data-transform', 'rotateY(0deg) scale(1.1) translateZ(50px)');
            card.style.opacity = '1';
            card.style.zIndex = '10';
            card.classList.add('focused');
        } else {
            const rotation = index < focusedIndex ? 25 : -25;
            const scale = 1 - (distanceFromCenter * 0.15);
            const opacity = Math.max(1 - (distanceFromCenter * 0.2), 0.75);
            const zIndex = 10 - distanceFromCenter;

            card.setAttribute('data-transform', `rotateY(${rotation}deg) scale(${scale}) translateZ(0px)`);
            card.style.opacity = opacity;
            card.style.zIndex = zIndex;
            card.classList.remove('focused');
        }
    });
}

// Open video modal
function openModal(video) {
    const modal = document.getElementById('videoModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalVideoWrapper = document.getElementById('modalVideoWrapper');

    // Set title
    modalTitle.textContent = video.title;

    // Create iframe
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`;
    iframe.title = video.title;
    iframe.frameBorder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.className = 'modal-video';

    modalVideoWrapper.innerHTML = '';
    modalVideoWrapper.appendChild(iframe);

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close video modal
function closeModal() {
    const modal = document.getElementById('videoModal');
    const modalVideoWrapper = document.getElementById('modalVideoWrapper');

    // Remove iframe to stop video
    modalVideoWrapper.innerHTML = '';

    // Hide modal
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVideoShowcase);
} else {
    initVideoShowcase();
}
